/**
 * Everything search engines and AI assistants read as *facts* about the salon,
 * generated from the same data the site renders:
 *
 *   - the JSON-LD of every prerendered page (`pageSchemas`): one @graph with
 *     the WebSite, the HairSalon (prices from services.json, rating and
 *     reviews from src/data/reviews.js) and the page itself, plus the page's
 *     BreadcrumbList and — on /about, where the FAQ is shown — its FAQPage
 *   - dist/llms.txt (`buildLlmsTxt`), the plain-text brief for LLM crawlers
 *
 * Why generated and not hand-written in index.html: the hand-written copy
 * drifted. It priced a haircut at "35 EUR" (the lev price — the real one is
 * 17.90 EUR), said Tue/Thu were closed while listing them as open, and served
 * the same English FAQ on every page. AI Overviews quote exactly these fields.
 *
 * Pure (no IO beyond reading the data files at import) — tested in
 * src/__tests__/structuredData.test.js.
 */

import { readFileSync } from 'fs'
import { join } from 'path'
import { fileURLToPath } from 'url'
import { translations } from '../src/translations/index.js'
import { googleReviews } from '../src/data/reviews.js'
import { SITE } from '../src/lib/constants.js'
import { LANGS, DEFAULT_LANG, localePath } from '../src/lib/routes.js'
import { photoAlt, photoPath } from '../src/lib/photos.js'
import { photoSets, photosFor } from './photos.mjs'

const ROOT = fileURLToPath(new URL('..', import.meta.url))
export const BASE_URL = 'https://trendbytedi.com'
export const catalog = JSON.parse(readFileSync(join(ROOT, 'src/data/services.json'), 'utf8'))

const SALON_ID = `${BASE_URL}/#salon`
const WEBSITE_ID = `${BASE_URL}/#website`
const tr = (lang) => (node) => (node && typeof node === 'object' ? node[lang] : node)

/**
 * The PUBLIC hours, as Google Business Profile and Studio24 list them. Tuesday
 * and Thursday (10:00–19:00) are deliberately absent: the studio takes those
 * days only through bookings made on its own website, so to Google and
 * Studio24 they are days off. Listing them here would contradict the Maps
 * listing — and an AI answer quoting two different schedules is worse than
 * one. The by-appointment days are spelled out in prose instead
 * (contact.hoursText, the FAQ, llms.txt).
 */
export const PUBLIC_HOURS = [
  { days: ['Monday', 'Wednesday', 'Friday'], opens: '09:00', closes: '19:30' },
  { days: ['Saturday', 'Sunday'], opens: '09:00', closes: '19:00' },
]

const ADDRESS = {
  en: { street: '8 Tsar Kaloyan St., Mezzanine', locality: 'Sofia', region: 'Sofia City Province' },
  bg: { street: 'ул. Цар Калоян 8, мецанин', locality: 'София', region: 'София-град' },
}

const NAME = { en: 'TREND Hair Boutique Studio', bg: 'TREND Бутиково фризьорско студио' }

/** The URL a route is served at in a language — trailing slash, as Pages serves it. */
export const pageUrl = (route, lang) =>
  `${BASE_URL}${localePath(route === '/' ? '/' : `${route}/`, lang)}`

const money = (n) => Number(n).toFixed(2)

// ---------- offers ----------

/** Every EUR price of an item: its own and each option's. */
const pricesOf = (item) =>
  [item.price_eur, ...(item.options || []).map((o) => o.eur)].filter((p) => p != null)

/**
 * One Offer per service. A single fixed price is `price`; anything that varies
 * (a "from" price, or options by hair length / care level) becomes a min–max
 * PriceSpecification, so no answer can quote one option as *the* price.
 */
