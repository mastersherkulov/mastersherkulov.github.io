import type { Category, Project } from '../types/profile'

/** Absolute address of a page. GitHub Pages serves directories, hence the closing slash. */
export function pageUrl(path: string, siteUrl: string): string {
  return new URL(path.endsWith('/') ? path : `${path}/`, siteUrl).href
}

export function categoryPath(category: Category): string {
  return `/portfolio/${category.slug}`
}

export function projectPath(project: Project): string {
  return `${categoryPath(project.category)}/${project.slug}`
}
