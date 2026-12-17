// @vitest-environment node
/**
 * Is every booking either really made — in the calendar, marked, labeled — or
 * visibly not made? These cover the in-between states: a write that failed
 * half-way, mail that has to be retried, a time sold twice, and a fake
 * success.
 *
 * Same harness as appsScript.test.js / bookingSync.test.js: the real bundle
 * against fakes of Calendar/Gmail/Sheets, a virtual clock, nothing sent.
 */
import { loadBackend } from './appsScriptHarness'
import { cancellation, datedLine, newReservation, service } from './bookingEmails'

const ISO = (s) => new Date(s).getTime()
const RED = '11' // CalendarApp.EventColor.RED

const bookingPayload = (overrides = {}) => ({
  action: 'book',
  name: 'Maria Ivanova',
  email: 'maria@example.com',
  phone: '0888 123 456',
  start: '2026-07-08T10:30:00+03:00',
  durationMin: 60,
  services: [{ name: 'Дамско подстригване', minutes: 60, priceEur: 30 }],
  lang: 'bg',
  website: '',
  ...overrides
})

const studio24Events = (b) => b.events.filter((ev) => ev.tags.source === 'studio24')
const websiteEvents = (b) => b.events.filter((ev) => ev.tags.source === 'website')
const labelsOf = (b, subject) =>
  [...b.threads.find((t) => t.messages.some((m) => m.subject === subject)).labels].sort()
const results = (b, type) =>
  b
    .syncLog()
    .filter(([t]) => t === type)
    .map(([, , result]) => result)

// Wed 1 July 2026 (GMT+3); the bookings are on Wed 8 July (open 09:00–19:30).
const NOW = '2026-07-01T09:00:00+03:00'
const BANGS = 'Дамско подстригване на бретон' // 15 min in the Services tab
const CUT_BLOW_DRY = 'Дамско подстригване + сешоар Standard клас грижа, на дълга коса, размер L' // 110 min
const book = (time, { name = 'Ana Petrova', phone = '0877 111 222', svc = BANGS } = {}) =>
  newReservation({ name, phone, date: '08.07.2026', time, services: service(time, svc) })
const sync = (b) => b.call('syncStudio24Emails')

describe('website booking: "booked" means the event exists', () => {
  it('a filled honeypot books nothing, answers without an eventId, and leaves a trace', () => {
    const b = loadBackend({ now: NOW })
    const res = b.call('bookAppointment', bookingPayload({ website: 'https://spam.example' }))

    expect(res).toEqual({ ok: true }) // what the bot sees; the site shows an error (no eventId)
    expect(b.events).toHaveLength(0)
    expect(b.syncLog()).toEqual([
      [
        'website-booking',
        'Maria Ivanova / 0888 123 456 @ 2026-07-08T10:30:00+03:00',
        expect.stringContaining('honeypot — NOT booked')
      ]
    ])
  })

  it('a booking whose tags failed to save is still a booking: success, owner told, retry heals it', () => {
    const b = loadBackend({ now: NOW })
    b.failures.setTag = 1
    const first = b.call('bookAppointment', bookingPayload())

    expect(first).toMatchObject({ ok: true, eventId: expect.any(String) })
    expect(b.events).toHaveLength(1)
    expect(b.events[0].sendInvites).toBe(true)
    expect(results(b, 'website-booking')).toEqual(['created 60min — tags NOT saved'])
    expect(b.sent.map((m) => m.subject)).toEqual([
      '[TREND booking] Website booking saved without its markers'
    ])

    // The client's browser timed out, so they press Confirm again: same booking,
    // not "slot taken", and the markers are written this time.
    const retry = b.call('bookAppointment', bookingPayload())
    expect(retry).toMatchObject({ ok: true, eventId: first.eventId })
    expect(b.events).toHaveLength(1)
    expect(b.events[0].tags).toEqual({
      source: 'website',
      phone: '0888123456',
      email: 'maria@example.com'
    })
    expect(results(b, 'website-booking').at(-1)).toBe('retry — already booked (tags restored)')

    // …so a decline frees the time again.
    b.events[0].guests[0].status = 'NO'
    b.call('syncDeclinedBookings')
    expect(b.events).toHaveLength(0)
  })

  it('another client still gets "slot taken" for an untagged booking', () => {
    const b = loadBackend({ now: NOW })
    b.failures.setTag = 1
    b.call('bookAppointment', bookingPayload())
    const other = b.call(
      'bookAppointment',
      bookingPayload({ email: 'ana@example.com', phone: '0877 000 111' })
    )
    expect(other).toEqual({ ok: false, error: 'slot_taken' })
  })
})

