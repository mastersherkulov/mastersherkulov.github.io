import { describe, expect, it } from 'vitest'
import { slugify } from '../server/utils/slugify'
import { formatMonthYear, formatPeriod } from '~/utils/date'
import { buildMailtoUrl } from '~/utils/mailto'
import { groupSkills } from '~/utils/skills'
import { createSpherePoints, rotatePoint } from '~/utils/sphere'

describe('slugify', () => {
  it.each([
    ['Mobile Pasture Monitoring System', 'mobile-pasture-monitoring-system'],
    ['kopilka.net', 'kopilka-net'],
    ['Me\'yoriy baho', 'meyoriy-baho'],
    ['  Café! ', 'cafe'],
  ])('%s → %s', (text, slug) => {
    expect(slugify(text)).toBe(slug)
  })
})

describe('dates', () => {
  it('formats a month in UTC', () => {
    expect(formatMonthYear('2021-01-01')).toBe('January, 2021')
  })

  it('marks an open period as present', () => {
    expect(formatPeriod(2015, 2019)).toBe('2015 - 2019')
    expect(formatPeriod(2015, null)).toBe('2015 - Present')
  })
})

describe('buildMailtoUrl', () => {
  it('encodes user input', () => {
    const url = buildMailtoUrl('me@example.com', {
      fullName: 'A & B',
      email: 'a@b.c',
      message: 'Hi?\nBye',
    })

    expect(url).toBe('mailto:me@example.com?subject=Message%20from%20A%20%26%20B'
      + '&body=Hi%3F%0ABye%0A%0AA%20%26%20B%0Aa%40b.c')
  })
})

describe('groupSkills', () => {
  it('keeps the group order, skips empty groups and falls back to technologies', () => {
    const groups = groupSkills([
      { slug: 'brand-new', name: 'Brand New', level: 'advanced' },
      { slug: 'python', name: 'Python', level: 'expert' },
    ])

    expect(groups.map(({ name }) => name)).toEqual(['Programming Languages', 'Technologies'])
  })
})

describe('sphere', () => {
  const distance = ({ x, y, z }: { x: number, y: number, z: number }) => Math.hypot(x, y, z)

  it('places every point on the surface and keeps it there while rotating', () => {
    for (const point of createSpherePoints(14, 100)) {
      expect(distance(point)).toBeCloseTo(100)
      expect(distance(rotatePoint(point, 0.3, -0.7))).toBeCloseTo(100)
    }
  })
})
