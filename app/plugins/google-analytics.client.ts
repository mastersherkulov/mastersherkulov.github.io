declare global {
  interface Window {
    dataLayer?: unknown[]
  }
}

/**
 * Google Analytics, enabled only when `NUXT_PUBLIC_GA_ID` is set.
 * Route changes are counted by GA4 enhanced measurement (browser history events).
 */
export default defineNuxtPlugin(() => {
  const { gaId } = useRuntimeConfig().public
  if (!gaId) return

  const dataLayer = window.dataLayer ??= []
  // gtag.js only accepts the `arguments` object, not a plain array.
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments)
  }

  gtag('js', new Date())
  gtag('config', gaId)
  useHead({ script: [{ src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`, async: true }] })
})
