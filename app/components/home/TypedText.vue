<script setup lang="ts">
const { phrases } = defineProps<{ phrases: string[] }>()

const text = useTypewriter(phrases)
</script>

<template>
  <p class="typed">
    <span class="visually-hidden">{{ phrases.join(' ') }}</span>
    <span aria-hidden="true">{{ text }}<span class="typed__cursor">|</span></span>
  </p>
</template>

<style scoped>
.typed {
  margin: 0;
  font-size: calc(100vh / 40);
  color: var(--text-color-2);
}

.typed__cursor {
  font-size: calc(100vh / 36);
  font-weight: 600;
  animation: blink 0.7s infinite alternate;
}

@keyframes blink {
  to {
    opacity: 0.1;
  }
}
</style>
