import type { Profile } from '#shared/types/profile'
import type { PortflyProfile } from '../types/portfly'

const ONE_HOUR = 60 * 60
const REQUEST_OPTIONS = { retry: 3, retryDelay: 1000, timeout: 15_000 }

function fetchProfile(): Promise<PortflyProfile> {
  const { apiUrl, username } = useRuntimeConfig().portfly
  return $fetch<PortflyProfile>(`/profiles/${username}/`, {
    ...REQUEST_OPTIONS,
    baseURL: apiUrl,
    headers: { 'accept-language': 'en' },
  })
}

const fetchCachedProfile = defineCachedFunction(fetchProfile, {
  name: 'portfly-profile',
  getKey: () => 'default',
  maxAge: ONE_HOUR,
  // A static build must always start from fresh data.
  shouldBypassCache: () => Boolean(import.meta.prerender),
})

export async function getProfile(): Promise<Profile> {
  return mapProfile(await fetchCachedProfile())
}

export interface MediaFile {
  type: string
  body: Uint8Array
}

export async function fetchMedia(path: string): Promise<MediaFile> {
  const { mediaUrl } = useRuntimeConfig().portfly
  const file = await $fetch<Blob>(`/media/${path}`, {
    ...REQUEST_OPTIONS,
    baseURL: mediaUrl,
    responseType: 'blob',
  })
  return { type: file.type, body: new Uint8Array(await file.arrayBuffer()) }
}
