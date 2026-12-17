const DIACRITICS = /\p{Mark}/gu
const APOSTROPHES = /['’‘ʻʼ`]/g
const NON_ALPHANUMERIC = /[^a-z0-9]+/g
const EDGE_DASHES = /^-|-$/g

export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(DIACRITICS, '')
    .replace(APOSTROPHES, '')
    .toLowerCase()
    .replace(NON_ALPHANUMERIC, '-')
    .replace(EDGE_DASHES, '')
}
