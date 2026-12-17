import { listCategories } from '#shared/utils/projects'
import { categoryPath, projectPath } from '#shared/utils/paths'

const STATIC_PATHS = ['', '/portfolio', '/employment', '/education', '/skills', '/contact', '/about']

export default defineEventHandler(async (event) => {
  const { siteUrl } = useRuntimeConfig().public
  const { projects } = await getProfile()

  const urls = [
    ...STATIC_PATHS,
    ...listCategories(projects).map(categoryPath),
    ...projects.map(projectPath),
  ].map(path => `  <url><loc>${new URL(`${path}/`, siteUrl).href}</loc></url>`)

  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
})
