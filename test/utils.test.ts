import { describe, expect, it } from 'vitest'
import type { Award, Project } from '#shared/types/profile'
import { slugify } from '../server/utils/slugify'
import { groupAwards } from '~/utils/awards'
import { formatDuration, formatMonthYear, formatPeriod } from '~/utils/date'
import { buildMailtoUrl, buildTelegramUrl } from '~/utils/message-links'
import { createPhotoTour } from '~/utils/photo-tour'
import { splitFeatured } from '~/utils/projects'
import { groupSkills, rankSkills } from '~/utils/skills'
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

  it.each([
    ['2021-01-01', '2026-12-17', '5 years 11 months'],
    ['2020-01-01', '2021-01-01', '1 year'],
    ['2019-09-01', '2019-10-01', '1 month'],
    ['2021-01-01', '2021-01-20', '1 month'],
  ])('measures %s – %s as %s', (start, end, duration) => {
    expect(formatDuration(start, end)).toBe(duration)
  })

  it('marks an open period as present', () => {
    expect(formatPeriod(2015, 2019)).toBe('2015 - 2019')
    expect(formatPeriod(2015, null)).toBe('2015 - Present')
  })
})

describe('message links', () => {
  it('encodes the subject and body of an e-mail', () => {
    expect(buildMailtoUrl('me@example.com', 'A & B', 'Hi?\nBye'))
      .toBe('mailto:me@example.com?subject=A%20%26%20B&body=Hi%3F%0ABye')
  })

  it('encodes the text of a Telegram message', () => {
    expect(buildTelegramUrl('someone', 'Hi? A & B')).toBe('https://t.me/someone?text=Hi%3F%20A%20%26%20B')
  })
})

describe('groupSkills', () => {
  it('keeps the group order, skips empty groups and falls back to technologies', () => {
    const groups = groupSkills([
      { slug: 'brand-new', name: 'Brand New', level: 'advanced', years: null },
      { slug: 'python', name: 'Python', level: 'expert', years: 10 },
    ])

    expect(groups.map(({ name }) => name)).toEqual(['Programming Languages', 'Technologies'])
  })
})

describe('rankSkills', () => {
  it('puts higher levels first, then the skills used in more projects', () => {
    const skills = [['a', 'advanced'], ['b', 'expert'], ['c', 'unknown'], ['d', 'expert']]
      .map(([slug, level]) => ({ slug: slug!, name: slug!, level: level!, years: null }))
    const projects = [{ skills: [skills[3]!, skills[0]!] }] as Project[]

    expect(rankSkills(skills, projects).map(({ slug }) => slug)).toEqual(['d', 'b', 'a', 'c'])
  })
})

describe('groupAwards', () => {
  it('follows the kinds of the API, including ones added later', () => {
    const awards = ['patent', 'award', 'cert', 'cert'].map((kind, id) => ({ id, kind }) as Award)

    expect(groupAwards(awards).map(group => [group.title, group.awards.map(({ id }) => id)]))
      .toEqual([['Certificates', [2, 3]], ['Awards', [1]], ['Patent', [0]]])
  })
})

describe('splitFeatured', () => {
  it('takes the projects of the CV, the ones in the given order first', () => {
    const projects = ['a', 'b', 'c', 'd'].map(slug => ({ slug, inCv: slug !== 'b' }) as Project)
    const { featured, others } = splitFeatured(projects, ['d', 'missing', 'b', 'c'])

    expect(featured.map(({ slug }) => slug)).toEqual(['d', 'c', 'a'])
    expect(others.map(({ slug }) => slug)).toEqual(['b'])
  })
})

describe('createPhotoTour', () => {
  it('moves through every stop, pausing at each', () => {
    const { duration, keyframes } = createPhotoTour([0, 100, 300, 302], 100)

    expect(keyframes.map(({ transform }) => transform)).toEqual(
      [0, 100, 100, 300, 300].map(stop => `translateY(${-stop}px)`),
    )
    expect(keyframes.at(-1)!.offset).toBe(1)
    expect(duration).toBeGreaterThan(0)
  })

  it('has nothing to play when the only photo fits the frame', () => {
    expect(createPhotoTour([0, 0], 100).duration).toBe(0)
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
