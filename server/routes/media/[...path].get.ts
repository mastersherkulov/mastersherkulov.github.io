const CACHE_CONTROL = 'public, max-age=31536000, immutable'

export default defineEventHandler(async (event) => {
  const path = getRouterParam(event, 'path') ?? ''
  if (!isImagePath(path)) {
    throw createError({ statusCode: 404, statusMessage: 'Image not found' })
  }

  // Only the body and its type are passed on, so upstream headers stay private.
  const image = await fetchMedia(path).catch(() => {
    throw createError({ statusCode: 502, statusMessage: 'Image is unavailable' })
  })
  setResponseHeaders(event, {
    'content-type': image.type,
    'cache-control': CACHE_CONTROL,
  })
  return image.body
})
