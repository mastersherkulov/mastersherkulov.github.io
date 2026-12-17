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
