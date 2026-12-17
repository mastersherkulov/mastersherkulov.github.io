import { describe, expect, it } from 'vitest'
import { mapProfile } from '../server/utils/profile-mapper'
import type { PortflyExperience, PortflyProfile, PortflyProject } from '../server/types/portfly'

function createProject(overrides: Partial<PortflyProject> = {}): PortflyProject {
  return {
    id: 1,
    name: 'Land Vision',
    desc: '',
    url: '',
    profession: { slug: 'full-stack-developer', name: 'Full Stack Developer' },
    start_date: '2025-08-01',
    updated_at: '2025-09-01T00:00:00Z',
    is_draft: false,
    in_cv: false,
    skills: [],
    cover: null,
    photos: [],
    ...overrides,
  }
}

function createExperience(overrides: Partial<PortflyExperience> = {}): PortflyExperience {
  return {
    id: 1,
    title: 'Developer',
    company: 'Acme',
    country: { name: 'Uzbekistan' },
    start_date: '2021-01-01',
    end_date: null,
    is_current: true,
    tasks: [],
    skills: [],
    ...overrides,
  }
}

function createProfile(overrides: Partial<PortflyProfile> = {}): PortflyProfile {
  return {
    user: { full_name: 'Farrukh Sherkulov', photo: 'https://portfly.me/media/users/me.webp' },
    bio: '',
    professions: [],
    skills: [],
    experiences: [],
    educations: [],
    projects: [],
    awards: [],
    ...overrides,
  }
}

describe('mapProfile', () => {
  it('serves upstream images from the local media path', () => {
    const { photo, projects } = mapProfile(createProfile({
      projects: [createProject({
        cover: 'https://portfly.me/media/projects/b.webp',
        photos: [
          { photo: 'https://portfly.me/media/projects/b.webp', order: 1 },
          { photo: 'https://portfly.me/media/projects/a.webp', order: 0 },
        ],
      })],
    }))

    expect(photo).toBe('/media/users/me.webp')
    expect(projects[0]!.cover).toBe('/media/projects/b.webp')
    expect(projects[0]!.photos).toEqual(['/media/projects/a.webp', '/media/projects/b.webp'])
  })

  it('groups positions of the same company', () => {
    const { employers } = mapProfile(createProfile({
      experiences: [
        createExperience({ id: 1, company: 'Acme' }),
        createExperience({ id: 2, company: 'Globex' }),
        createExperience({ id: 3, company: 'Acme' }),
      ],
    }))

    expect(employers.map(({ name, positions }) => [name, positions.map(({ id }) => id)]))
      .toEqual([['Acme', [1, 3]], ['Globex', [2]]])
  })

  it('leaves drafts out', () => {
    const { projects } = mapProfile(createProfile({ projects: [createProject({ is_draft: true })] }))

    expect(projects).toEqual([])
  })

  it('builds a unique slug from the name without its tagline', () => {
    const { projects } = mapProfile(createProfile({
      projects: [
        createProject({ id: 1, name: 'Portfly — Freelance Platform' }),
        createProject({ id: 2, name: 'Portfly' }),
        createProject({ id: 3, name: '門' }),
      ],
    }))

    expect(projects.map(({ slug }) => slug)).toEqual(['portfly', 'portfly-2', '3'])
    expect(projects[0]!.shortName).toBe('Portfly')
  })

  it('replaces a leading masked handle with the project name', () => {
    const { projects } = mapProfile(createProfile({
      projects: [createProject({ name: 'NotBusyBot', desc: '[contact hidden] is a Telegram bot.' })],
    }))

    expect(projects[0]!.description).toBe('NotBusyBot is a Telegram bot.')
  })

  it('keeps skill levels and years', () => {
    const { skills } = mapProfile(createProfile({
      skills: [{ skill: { slug: 'python', name: 'Python' }, level: 'expert', years: 10 }],
    }))

    expect(skills).toEqual([{ slug: 'python', name: 'Python', level: 'expert', years: 10 }])
  })

  it('maps award dates and turns empty links into null', () => {
    const award = { id: 1, kind: 'cert', name: 'CSS', organization: 'HackerRank', photo: null, credential_id: '', skills: [], issued_date: null, url: '' }
    const { awards } = mapProfile(createProfile({
      awards: [award, { ...award, id: 2, issued_date: '2023-01-23', url: 'https://example.com/css' }],
    }))

    expect(awards.map(({ issuedDate, url }) => [issuedDate, url]))
      .toEqual([[null, null], ['2023-01-23', 'https://example.com/css']])
  })

  it('normalizes missing values', () => {
    const { projects } = mapProfile(createProfile({
      projects: [createProject({ url: '', profession: null })],
    }))

    expect(projects[0]!.url).toBeNull()
    expect(projects[0]!.category).toEqual({ slug: 'other', name: 'Other' })
  })
})
