/** Tells whether the page is scrolled away from its top. */
export function useScrolled() {
  const isScrolled = ref(false)
  const update = () => {
    isScrolled.value = window.scrollY > 0
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', update, { passive: true })
  })
  onBeforeUnmount(() => window.removeEventListener('scroll', update))

  return isScrolled
}
