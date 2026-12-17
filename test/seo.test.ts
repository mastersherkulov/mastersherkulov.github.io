import { describe, expect, it } from 'vitest'
import type { Profile } from '#shared/types/profile'
import { pageUrl } from '#shared/utils/paths'
import { buildFaqs } from '~/utils/faq'
import { buildBreadcrumbs } from '~/utils/structured-data'
import { formatList, truncateText } from '~/utils/text'

const SITE_URL = 'https://example.com'

const EMPTY_PROFILE: Profile = {
  fullName: 'A B',
  photo: '/media/me.webp',
  bio: '',
  professions: ['Developer'],
  skills: [],
  employers: [],
  educations: [],
  projects: [],
  awards: [],
}

describe('pageUrl', () => {
  it('always ends with exactly one slash', () => {
    expect(pageUrl('/', SITE_URL)).toBe('https://example.com/')
    expect(pageUrl('/about', SITE_URL)).toBe('https://example.com/about/')
    expect(pageUrl('/about/', SITE_URL)).toBe('https://example.com/about/')
  })
})

describe('formatList', () => {
  it('sums up the items over the limit', () => {
    expect(formatList(['a', 'b', 'c'])).toBe('a, b, and c')
    expect(formatList(['a', 'b', 'c', 'd'], 2)).toBe('a, b, and 2 more')
  })
})

describe('truncateText', () => {
  it('keeps short texts and cuts long ones after a whole word', () => {
    expect(truncateText('Short text.', 20)).toBe('Short text.')
    expect(truncateText('One two, three four', 12)).toBe('One two…')
  })
})

describe('buildBreadcrumbs', () => {
  it('numbers the pages from one', () => {
    const { itemListElement } = buildBreadcrumbs([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
    ], SITE_URL)

    expect(itemListElement.map(({ position, item }) => [position, item]))
      .toEqual([[1, 'https://example.com/'], [2, 'https://example.com/about/']])
  })
})

describe('buildFaqs', () => {
  it('leaves out questions the profile cannot answer', () => {
    expect(buildFaqs(EMPTY_PROFILE).map(({ question }) => question))
      .toEqual(['Who is A B?', 'How can I hire or contact A B?'])
  })

  it('names the current job only', () => {
    const position = { id: 1, title: 'Lead', tasks: [], skills: [], startDate: '2021-01-01', endDate: null, isCurrent: true }
    const faqs = buildFaqs({
      ...EMPTY_PROFILE,
      employers: [
        { name: 'Old', country: '', positions: [{ ...position, isCurrent: false }] },
        { name: 'Acme', country: '', positions: [position] },
      ],
    })

    expect(faqs[1]!.answer).toBe('A B has worked at Acme as Lead since 2021.')
  })
})
