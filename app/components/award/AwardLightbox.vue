<script setup lang="ts">
import type { Award } from '#shared/types/profile'

defineProps<{ award: Award }>()
const emit = defineEmits<{ close: [] }>()

const closeButton = useTemplateRef<HTMLButtonElement>('closeButton')
let previouslyFocused: Element | null = null

onMounted(() => {
  previouslyFocused = document.activeElement
  closeButton.value?.focus()
})
onBeforeUnmount(() => {
  if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
})
</script>

<template>
  <Teleport to="body">
    <div
      class="lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="award.name"
      @click="emit('close')"
      @keydown.esc="emit('close')"
      @keydown.tab.prevent
    >
      <img
        v-if="award.photo"
        :src="award.photo"
        :alt="award.name"
        class="lightbox__photo"
      >
      <p class="lightbox__title">
        {{ award.name }}
      </p>
      <button
        ref="closeButton"
        type="button"
        class="lightbox__close"
        aria-label="Close"
      >
        <Icon name="bx:x" />
      </button>
    </div>
  </Teleport>
</template>

<style scoped>
.lightbox {
  position: fixed;
  inset: 0;
  z-index: 99;
  padding: 32px 18px;
  background-color: var(--nav-menu-back-color);
  backdrop-filter: blur(13px);
}

.lightbox__photo {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.lightbox__title {
  position: fixed;
  bottom: 45px;
  left: 50%;
  width: max-content;
  max-width: calc(100vw - 36px);
  padding: 12px;
  margin: 0;
  text-align: center;
  background-color: var(--caption-back-color);
  border-radius: 7px;
  box-shadow: 0 1px 13px 0 var(--caption-shadow-color);
  transform: translateX(-50%);
}

.lightbox__close {
  position: fixed;
  top: 18px;
  right: 18px;
  padding: 6px;
  font-size: 36px;
  line-height: 0;
  color: var(--text-color-1);
  background-color: var(--caption-back-color);
  border: 0;
  border-radius: 50%;
}
</style>
