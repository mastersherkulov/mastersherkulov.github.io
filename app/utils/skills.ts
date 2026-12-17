import type { Profile, Project, RatedSkill, Skill } from '#shared/types/profile'
import { DEFAULT_SKILL_META, SKILL_GROUPS, SKILL_LEVELS, SKILL_META } from '~/config/skills'
import type { SkillGroupName, SkillMeta } from '~/config/skills'

export interface SkillGroup {
  name: SkillGroupName
  skills: RatedSkill[]
}

const uses = ({ slug }: Skill) => ({ skills }: { skills: Skill[] }) =>
  skills.some(skill => skill.slug === slug)

export function getSkillMeta(slug: string): SkillMeta {
  return SKILL_META[slug] ?? DEFAULT_SKILL_META
}

/** One for the lowest level; zero for a level that is not known here. */
export function getLevelRank(level: string): number {
  return SKILL_LEVELS.indexOf(level) + 1
}

/** Strongest first: by level, then by the number of projects made with the skill. */
export function rankSkills(skills: RatedSkill[], projects: Project[]): RatedSkill[] {
  const countProjects = (skill: Skill) => projects.filter(uses(skill)).length

  return skills.toSorted((a, b) =>
    getLevelRank(b.level) - getLevelRank(a.level) || countProjects(b) - countProjects(a))
}

export function groupSkills(skills: RatedSkill[]): SkillGroup[] {
  return SKILL_GROUPS
    .map(name => ({ name, skills: skills.filter(({ slug }) => getSkillMeta(slug).group === name) }))
    .filter(group => group.skills.length > 0)
}

/** Everything in the profile that the skill was used for. */
export function findSkillUsage(skill: Skill, { projects, employers, awards }: Profile) {
  return {
    projects: projects.filter(uses(skill)),
    employers: employers.filter(({ positions }) => positions.some(uses(skill))),
    awards: awards.filter(uses(skill)),
  }
}
