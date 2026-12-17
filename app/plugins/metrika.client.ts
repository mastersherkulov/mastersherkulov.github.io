type MetrikaQueue = ((...args: unknown[]) => void) & { a?: unknown[][], l?: number }

declare global {
  interface Window {
    ym?: MetrikaQueue
  }
}

/** Yandex.Metrika, enabled only when `NUXT_PUBLIC_METRIKA_ID` is set. */
export default defineNuxtPlugin((nuxtApp) => {
  const counterId = Number(useRuntimeConfig().public.metrikaId)
  if (!counterId) return

  const queue: MetrikaQueue = (...args) => {
    (queue.a ??= []).push(args)
  }
  queue.l = Date.now()
  window.ym ??= queue

  useHead({ script: [{ src: 'https://mc.yandex.ru/metrika/tag.js', async: true }] })
  window.ym(counterId, 'init', {
    defer: true,
    clickmap: true,
    trackLinks: true,
    accurateTrackBounce: true,
    webvisor: true,
  })

  let lastUrl = ''
  nuxtApp.hook('page:finish', () => {
    if (window.location.href === lastUrl) return
    window.ym?.(counterId, 'hit', window.location.href, { referer: lastUrl || document.referrer })
    lastUrl = window.location.href
  })
})
