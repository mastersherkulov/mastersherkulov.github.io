<script setup lang="ts">
import type { Project } from '#shared/types/profile'

const MOBILE_CATEGORY = 'mobile-developer'

const { project, isActive } = defineProps<{
  project: Project
  /** Plays through all the photos of the project. */
  isActive: boolean
  loading: 'eager' | 'lazy'
}>()

const strip = useTemplateRef('strip')
/** Phone screenshots are tall, so they are shown on a phone-sized screen. */
const isPhone = computed(() => project.category.slug === MOBILE_CATEGORY)
const morePhotos = computed(() => project.photos.filter(photo => photo !== project.cover))

/** The rest of the photos are downloaded only for a visitor who shows interest in the project. */
const wasActivated = ref(false)
watch(() => isActive, () => {
  wasActivated.value = true
})

usePhotoTour(strip, () => isActive)
</script>

<template>
  <div
    class="preview"
    :class="{ 'preview--phone': isPhone }"
  >
    <div class="preview__screen">
      <div
        ref="strip"
        class="preview__strip"
      >
        <img
          v-if="project.cover"
          :src="project.cover"
          :alt="`${project.name} project`"
          :loading="loading"
          class="preview__photo"
        >
        <template v-if="wasActivated">
          <img
            v-for="photo in morePhotos"
            :key="photo"
            :src="photo"
            alt=""
            class="preview__photo"
          >
        </template>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preview {
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background-color: var(--back-color-2);
}

.preview__screen {
  height: 100%;
  overflow: hidden;
  container-type: size;
}

.preview--phone {
  padding-top: 6%;
  background-color: var(--chat-reply-back-color);
}

.preview--phone .preview__screen {
  width: 44%;
  margin: 0 auto;
  border: solid #111;
  border-width: 6px 6px 0;
  border-radius: 22px 22px 0 0;
}

/* Makes the offsets of the photos relative to the strip. */
.preview__strip {
  position: relative;
}

/* Photos differ in shape: tall ones keep their height, wide ones are cropped to fill the frame. */
.preview__photo {
  display: block;
  width: 100%;
  min-height: 100cqh;
  object-fit: cover;
  object-position: top;
}
</style>
