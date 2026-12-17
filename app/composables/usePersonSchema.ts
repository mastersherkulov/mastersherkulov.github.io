import type { Profile } from '#shared/types/profile'
import { SITE } from '~/config/site'

/** Site-wide structured data and the default social preview. */
export function usePersonSchema(profile: Profile) {
  const { siteUrl } = useRuntimeConfig().public

  useSeoMeta({
    ogType: 'website',
    ogSiteName: SITE.name,
    ogImage: new URL(profile.photo, siteUrl).href,
    twitterCard: 'summary',
  })
  useStructuredData(buildPerson(profile, siteUrl), buildWebsite(siteUrl))
}
