import type { Award, Category, Education, Employer, Profile, Project } from '#shared/types/profile'
import type {
  PortflyAward,
  PortflyEducation,
  PortflyExperience,
  PortflyProfile,
  PortflyProject,
  PortflyTerm,
} from '../types/portfly'
import { toMediaPath } from './media'
import { slugify } from './slugify'

const TAGLINE_SEPARATOR = ' — '
const LEADING_HIDDEN_CONTACT = /^\[contact hidden\]/
const UNCATEGORIZED: Category = { slug: 'other', name: 'Other' }

export function mapProfile(source: PortflyProfile): Profile {
  return {
    fullName: source.user.full_name,
    photo: toMediaPath(source.user.photo),
    bio: source.bio,
    professions: source.professions.map(({ name }) => name),
    skills: source.skills.map(({ skill, level, years }) => ({ ...mapTerm(skill), level, years })),
    employers: groupByEmployer(source.experiences),
    educations: source.educations.map(mapEducation),
    projects: mapProjects(source.projects),
    awards: source.awards.map(mapAward),
  }
}

function mapTerm({ slug, name }: PortflyTerm): PortflyTerm {
  return { slug, name }
}

/** The API lists positions one by one; the site shows them grouped by company. */
function groupByEmployer(experiences: PortflyExperience[]): Employer[] {
  const employers = new Map<string, Employer>()

  for (const experience of experiences) {
    const employer = employers.get(experience.company) ?? {
      name: experience.company,
      country: experience.country?.name ?? '',
      positions: [],
    }
    employer.positions.push({
      id: experience.id,
      title: experience.title,
      tasks: experience.tasks,
      skills: experience.skills.map(mapTerm),
      startDate: experience.start_date,
      endDate: experience.end_date,
      isCurrent: experience.is_current,
    })
    employers.set(experience.company, employer)
  }

  return [...employers.values()]
}

function mapEducation(education: PortflyEducation): Education {
  return {
    id: education.id,
    institution: education.institution,
    degree: education.degree,
    fieldOfStudy: education.field_of_study,
    country: education.country?.name ?? '',
    startYear: education.start_year,
    endYear: education.end_year,
  }
}

function mapAward(award: PortflyAward): Award {
  return {
    id: award.id,
    kind: award.kind,
    name: award.name,
    organization: award.organization,
    photo: award.photo && toMediaPath(award.photo),
    credentialId: award.credential_id || null,
    skills: award.skills.map(mapTerm),
    issuedDate: award.issued_date,
    url: award.url || null,
  }
}

function mapProjects(projects: PortflyProject[]): Project[] {
  const usedSlugs = new Set<string>()

  return projects
    .filter(project => !project.is_draft)
    .map((project) => {
      const shortName = project.name.split(TAGLINE_SEPARATOR, 1)[0]!
      const baseSlug = slugify(shortName)
      const slug = !baseSlug || usedSlugs.has(baseSlug)
        ? [baseSlug, project.id].filter(Boolean).join('-')
        : baseSlug
      usedSlugs.add(slug)

      return {
        id: project.id,
        slug,
        name: project.name,
        shortName,
        // Portfly masks handles in texts; a leading one is the product's own name.
        description: project.desc.replace(LEADING_HIDDEN_CONTACT, shortName),
        url: project.url || null,
        startDate: project.start_date,
        updatedAt: project.updated_at,
        inCv: project.in_cv,
        category: project.profession ? mapTerm(project.profession) : UNCATEGORIZED,
        skills: project.skills.map(mapTerm),
        cover: project.cover && toMediaPath(project.cover),
        photos: project.photos
          .toSorted((a, b) => a.order - b.order)
          .map(({ photo }) => toMediaPath(photo)),
      }
    })
}
