/** `false` during rendering on the server and hydration, `true` afterwards. */
export function useMounted() {
  const isMounted = ref(false)
  onMounted(() => {
    isMounted.value = true
  })
  return readonly(isMounted)
}