const offerFor = (item, t) => {
  const prices = pricesOf(item)
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const varies = item.price_note || min !== max
  const priceSpecification = varies
    ? { '@type': 'PriceSpecification', minPrice: money(min), ...(max > min && { maxPrice: money(max) }), priceCurrency: 'EUR' }
    : { '@type': 'PriceSpecification', price: money(min), priceCurrency: 'EUR' }
  const service = { '@type': 'Service', name: t(item.name), provider: { '@id': SALON_ID } }
  if (item.options?.length) {
    service.description = item.options
      .filter((o) => o.eur != null)
      .map((o) => `${t(o.name)}: ${money(o.eur)} €`)
      .join('; ')
  }
  return { '@type': 'Offer', itemOffered: service, priceSpecification }
}

export const offerCatalog = (lang) => {
  const t = tr(lang)
  return {
    '@type': 'OfferCatalog',
    '@id': `${pageUrl('/services', lang)}#catalog`,
    name: t(translations.services.title),
    itemListElement: catalog.services.categories.map((cat) => ({
      '@type': 'OfferCatalog',
      name: t(cat.name),
      itemListElement: cat.items.filter((i) => pricesOf(i).length).map((i) => offerFor(i, t)),
    })),
  }
}

/** Lowest and highest EUR price on the menu — the salon's `priceRange`. */
export const priceSpan = () => {
  const all = catalog.services.categories.flatMap((c) => c.items.flatMap(pricesOf))
  return [Math.min(...all), Math.max(...all)]
}

// ---------- reviews ----------

/**
 * aggregateRating straight from the weekly scrape. Omitted (never defaulted)
 * when the scrape has no numbers — a made-up 5.0 is what shipped once before.
 */
const aggregateRating = () => {
  const rating = Number(googleReviews.rating)
  const count = Number(googleReviews.totalCount)
  if (!(rating > 0 && count > 0)) return undefined
  return { '@type': 'AggregateRating', ratingValue: rating.toFixed(1), reviewCount: String(count), bestRating: '5' }
}

/** The first five reviews with text (the scrape orders them best and newest first). */
const reviews = (lang) =>
  googleReviews.reviews
    .filter((r) => r.text?.[lang]?.trim())
    .slice(0, 5)
    .map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      ...(r.date && { datePublished: r.date }),
      reviewRating: { '@type': 'Rating', ratingValue: String(r.rating), bestRating: '5' },
      reviewBody: r.text[lang],
    }))

// ---------- entities ----------

const imageObject = (photo, lang) => ({
  '@type': 'ImageObject',
  contentUrl: `${BASE_URL}${photoPath(photo)}`,
  caption: photoAlt(photo, lang),
  width: photo.width,
  height: photo.height,
})

export const salonSchema = (lang) => {
  const t = tr(lang)
  const a = ADDRESS[lang]
  const [low, high] = priceSpan()
  const rating = aggregateRating()
  return {
    '@type': 'HairSalon',
    '@id': SALON_ID,
    name: NAME[lang],
    alternateName: [NAME.en, NAME.bg, 'TREND by Tedi', 'TREND Studio Sofia'].filter((n) => n !== NAME[lang]),
    description: t(translations.seo.summary),
    slogan: t(translations.hero.tagline),
    url: pageUrl('/', lang),
    logo: `${BASE_URL}/logo-512.png`,
    image: [...photoSets.salon, ...photoSets.gallery.slice(0, 3)].map((p) => `${BASE_URL}${photoPath(p)}`),
    telephone: '+359888599590',
    email: 'trendstudiotedi@gmail.com',
    address: {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.locality,
      addressRegion: a.region,
      postalCode: '1000',
      addressCountry: 'BG',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 42.6945, longitude: 23.3255 },
    hasMap: SITE.mapsUrl,
    openingHoursSpecification: PUBLIC_HOURS.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    ...(rating && { aggregateRating: rating }),
    review: reviews(lang),
    priceRange: `€${money(low)}–€${money(high)}`,
    currenciesAccepted: 'EUR',
    paymentAccepted: ['Cash', 'Credit Card', 'Debit Card'],
    areaServed: { '@type': 'City', name: lang === 'bg' ? 'София' : 'Sofia', sameAs: 'https://en.wikipedia.org/wiki/Sofia' },
    knowsLanguage: ['bg', 'en'],
    knowsAbout: [
      'Balayage', 'Hair coloring', 'Highlights', 'Bridal hairstyles', 'Hair treatments', 'Bond repair',
      'KYDRA by Phyto', 'REDKEN', 'ALTERNA Caviar', 'K18 Molecular Repair',
    ],
    founder: { '@type': 'Person', name: lang === 'bg' ? 'Теди' : 'Tedi', jobTitle: lang === 'bg' ? 'Фризьор' : 'Hair stylist' },
    hasOfferCatalog: offerCatalog(lang),
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: SITE.studio24Url,
        actionPlatform: ['https://schema.org/DesktopWebPlatform', 'https://schema.org/MobileWebPlatform'],
      },
      result: { '@type': 'Reservation', name: lang === 'bg' ? 'Запазване на час' : 'Book Appointment' },
    },
    // Profiles that are the same business — how AI engines tie the site, the
    // Maps listing and the socials into one entity.
    sameAs: [SITE.mapsUrl, SITE.instagramUrl, SITE.studio24Url],
  }
}

