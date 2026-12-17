import type { Project } from '#shared/types/profile'
import { listCategories } from '#shared/utils/projects'
import { categoryPath, pageUrl, projectPath } from '#shared/utils/paths'

/** Pages whose content has no modification date. */
const UNDATED_PATHS = ['/employment', '/education', '/skills', '/contact', '/about']

function getLatestUpdate(projects: Project[]): string | undefined {
  return projects.map(({ updatedAt }) => updatedAt).toSorted().at(-1)
}

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig().public
  const { projects } = await getProfile()

  const pages: { path: string, updatedAt?: string }[] = [
    ...['/', '/portfolio'].map(path => ({ path, updatedAt: getLatestUpdate(projects) })),
    ...UNDATED_PATHS.map(path => ({ path })),
    ...listCategories(projects).map(category => ({
      path: categoryPath(category),
      updatedAt: getLatestUpdate(projects.filter(project => project.category.slug === category.slug)),
    })),
    ...projects.map(project => ({ path: projectPath(project), updatedAt: project.updatedAt })),
  ]
  const urls = pages.map(({ path, updatedAt }) => {
    const lastModified = updatedAt ? `<lastmod>${updatedAt}</lastmod>` : ''
    return `  <url><loc>${pageUrl(path, siteUrl)}</loc>${lastModified}</url>`
  })

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
})
