const TYPE_DELAY = 63
const ERASE_DELAY = 27
const PHRASE_PAUSE = 3333

/** Types and erases the phrases in a loop, starting from the complete first one. */
export function useTypewriter(phrases: readonly string[]) {
  const text = ref(phrases[0] ?? '')
  let phraseIndex = 0
  let isErasing = true
  let timer: ReturnType<typeof setTimeout> | undefined

  function step() {
    const phrase = phrases[phraseIndex]!
    text.value = phrase.slice(0, text.value.length + (isErasing ? -1 : 1))

    if (isErasing && !text.value) {
      isErasing = false
      phraseIndex = (phraseIndex + 1) % phrases.length
    }
    else if (!isErasing && text.value === phrase) {
      isErasing = true
      timer = setTimeout(step, PHRASE_PAUSE)
      return
    }
    timer = setTimeout(step, isErasing ? ERASE_DELAY : TYPE_DELAY)
  }

  onMounted(() => {
    if (phrases.length > 1 && !prefersReducedMotion()) {
      timer = setTimeout(step, PHRASE_PAUSE)
    }
  })
  onBeforeUnmount(() => clearTimeout(timer))

  return text
}
