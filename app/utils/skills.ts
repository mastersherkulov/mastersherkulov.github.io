import type { RatedSkill } from '#shared/types/profile'
import { DEFAULT_SKILL_META, SKILL_GROUPS, SKILL_META } from '~/config/skills'
import type { SkillGroupName, SkillMeta } from '~/config/skills'

export interface SkillGroup {
  name: SkillGroupName
  skills: RatedSkill[]
}

export function getSkillMeta(slug: string): SkillMeta {
  return SKILL_META[slug] ?? DEFAULT_SKILL_META
}

export function groupSkills(skills: RatedSkill[]): SkillGroup[] {
  return SKILL_GROUPS
    .map(name => ({ name, skills: skills.filter(({ slug }) => getSkillMeta(slug).group === name) }))
    .filter(group => group.skills.length > 0)
}
