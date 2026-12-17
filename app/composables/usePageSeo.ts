import { HOME_PATH } from '~/config/site'

interface PageSeo {
  title: string
  description: string
  /** Site-relative path of the social preview image. */
  image?: string | null
  /** Pages between the home page and this one. */
  parents?: Crumb[]
}

export function usePageSeo({ title, description, image, parents = [] }: PageSeo) {
  const { path } = useRoute()
  const { siteUrl } = useRuntimeConfig().public
  const canonicalUrl = pageUrl(path, siteUrl)
  const summary = truncateText(description)

  useHead({ link: [{ rel: 'canonical', href: canonicalUrl }] })
  useSeoMeta({
    title,
    description: summary,
    ogTitle: title,
    ogDescription: summary,
    ogUrl: canonicalUrl,
    ...(image && { ogImage: new URL(image, siteUrl).href, twitterCard: 'summary_large_image' }),
  })

  if (path !== HOME_PATH) {
    const crumbs = [{ name: 'Home', path: HOME_PATH }, ...parents, { name: title, path }]
    useStructuredData(buildBreadcrumbs(crumbs, siteUrl))
  }
}
