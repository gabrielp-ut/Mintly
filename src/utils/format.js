export function formatMoney(value, currency = 'USD', locale = 'es-EC') {
  return new Intl.NumberFormat(locale, { style: 'currency', currency, minimumFractionDigits: 2 }).format(Number(value || 0))
}

export function monthKey(date = new Date()) {
  const d = typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date) ? parseLocalDate(date) : new Date(date)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
}

export const FINANCE_TIME_ZONE = 'America/Guayaquil'

export function isoDate(date = new Date()) {
  if (typeof date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) return date
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: FINANCE_TIME_ZONE, year:'numeric',month:'2-digit',day:'2-digit' }).formatToParts(new Date(date))
  const get = type => parts.find(part => part.type === type).value
  return `${get('year')}-${get('month')}-${get('day')}`
}

export function parseLocalDate(value) {
  const [y, m, d] = value.split('-').map(Number)
  return new Date(y, m - 1, d, 12, 0, 0)
}

export function prettyDate(value, language = 'es') {
  if (!value) return ''
  return parseLocalDate(value).toLocaleDateString(language === 'es' ? 'es-EC' : 'en-US', { day: 'numeric', month: 'short' })
}
