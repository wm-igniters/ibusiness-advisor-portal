const LOCALE = 'en-GB'

const currency = new Intl.NumberFormat(LOCALE, {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})
const shortDate = new Intl.DateTimeFormat(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' })
const weekday = new Intl.DateTimeFormat(LOCALE, { weekday: 'short' })
const time = new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit' })

export const formatCurrency = (amount) => currency.format(amount)
export const formatPercent = (value) => `${value}%`
export const formatDate = (date) => shortDate.format(date)
export const formatWeekdayDate = (date) => `${weekday.format(date)} ${shortDate.format(date)}`

export const isSameMonth = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()

/** "Today, 10:00" or "23 Dec 2026, 10:00" */
export function formatDateTime(date, now = new Date()) {
  const day = date.toDateString() === now.toDateString() ? 'Today' : formatDate(date)
  return `${day}, ${time.format(date)}`
}
