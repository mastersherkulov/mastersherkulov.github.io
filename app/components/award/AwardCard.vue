<script setup lang="ts">
import type { Award } from '#shared/types/profile'

defineProps<{ award: Award }>()
defineEmits<{ open: [] }>()
</script>

<template>
  <article class="award">
    <button
      type="button"
      class="award__open"
      @click="$emit('open')"
    >
      <img
        v-if="award.photo"
        :src="award.photo"
        alt=""
        class="award__photo"
        loading="lazy"
      >
      {{ award.name }}
    </button>
    <p class="award__details">
      {{ award.organization }}
    </p>
    <p
      v-if="award.issuedDate"
      class="award__details"
    >
      <time :datetime="award.issuedDate">{{ formatMonthYear(award.issuedDate) }}</time>
    </p>
    <a
      v-if="award.url"
      :href="award.url"
      :aria-label="`Verify ${award.name}`"
      class="award__verify"
      target="_blank"
      rel="noopener"
    >
      <Icon name="bx:link-external" /> Verify
    </a>
  </article>
</template>

<style scoped>
.award {
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
  padding: 12px;
  text-align: center;
  border: 0.777px solid transparent;
  border-radius: 12px;
  transition: all 0.3s;
}

.award:hover {
  background-color: var(--award-back-color);
  border-color: var(--award-border-color);
  transform: scale(1.1);
}

.award__open {
  width: 100%;
  padding: 0;
  color: var(--text-color-1);
  letter-spacing: 0.777px;
  word-spacing: 2px;
  background: none;
  border: 0;
}

.award__photo {
  display: block;
  width: 100%;
  height: 200px;
  margin-bottom: 5px;
  object-fit: contain;
}

.award__details {
  margin: 4px 0 0;
  font-size: 12px;
  color: var(--text-color-2);
}

.award__verify {
  display: inline-flex;
  gap: 4px;
  align-items: center;
  margin-top: 6px;
  font-size: 13px;
  color: var(--text-color-0);
}

.award__verify:hover {
  color: var(--text-color-0);
  text-decoration: underline;
}

@media (max-width: 650px) {
  .award__photo {
    height: 270px;
  }
}
</style>