const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${BASE_URL}/`,
  name: NAME.en,
  alternateName: NAME.bg,
  inLanguage: LANGS,
  publisher: { '@id': SALON_ID },
})

/** schema.org page type per route — what each page *is* to a parser. */
const PAGE_TYPE = {
  '/': 'WebPage',
  '/services': 'WebPage',
  '/gallery': 'ImageGallery',
  '/about': 'AboutPage',
  '/contact': 'ContactPage',
}

const NAV_KEY = (route) => (route === '/' ? 'home' : route.slice(1))

export const breadcrumbSchema = (route, lang) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { name: tr(lang)(translations.nav.home), item: pageUrl('/', lang) },
    { name: tr(lang)(translations.nav[NAV_KEY(route)]), item: pageUrl(route, lang) },
  ].map((c, i) => ({ '@type': 'ListItem', position: i + 1, ...c })),
})

export const faqSchema = (lang) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: lang,
  mainEntity: translations.faq.items.map((item) => ({
    '@type': 'Question',
    name: item.q[lang],
    acceptedAnswer: { '@type': 'Answer', text: item.a[lang] },
  })),
})

/**
 * All JSON-LD blocks of one page, each an object ready for JSON.stringify.
 * `id` marks the block React's useBreadcrumbSchema takes over at runtime
 * (same element id), so a visitor never ends up with two breadcrumb lists.
 */
export const pageSchemas = (route, lang, { title, description, dateModified } = {}) => {
  const page = {
    '@type': PAGE_TYPE[route] || 'WebPage',
    '@id': `${pageUrl(route, lang)}#webpage`,
    url: pageUrl(route, lang),
    ...(title && { name: title }),
    ...(description && { description }),
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': SALON_ID },
    ...(dateModified && { dateModified }),
  }
  if (route === '/services') page.mainEntity = { '@id': `${pageUrl('/services', lang)}#catalog` }
  const photos = route === '/' ? [] : photosFor(route)
  if (photos.length) page.image = photos.map((p) => imageObject(p, lang))

  const blocks = [{ data: { '@context': 'https://schema.org', '@graph': [websiteSchema(), salonSchema(lang), page] } }]
  if (route !== '/') blocks.push({ id: 'breadcrumb-schema', data: breadcrumbSchema(route, lang) })
  if (route === '/about') blocks.push({ data: faqSchema(lang) })
  return blocks
}

/** `<script>` tags for pageSchemas; `<` escaped so text can never close the tag. */
export const schemaTags = (blocks) =>
  blocks
    .map(({ id, data }) => {
      const json = JSON.stringify(data, null, 2).replace(/</g, '\\u003c')
      return `<script type="application/ld+json"${id ? ` id="${id}"` : ''}>\n${json}\n</script>`
    })
    .join('\n')

