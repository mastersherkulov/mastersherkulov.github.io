import type { Project } from '#shared/types/profile'
import { TASK_PROJECTS } from '~/config/site'

/** Separates the projects of the CV: the ones named in `slugOrder` come first, in that order. */
export function splitFeatured(projects: Project[], slugOrder: string[]) {
  const rank = ({ slug }: Project) => slugOrder.includes(slug) ? slugOrder.indexOf(slug) : slugOrder.length

  return {
    featured: projects.filter(({ inCv }) => inCv).toSorted((a, b) => rank(a) - rank(b)),
    others: projects.filter(({ inCv }) => !inCv),
  }
}

export function findTaskProject(task: string, projects: Project[]): Project | undefined {
  return projects.find(({ slug }) => slug === TASK_PROJECTS[task])
}
