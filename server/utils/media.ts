import { MEDIA_PREFIX } from '#shared/utils/media'

const IMAGE_PATH = /^[\w-]+(?:\/[\w-]+)*\.(?:webp|png|jpe?g|avif|gif)$/i

/** Turns an upstream media URL into a path served by this site's own `/media` proxy. */
export function toMediaPath(url: string): string {
  const { pathname } = new URL(url)
  return pathname.startsWith(MEDIA_PREFIX) ? pathname : url
}

/** Guards the proxy against path traversal and non-image files. */
export function isImagePath(path: string): boolean {
  return IMAGE_PATH.test(path)
}
