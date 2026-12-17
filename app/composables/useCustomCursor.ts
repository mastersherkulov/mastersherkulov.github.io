import type { ShallowRef } from 'vue'

type ElementRef = Readonly<ShallowRef<HTMLElement | null>>

const RING_SIZE = 33
const MAGNETIC_SELECTOR = '[data-magnetic]'
const ACTIVE_CLASS = 'has-custom-cursor'

/** Corners of the element itself; square ones are left to the stylesheet. */
function getCornerRadius(element: Element) {
  const { borderRadius } = getComputedStyle(element)
  return borderRadius === '0px' ? '' : borderRadius
}

/**
 * Replaces the system cursor with a dot and a ring that snaps around
 * `[data-magnetic]` elements. Touch devices keep their native behaviour.
 */
export function useCustomCursor(ring: ElementRef, dot: ElementRef) {
  const isHovering = ref(false)

  function placeRing(left: number, top: number, width: number, height: number, borderRadius = '') {
    Object.assign(ring.value!.style, {
      transform: `translate(${left}px, ${top}px)`,
      width: `${width}px`,
      height: `${height}px`,
      borderRadius,
    })
  }

  function followPointer({ clientX, clientY, target }: PointerEvent) {
    const magnet = target instanceof Element ? target.closest(MAGNETIC_SELECTOR) : null
    isHovering.value = magnet !== null
    dot.value!.style.transform = `translate(${clientX}px, ${clientY}px) translate(-50%, -50%)`

    if (magnet) {
      const { left, top, width, height } = magnet.getBoundingClientRect()
      placeRing(left, top, width, height, getCornerRadius(magnet))
    }
    else {
      placeRing(clientX - RING_SIZE / 2, clientY - RING_SIZE / 2, RING_SIZE, RING_SIZE)
    }
    document.documentElement.classList.add(ACTIVE_CLASS)
  }

  onMounted(() => {
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      window.addEventListener('pointermove', followPointer, { passive: true })
    }
  })
  onBeforeUnmount(() => {
    window.removeEventListener('pointermove', followPointer)
    document.documentElement.classList.remove(ACTIVE_CLASS)
  })

  return { isHovering }
}
