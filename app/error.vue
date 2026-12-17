<script setup lang="ts">
import type { NuxtError } from '#app'
import { HOME_PATH } from '~/config/site'

const { error } = defineProps<{ error: NuxtError }>()

const isNotFound = computed(() => error.statusCode === 404)
const message = computed(() => isNotFound.value
  ? 'This page does not exist or has been moved.'
  : 'Something went wrong. Please try again later.')

useHead({ title: () => isNotFound.value ? 'Page not found' : 'Error' })
</script>

<template>
  <NuxtLayout>
    <section class="error">
      <h1 class="error__code">
        {{ error.statusCode }}
      </h1>
      <p class="error__message">
        {{ message }}
      </p>
      <button
        type="button"
        class="btn"
        data-magnetic
        @click="clearError({ redirect: HOME_PATH })"
      >
        Back to home
      </button>
    </section>
  </NuxtLayout>
</template>

<style scoped>
.error {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: calc(100vh - 95px);
  padding: 18px;
  text-align: center;
}

.error__code {
  margin: 0;
  font-size: clamp(120px, 25vw, 260px);
  line-height: 1;
  color: var(--header-color-1);
}

.error__message {
  margin: 12px 0 32px;
  color: var(--text-color-2);
}
</style>
