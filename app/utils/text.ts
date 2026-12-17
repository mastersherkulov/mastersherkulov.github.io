const LIST = new Intl.ListFormat('en', { type: 'conjunction' })

/** Search engines cut longer descriptions off. */
const MAX_DESCRIPTION_LENGTH = 160

/** "A, B, and C", or "A, B, and 5 more" when there are more than `limit` items. */
export function formatList(items: string[], limit = Infinity): string {
  return items.length > limit
    ? LIST.format([...items.slice(0, limit), `${items.length - limit} more`])
    : LIST.format(items)
}

/** Shortens a text at a word boundary. */
export function truncateText(text: string, maxLength = MAX_DESCRIPTION_LENGTH): string {
  if (text.length <= maxLength) {
    return text
  }
  const cut = text.slice(0, maxLength)
  return `${cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,.;:—-]+$/, '')}…`
}
