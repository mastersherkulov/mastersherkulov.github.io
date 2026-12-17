// UTC keeps the server-rendered and the hydrated text identical in every time zone.
const MONTH = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' })

const ONGOING_LABEL = 'Present'

/** "2021-01-01" → "January, 2021" */
export function formatMonthYear(isoDate: string): string {
  const date = new Date(isoDate)
  return `${MONTH.format(date)}, ${date.getUTCFullYear()}`
}

export function formatPeriod(start: string | number, end: string | number | null): string {
  return `${start} - ${end ?? ONGOING_LABEL}`
}

/** "2021-01-01", "2022-03-01" → "1 year 2 months" */
export function formatDuration(start: string, end: string): string {
  const [from, to] = [new Date(start), new Date(end)]
  const total = (to.getUTCFullYear() - from.getUTCFullYear()) * 12 + to.getUTCMonth() - from.getUTCMonth()
  const months = Math.max(total, 1)

  return [formatCount(Math.floor(months / 12), 'year'), formatCount(months % 12, 'month')]
    .filter(Boolean)
    .join(' ')
}

function formatCount(count: number, unit: string): string {
  return count === 0 ? '' : `${count} ${unit}${count === 1 ? '' : 's'}`
}
