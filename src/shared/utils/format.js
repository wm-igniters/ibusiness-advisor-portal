// "en" alone would format dates the American way.
const locales = { en: 'en-GB' }

/**
 * Amounts stay in pounds in every language; only the notation changes.
 * @param {string} language
 * @param {{ today: string }} words
 */
export function createFormatters(language, words) {
  const locale = locales[language] ?? language
  const currency = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'GBP',
    maximumFractionDigits: 0,
  })
  const percent = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 2 })
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric' })
  const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' })
  const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' })

  return {
    formatCurrency: (amount) => currency.format(amount),
    /** @param {number} value 3 means 3% */
    formatPercent: (value) => percent.format(value / 100),
    formatDate: (value) => date.format(value),
    formatWeekdayDate: (value) => `${weekday.format(value)} ${date.format(value)}`,
    /** "Today, 10:00" or "23 Dec 2026, 10:00" */
    formatDateTime(value, now = new Date()) {
      const isToday = value.toDateString() === now.toDateString()
      return `${isToday ? words.today : date.format(value)}, ${time.format(value)}`
    },
  }
}

export const isSameMonth = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()
