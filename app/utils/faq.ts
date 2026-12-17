import type { Profile } from '#shared/types/profile'
import { FEATURED_PROJECTS, HIRE_URL, SITE } from '~/config/site'
import type { SkillGroupName } from '~/config/skills'
import { formatPeriod } from '~/utils/date'
import { splitFeatured } from '~/utils/projects'
import { groupSkills, rankSkills } from '~/utils/skills'
import { formatList } from '~/utils/text'

export interface Faq {
  question: string
  answer: string
}

const MAX_LISTED = 5
const MAIN_SKILL_GROUPS: SkillGroupName[] = ['Programming Languages', 'Frameworks', 'Databases']

/** Short answers about the person, always in step with the profile. */
export function buildFaqs(profile: Profile): Faq[] {
  const { fullName, professions } = profile

  return [
    {
      question: `Who is ${fullName}?`,
      answer: `${fullName}, also known as ${SITE.name}, is a ${formatList(professions)} based in ${SITE.location}.`,
    },
    ...describeJob(profile),
    ...describeProjects(profile),
    ...describeSkills(profile),
    ...describeEducation(profile),
    ...describeAwards(profile),
    {
      question: `How can I hire or contact ${fullName}?`,
      answer: `Write on Telegram (@${SITE.telegram}) or by e-mail (${SITE.email}), or hire on Portfly: ${HIRE_URL}`,
    },
  ]
}

// Each part is left out when the profile has nothing to say about it.

function describeJob({ fullName, employers }: Profile): Faq[] {
  return employers.flatMap(({ name, positions }) => positions
    .filter(({ isCurrent }) => isCurrent)
    .map(({ title, startDate }) => ({
      question: `Where does ${fullName} work?`,
      answer: `${fullName} has worked at ${name} as ${title} since ${startDate.slice(0, 4)}.`,
    })))
    .slice(0, 1)
}

function describeProjects({ fullName, projects }: Profile): Faq[] {
  const { featured, others } = splitFeatured(projects, FEATURED_PROJECTS)
  const names = [...featured, ...others].map(({ shortName }) => shortName)

  return names.length === 0
    ? []
    : [{
        question: `What projects has ${fullName} built?`,
        answer: `The portfolio includes ${formatList(names, MAX_LISTED)}.`,
      }]
}

function describeSkills({ fullName, skills, projects }: Profile): Faq[] {
  const names = groupSkills(rankSkills(skills, projects).filter(({ level }) => level === 'expert'))
    .filter(({ name }) => MAIN_SKILL_GROUPS.includes(name))
    .flatMap(group => group.skills.map(({ name }) => name))

  return names.length === 0
    ? []
    : [{
        question: `Which technologies does ${fullName} know best?`,
        answer: `Expert-level skills include ${formatList(names)}.`,
      }]
}

function describeEducation({ fullName, educations }: Profile): Faq[] {
  return educations.slice(0, 1).map(({ institution, degree, fieldOfStudy, startYear, endYear }) => ({
    question: `Where did ${fullName} study?`,
    answer: `${[institution, fieldOfStudy, degree].filter(Boolean).join(', ')} (${formatPeriod(startYear, endYear)}).`,
  }))
}

function describeAwards({ fullName, awards }: Profile): Faq[] {
  const issuers = [...new Set(awards.map(({ organization }) => organization))]

  return awards.length === 0
    ? []
    : [{
        question: `What certificates and awards does ${fullName} have?`,
        answer: `${awards.length} certificates and awards, issued by ${formatList(issuers)}.`,
      }]
}
