<script setup lang="ts">
import type { Award } from '#shared/types/profile'

defineProps<{ awards: Award[] }>()

const selectedAward = shallowRef<Award | null>(null)
</script>

<template>
  <ul class="gallery list-reset">
    <li
      v-for="award in awards"
      :key="award.id"
    >
      <AwardCard
        :award="award"
        @open="selectedAward = award"
      />
    </li>
  </ul>

  <AwardLightbox
    v-if="selectedAward"
    :award="selectedAward"
    @close="selectedAward = null"
  />
</template>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

@media (max-width: 1100px) {
  .gallery {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 900px) {
  .gallery {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 650px) {
  .gallery {
    grid-template-columns: 1fr;
  }
}
</style>
