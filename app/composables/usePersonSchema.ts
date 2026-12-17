import type { Profile } from '#shared/types/profile'
import { SITE, SOCIAL_LINKS } from '~/config/site'

/** Site-wide structured data and the default social preview. */
export function usePersonSchema(profile: Profile) {
  const { siteUrl } = useRuntimeConfig().public
  const photoUrl = new URL(profile.photo, siteUrl).href
  const currentEmployer = profile.employers
    .find(({ positions }) => positions.some(({ isCurrent }) => isCurrent))

  const person = {
    '@type': 'Person',
    'name': profile.fullName,
    'alternateName': SITE.name,
    'description': profile.bio,
    'jobTitle': profile.professions,
    'url': siteUrl,
    'image': photoUrl,
    'email': SITE.email,
    'sameAs': SOCIAL_LINKS.map(({ url }) => url),
    ...(currentEmployer && {
      worksFor: { '@type': 'Organization', 'name': currentEmployer.name },
    }),
  }
  const website = { '@type': 'WebSite', 'name': SITE.name, 'url': siteUrl }

  useSeoMeta({
    ogType: 'website',
    ogSiteName: SITE.name,
    ogImage: photoUrl,
    twitterCard: 'summary_large_image',
  })
  useHead({
    script: [{
      type: 'application/ld+json',
      innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': [person, website] }),
    }],
  })
}
