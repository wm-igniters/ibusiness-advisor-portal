/** UK tax years start on 6 April. Returns e.g. "2026/27". */
export function taxYearLabel(date) {
  const year = date.getFullYear()
  const start = date >= new Date(year, 3, 6) ? year : year - 1
  return `${start}/${String((start + 1) % 100).padStart(2, '0')}`
}
