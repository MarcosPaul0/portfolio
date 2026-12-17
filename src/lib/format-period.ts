const months = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez']

function formatMonth(yearMonth: string): string {
  const match = /^(\d{4})-(\d{2})$/.exec(yearMonth)
  const month = match ? Number(match[2]) : 0
  if (!match || month < 1 || month > 12) {
    throw new Error(`expected YYYY-MM, got "${yearMonth}"`)
  }
  const name = months[month - 1]
  const year = match[1]
  return `${name} ${year}`
}

/** "2022-01", undefined -> "jan 2022 – atual" */
export function formatPeriod(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'atual'}`
}