// ---------- llms.txt ----------

const priceLine = (item, t) => {
  const prices = pricesOf(item)
  if (!prices.length) return `- ${t(item.name)}`
  const min = Math.min(...prices)
  const max = Math.max(...prices)
  const range = min === max && !item.price_note ? `${money(min)} €` : `${money(min)}–${money(max)} €`
  return `- ${t(item.name)}${item.duration ? ` (${t(item.duration)})` : ''}: ${range}`
}

const LLMS_LABELS = {
  en: {
    facts: 'Key facts', address: 'Address', phone: 'Phone / Viber', email: 'Email', hours: 'Opening hours',
    booking: 'Online booking', maps: 'Google Maps', instagram: 'Instagram', rating: 'Google rating',
    of: 'from', reviews: 'reviews', languages: 'Languages', languagesText: 'Bulgarian; English with translation software',
    services: 'Services and prices (EUR)', faq: 'Frequently asked questions', pages: 'Pages',
  },
  bg: {
    facts: 'Основни факти', address: 'Адрес', phone: 'Телефон / Viber', email: 'Имейл', hours: 'Работно време',
    booking: 'Онлайн резервация', maps: 'Google Maps', instagram: 'Instagram', rating: 'Оценка в Google',
    of: 'от', reviews: 'отзива', languages: 'Езици', languagesText: 'български; английски със софтуер за превод',
    services: 'Услуги и цени (EUR)', faq: 'Често задавани въпроси', pages: 'Страници',
  },
}

const llmsSection = (lang, routes) => {
  const t = tr(lang)
  const L = LLMS_LABELS[lang]
  const rating = aggregateRating()
  const out = [
    `## ${L.facts}`,
    '',
    `- ${L.address}: ${t(translations.contact.addressText).replace(/\n\(/g, ' (').replace(/\n/g, ', ')}`,
    `- ${L.phone}: +359 888 599 590`,
    `- ${L.email}: trendstudiotedi@gmail.com`,
    `- ${L.hours}: ${t(translations.contact.hoursText).replace(/\n/g, '; ')}`,
    `- ${L.booking}: ${SITE.studio24Url}`,
    `- ${L.maps}: ${SITE.mapsUrl}`,
    `- ${L.instagram}: ${SITE.instagramUrl}`,
    ...(rating ? [`- ${L.rating}: ${rating.ratingValue}/5 ${L.of} ${rating.reviewCount} ${L.reviews}`] : []),
    `- ${L.languages}: ${L.languagesText}`,
    '',
    `## ${L.services}`,
    '',
  ]
  for (const cat of catalog.services.categories) {
    out.push(`### ${t(cat.name)}`, '', ...cat.items.map((i) => priceLine(i, t)), '')
  }
  out.push(t(catalog.price_note).replace(/^\*\s*/, ''), '', `## ${L.faq}`, '')
  for (const item of translations.faq.items) out.push(`### ${item.q[lang]}`, '', item.a[lang], '')
  out.push(`## ${L.pages}`, '')
  for (const [route, meta] of routes) {
    out.push(`- [${meta.title[lang]}](${pageUrl(route, lang)}): ${meta.description[lang]}`)
  }
  return out.join('\n')
}

/**
 * dist/llms.txt (llmstxt.org): one Markdown brief, English then Bulgarian,
 * built from the same data as the pages so it can never disagree with them.
 * `routes` is [[route, { title, description }]] from seo-routes' ROUTES.
 */
export const buildLlmsTxt = (routes) =>
  [
    `# ${NAME.en}`,
    '',
    `> ${translations.seo.summary.en}`,
    '',
    llmsSection('en', routes),
    '',
    `# ${NAME.bg}`,
    '',
    `> ${translations.seo.summary.bg}`,
    '',
    llmsSection(DEFAULT_LANG, routes),
    '',
  ].join('\n')
