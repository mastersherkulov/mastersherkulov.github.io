<script setup lang="ts">
import { SITE } from '~/config/site'
</script>

<template>
  <footer>
    <div class="signature">
      {{ SITE.name }}
    </div>
    <div
      class="watermark"
      aria-hidden="true"
    >
      {{ SITE.name }}
    </div>
  </footer>
</template>

<style scoped>
.signature {
  position: fixed;
  bottom: 0;
  left: 0;
  padding: 13px 5px;
  letter-spacing: 0.1em;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

.watermark {
  position: fixed;
  bottom: 0;
  z-index: -1;
  display: none;
  padding: 32px;
  font-size: calc(50vh - 130px);
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--watermark-color);
  filter: blur(45px);
}

html[data-theme='dark'] .watermark {
  display: block;
}

@media (max-width: 1250px) {
  .signature {
    display: none;
  }
}
</style>