describe('Studio24: every email lands exactly once, in order', () => {
  it('a booking that has to be retried holds back its own cancellation', () => {
    const b = loadBackend({ now: NOW })
    b.failures.createEvent = 1
    const booking = book('10:30')
    b.deliver(booking)
    b.advance(1)
    const cancel = cancellation({
      name: 'Ana Petrova',
      phone: '0877 111 222',
      lines: [datedLine('08.07.2026', '10:30', BANGS)]
    })
    b.deliver(cancel)

    sync(b) // the booking fails; the cancellation must wait for it
    expect(b.events).toHaveLength(0)
    expect(b.threads.every((t) => t.labels.size === 0)).toBe(true)

    b.advance(5)
    sync(b)
    expect(b.events).toHaveLength(0) // created, then cancelled — not left behind
    expect(labelsOf(b, booking.subject)).toEqual(['studio24-booked', 'studio24-synced'])
    expect(labelsOf(b, cancel.subject)).toEqual(['studio24-cancelled', 'studio24-synced'])
  })

  it('a run that died after creating the event finishes that event instead of adding a copy', () => {
    const b = loadBackend({ now: NOW })
    b.failures.setTag = 1 // createEvent works, tagging throws
    const mail = book('10:30')
    b.deliver(mail)

    sync(b)
    expect(b.events).toHaveLength(1)
    expect(b.events[0].tags).toEqual({}) // half-made

    b.advance(5)
    sync(b)
    expect(b.events).toHaveLength(1)
    expect(studio24Events(b)).toHaveLength(1)
    expect(b.events[0].tags).toEqual({ source: 'studio24', phone: '0877111222' })
    expect(results(b, 'studio24-new')).toEqual(['created 15min [15] (finished an interrupted run)'])
    expect(labelsOf(b, mail.subject)).toEqual(['studio24-booked', 'studio24-synced'])
  })
})

describe('Studio24: a time sold twice is flagged, never silent', () => {
  it('a Studio24 booking over a website booking: added, red, labeled, owner emailed', () => {
    const b = loadBackend({ now: NOW })
    expect(b.call('bookAppointment', bookingPayload()).ok).toBe(true) // 10:30–11:30
    b.advance(2)
    const mail = book('10:00', { svc: CUT_BLOW_DRY }) // 10:00–11:50
    b.deliver(mail)
    sync(b)

    const [s24] = studio24Events(b)
    expect(s24.start).toBe(ISO('2026-07-08T10:00:00+03:00'))
    expect(websiteEvents(b)).toHaveLength(1) // nobody's booking is dropped
    expect(s24.color).toBe(RED)
    expect(s24.description).toContain(
      'DOUBLE BOOKING — същия час има: Maria Ivanova — Дамско подстригване (08.07.2026 10:30–11:30)'
    )
    expect(labelsOf(b, mail.subject)).toEqual([
      'needs-check',
      'studio24-booked',
      'studio24-overlap',
      'studio24-synced'
    ])
    expect(b.sent).toHaveLength(1)
    expect(b.sent[0].subject).toBe(
      `[TREND booking] Double booking: Studio24: Ana Petrova — ${CUT_BLOW_DRY}`
    )
    expect(b.sent[0].body).toContain('Already booked: Maria Ivanova — Дамско подстригване')
    expect(results(b, 'studio24-new').at(-1)).toMatch(/^DOUBLE BOOKING with Maria Ivanova/)
  })

  it('flags an event the owner added by hand, and a re-send that grows into one', () => {
    const b = loadBackend({ now: NOW })
    b.makeEvent(
      'Зъболекар',
      new Date('2026-07-08T12:30:00+03:00'),
      new Date('2026-07-08T13:30:00+03:00')
    )
    const short = book('12:00') // 12:00–12:15, clear of 12:30
    b.deliver(short)
    sync(b)
    expect(labelsOf(b, short.subject)).toEqual(['studio24-booked', 'studio24-synced'])
    expect(studio24Events(b)[0].color).toBe('')

    b.advance(60)
    b.deliver(book('12:00', { svc: CUT_BLOW_DRY })) // same time, now until 13:50
    sync(b)
    expect(studio24Events(b)[0].color).toBe(RED)
    expect(labelsOf(b, short.subject)).toEqual([
      'needs-check',
      'studio24-booked',
      'studio24-overlap',
      'studio24-synced',
      'studio24-updated'
    ])
  })

  it('does not cry wolf: touching times, declined invites and Studio24-only overlaps', () => {
    const b = loadBackend({ now: NOW })
    b.call('bookAppointment', bookingPayload()) // website 10:30–11:30
    b.call('bookAppointment', bookingPayload({ start: '2026-07-08T15:00:00+03:00' }))
    websiteEvents(b)[1].guests[0].status = 'NO' // declined; the sweep hasn't run yet
    const mails = [
      book('11:30'), // starts when the website booking ends
      book('15:00', { name: 'Ivo Ivanov', phone: '0888 000 001' }), // over the declined one
      book('17:00', { name: 'Eva Koleva', phone: '0888 000 002', svc: CUT_BLOW_DRY }), // 17:00–18:50
      book('18:00', { name: 'Ina Dimova', phone: '0888 000 003' }) // inside Eva's estimate
    ]
    mails.forEach((mail) => {
      b.deliver(mail)
      b.advance(1)
    })
    sync(b)

    expect(studio24Events(b)).toHaveLength(4)
    for (const mail of mails) expect(labelsOf(b, mail.subject)).not.toContain('studio24-overlap')
    expect(b.events.some((ev) => ev.color === RED)).toBe(false)
    expect(b.sent).toHaveLength(0)
  })
})
