import type { ShallowRef } from 'vue'

const RETURN_MS = 600

/**
 * Scrolls the strip through all its photos and back while `isActive`, then returns it to the top.
 * The strip's parent is the frame the photos are seen through.
 */
export function usePhotoTour(strip: Readonly<ShallowRef<HTMLElement | null>>, isActive: () => boolean) {
  let animation: Animation | undefined
  let lastStart = 0

  async function start(element: HTMLElement) {
    const currentStart = ++lastStart
    // The heights are known only after the photos have loaded; a broken one must not stop the rest.
    const photos = [...element.querySelectorAll('img')]
    await Promise.allSettled([...photos.map(photo => photo.decode()), animation?.finished])
    // While waiting, the pointer may have left, or left and come back.
    if (!isActive() || currentStart !== lastStart || !element.isConnected || prefersReducedMotion()) return

    const frameHeight = element.parentElement!.clientHeight
    const { duration, keyframes } = createPhotoTour(
      [...photos.map(({ offsetTop }) => offsetTop), element.offsetHeight - frameHeight],
      frameHeight,
    )
    if (duration) {
      animation = element.animate(keyframes, { duration, direction: 'alternate', iterations: Infinity })
    }
  }

  function stop(element: HTMLElement) {
    if (animation?.playState !== 'running') return
    const { transform } = getComputedStyle(element)
    animation.cancel()
    animation = element.animate([{ transform }, { transform: 'none' }], { duration: RETURN_MS, easing: 'ease-in-out' })
  }

  // Runs after the render, when photos added on activation are in the document.
  watch(isActive, (active) => {
    if (!strip.value) return
    if (active) start(strip.value)
    else stop(strip.value)
  }, { flush: 'post' })

  onBeforeUnmount(() => animation?.cancel())
}
