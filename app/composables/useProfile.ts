/**
 * Profile shared by every page. On the generated site it comes from the page
 * payload, so navigating never triggers another request.
 */
export async function useProfile() {
  const { data, error } = await useFetch('/api/profile.json', {
    key: 'profile',
    getCachedData: (key, nuxtApp) => nuxtApp.payload.data[key] ?? nuxtApp.static.data[key],
  })

  if (error.value || !data.value) {
    throw createError({
      statusCode: 503,
      statusMessage: 'The profile could not be loaded',
      cause: error.value,
      fatal: true,
    })
  }

  return data.value
}
