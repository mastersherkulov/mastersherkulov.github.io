interface PageSeo {
  title: string
  description: string
  /** Site-relative path of the social preview image. */
  image?: string | null
}

export function usePageSeo({ title, description, image }: PageSeo) {
  const { path } = useRoute()
  const { siteUrl } = useRuntimeConfig().public
  const toAbsolute = (target: string) => new URL(target, siteUrl).href
  const canonicalUrl = toAbsolute(path.endsWith('/') ? path : `${path}/`)

  useHead({ link: [{ rel: 'canonical', href: canonicalUrl }] })
  useSeoMeta({
    title,
    description,
    ogTitle: title,
    ogDescription: description,
    ogUrl: canonicalUrl,
    ...(image && { ogImage: toAbsolute(image) }),
  })
}
