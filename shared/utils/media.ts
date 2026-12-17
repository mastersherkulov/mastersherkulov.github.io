import type { Profile } from '../types/profile'

/** Public path of the image proxy, see `server/routes/media`. */
export const MEDIA_PREFIX = '/media/'

/** Every proxied image a profile refers to, without duplicates. */
export function listMediaPaths(profile: Profile): string[] {
  const images = [
    profile.photo,
    ...profile.projects.flatMap(({ cover, photos }) => [cover, ...photos]),
    ...profile.awards.map(({ photo }) => photo),
  ].filter(image => image !== null)

  return [...new Set(images)].filter(image => image.startsWith(MEDIA_PREFIX))
}
