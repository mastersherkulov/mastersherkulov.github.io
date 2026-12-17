import type { Category, Project } from '../types/profile'

/** Unique project categories, in order of first appearance. */
export function listCategories(projects: Project[]): Category[] {
  const categories = new Map(projects.map(({ category }) => [category.slug, category]))
  return [...categories.values()]
}
