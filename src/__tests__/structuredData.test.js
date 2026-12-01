// @vitest-environment node
/**
 * The facts search engines and AI answers read about the salon
 * (scripts/structured-data.mjs) must match the data the site shows. The
 * hand-written JSON-LD this replaced priced a haircut at 35 EUR (the lev
 * price) and contradicted the opening hours.
 */
import {
  pageSchemas,
  salonSchema,
  faqSchema,
  offerCatalog,
  buildLlmsTxt,
  schemaTags,
  catalog,
  PUBLIC_HOURS,
} from '../../scripts/structured-data.mjs'
import { applyStructuredData } from '../../scripts/seo-routes.mjs'
import { translations } from '../translations'
import { googleReviews } from '../data/reviews'

const allEur = new Set(
  catalog.services.categories.flatMap((c) =>
    c.items.flatMap((i) => [i.price_eur, ...(i.options || []).map((o) => o.eur)]).filter((p) => p != null)
  )
)

describe('offer catalog', () => {
  it('lists every priced service from services.json with its EUR price', () => {
    const cat = offerCatalog('en')
    const offers = cat.itemListElement.flatMap((c) => c.itemListElement)
    const priced = catalog.services.categories.flatMap((c) => c.items).filter((i) => i.price_eur != null)
    expect(offers).toHaveLength(priced.length)
    for (const o of offers) {
      const spec = o.priceSpecification
      expect(spec.priceCurrency).toBe('EUR')
      const low = Number(spec.price ?? spec.minPrice)
      expect(allEur.has(low)).toBe(true)
    }
  })

  it('gives the women\'s haircut its real euro price, not the lev one', () => {
    const offers = offerCatalog('en').itemListElement.flatMap((c) => c.itemListElement)
    const cut = offers.find((o) => o.itemOffered.name === "Women's Haircut")
    expect(cut.priceSpecification.minPrice).toBe('17.90')
  })

  it('names services in the page language', () => {
    const bg = offerCatalog('bg').itemListElement[0]
    expect(bg.name).toBe(catalog.services.categories[0].name.bg)
  })
})

describe('FAQ', () => {
  it('quotes only prices that exist in services.json', () => {
    for (const item of translations.faq.items) {
      for (const lang of ['en', 'bg']) {
        for (const [, n] of item.a[lang].matchAll(/(\d+(?:\.\d+)?) EUR/g)) {
          expect(allEur.has(Number(n)), `${n} EUR in "${item.q.en}" (${lang})`).toBe(true)
        }
      }
    }
  })

  it('is emitted in the page language, only on /about where it is shown', () => {
    expect(faqSchema('bg').mainEntity[0].name).toBe(translations.faq.items[0].q.bg)
    const types = (route) => pageSchemas(route, 'en').map((b) => b.data['@type'])
    expect(types('/about')).toContain('FAQPage')
    for (const r of ['/', '/services', '/gallery', '/contact']) expect(types(r)).not.toContain('FAQPage')
  })
})

describe('salon entity', () => {
  it('lists the public hours only — Tue/Thu are website-booking days', () => {
    const days = salonSchema('en').openingHoursSpecification.flatMap((h) => h.dayOfWeek)
    expect(days).not.toContain('Tuesday')
    expect(days).not.toContain('Thursday')
    expect(days).toHaveLength(PUBLIC_HOURS.flatMap((h) => h.days).length)
  })

  it('takes rating and count from the review scrape', () => {
    const r = salonSchema('en').aggregateRating
    expect(r.ratingValue).toBe(Number(googleReviews.rating).toFixed(1))
    expect(r.reviewCount).toBe(String(googleReviews.totalCount))
  })

  it('links the Google Maps listing as the same entity', () => {
    const s = salonSchema('bg')
    expect(s.sameAs.some((u) => u.includes('maps.google.com'))).toBe(true)
    expect(s.hasMap).toContain('maps.google.com')
    expect(s.address.streetAddress).toMatch(/Цар Калоян/)
  })
})

describe('page schemas', () => {
  it('gives every page its own typed WebPage in its language, with breadcrumbs off home', () => {
    const blocks = pageSchemas('/contact', 'en', { title: 'Contact', dateModified: '2026-12-01' })
    const page = blocks[0].data['@graph'].find((n) => n['@type'] === 'ContactPage')
    expect(page.url).toBe('https://trendbytedi.com/en/contact/')
    expect(page.inLanguage).toBe('en')
    expect(page.dateModified).toBe('2026-12-01')
    expect(blocks.find((b) => b.id === 'breadcrumb-schema').data['@type']).toBe('BreadcrumbList')
    expect(pageSchemas('/', 'bg').some((b) => b.id)).toBe(false)
  })

  it('replaces the shell\'s JSON-LD instead of adding to it', () => {
    const shell = '<html><head>\n<script type="application/ld+json">{"old":1}</script>\n</head><body></body></html>'
    const out = applyStructuredData(shell, pageSchemas('/services', 'bg'))
    expect(out).not.toContain('"old"')
    expect(out.match(/application\/ld\+json/g)).toHaveLength(2)
    for (const [, json] of out.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      expect(() => JSON.parse(json)).not.toThrow()
    }
  })

  it('escapes "<" so a text field can never close the script tag', () => {
    expect(schemaTags([{ data: { x: '</script><b>' } }])).not.toContain('</script><b>')
  })
})

describe('llms.txt', () => {
  const txt = buildLlmsTxt([['/', { title: { en: 'Home', bg: 'Начало' }, description: { en: 'd', bg: 'д' } }]])

  it('carries both languages, the prices, hours and the Maps listing', () => {
    expect(txt).toMatch(/^# TREND Hair Boutique Studio/)
    expect(txt).toContain('# TREND Бутиково фризьорско студио')
    expect(txt).toContain('17.90')
    expect(txt).toContain('by appointment only')
    expect(txt).toContain('maps.google.com')
    expect(txt).toContain('https://trendbytedi.com/en/')
  })
})
