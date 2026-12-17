/** Hover state for a mouse or pen. A touch is not a hover: it opens the link right away. */
export function usePointerHover() {
  const isHovered = ref(false)
  const hoverListeners = {
    pointerenter: ({ pointerType }: PointerEvent) => {
      isHovered.value = pointerType !== 'touch'
    },
    pointerleave: () => {
      isHovered.value = false
    },
  }
  return { isHovered: readonly(isHovered), hoverListeners }
}
