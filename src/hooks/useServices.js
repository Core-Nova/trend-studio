import { useLanguage } from '../contexts/LanguageContext'
import { translations, fill } from '../translations'
import { formatServiceDuration } from '../lib/duration'
import { SITE } from '../lib/constants'
import servicesData from '../data/services.json'

const SERVICE_ICONS = ['\u2702', '\u2726', '\u2727']
const PREVIEW_LIMIT = 4

export const useServices = ({ withPricing = false } = {}) => {
  const { t, lang } = useLanguage()

  const categories = servicesData.services.categories.map((category, i) => {
    const base = {
      id: category.id,
      icon: SERVICE_ICONS[i] || '\u2726',
      name: t(category.name),
      countLabel: category.items.length === 1
        ? t(translations.services.countOne)
        : fill(t(translations.services.count), { n: category.items.length }),
      moreLabel: t(translations.services.more),
      description: t(translations.services.descriptions[i]),
      preview: category.items.slice(0, PREVIEW_LIMIT).map(item => t(item.name)),
      hasMore: category.items.length > PREVIEW_LIMIT
    }

    if (!withPricing) return base

    return {
      ...base,
      items: category.items.map(item => ({
        name: t(item.name),
        duration: t(item.duration),
        priceEur: item.price_eur,
        note: item.price_note ? t(item.price_note) : null,
        options: item.options ? item.options.map(opt => ({
          name: t(opt.name),
          // Options carry only an English duration string; format their
          // minutes in the page language instead.
          duration: formatServiceDuration(opt.minutes, lang),
          eur: opt.eur
        })) : null
      }))
    }
  })

  const consultCta = withPricing ? {
    title: t(translations.services.consultCta.title),
    body: t(translations.services.consultCta.body),
    ctaText: t(translations.services.consultCta.ctaText),
    handle: t(translations.services.consultCta.handle),
    href: SITE.viberUrl
  } : null

  return {
    sectionTag: t(translations.services.sectionTag),
    title: t(translations.services.title),
    seeAllBtn: t(translations.services.seeAllBtn),
    note: withPricing ? t(servicesData.price_note) : null,
    ctaText: withPricing ? t(translations.hero.bookBtn) : null,
    showBookCta: withPricing,
    categories,
    consultCta
  }
}
