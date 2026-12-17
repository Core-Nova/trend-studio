/**
 * Duration formatting, kept free of imports so the Node build scripts
 * (scripts/seo-routes.mjs) can use it as well as the app.
 */

/** '1 h 30 min' / '1 ч 30 мин' from minutes and localized unit labels. */
export function formatMinutes(minutes, hourLabel, minLabel) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (h && m) return `${h} ${hourLabel} ${m} ${minLabel}`
  if (h) return `${h} ${hourLabel}`
  return `${m} ${minLabel}`
}

/**
 * A service duration in the style of services.json's own `duration` text:
 * '1h 30min' / '45 min' in English, '1 ч. 30 мин.' / '45 мин.' in Bulgarian.
 * Used for the per-option durations, which the data holds only as minutes
 * plus an English string.
 */
export function formatServiceDuration(minutes, lang) {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  if (lang === 'bg') {
    if (h && m) return `${h} ч. ${m} мин.`
    return h ? `${h} ч.` : `${m} мин.`
  }
  if (h && m) return `${h}h ${m}min`
  return h ? `${h}h` : `${m} min`
}
