import type { Award } from '#shared/types/profile'

/** Headings of the kinds known so far, in the order they are shown. */
const KIND_TITLES: Record<string, string> = {
  cert: 'Certificates',
  award: 'Awards',
}

export interface AwardGroup {
  kind: string
  title: string
  awards: Award[]
}

/** Groups by the kind set on Portfly. A kind added there later gets a group of its own. */
export function groupAwards(awards: Award[]): AwardGroup[] {
  const kinds = new Set([...Object.keys(KIND_TITLES), ...awards.map(({ kind }) => kind)])

  return [...kinds]
    .map(kind => ({
      kind,
      title: KIND_TITLES[kind] ?? kind.charAt(0).toUpperCase() + kind.slice(1),
      awards: awards.filter(award => award.kind === kind),
    }))
    .filter(group => group.awards.length > 0)
}
