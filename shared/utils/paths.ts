import type { Category, Project } from '../types/profile'

export function categoryPath(category: Category): string {
  return `/portfolio/${category.slug}`
}

export function projectPath(project: Project): string {
  return `${categoryPath(project.category)}/${project.slug}`
}
