<script setup lang="ts">
import type { Award } from '#shared/types/profile'

const { awards } = defineProps<{ awards: Award[] }>()

const groups = computed(() => groupAwards(awards))
const selected = shallowRef(groups.value[0]?.awards[0])
const isEnlarged = ref(false)
const viewer = useTemplateRef('viewer')

const currentAwards = computed(() =>
  groups.value.find(({ kind }) => kind === selected.value?.kind)?.awards ?? [])
const selectedIndex = computed(() => currentAwards.value.findIndex(({ id }) => id === selected.value?.id))

/** Moves through the open group, continuing from the other end. */
function step(offset: number) {
  const { length } = currentAwards.value
  selected.value = currentAwards.value[(selectedIndex.value + offset + length) % length]
}

/** Enlarges the chosen award when the stage is scrolled away, as it is down the list on a phone. */
function select(award: Award) {
  selected.value = award
  const stage = viewer.value?.firstElementChild
  isEnlarged.value = !!stage && stage.getBoundingClientRect().bottom < window.innerHeight / 2
}
</script>

<template>
  <section
    v-if="selected"
    class="gallery"
    aria-label="Certificates and awards"
  >
    <div class="gallery__tabs">
      <button
        v-for="{ kind, title, awards: groupedAwards } in groups"
        :key="kind"
        type="button"
        class="tab"
        :class="{ 'tab--active': kind === selected.kind }"
        :aria-pressed="kind === selected.kind"
        data-magnetic
        @click="selected = groupedAwards[0]"
      >
        {{ title }} <small>{{ groupedAwards.length }}</small>
      </button>
    </div>

    <div
      ref="viewer"
      class="gallery__viewer"
      @keydown.left.prevent="step(-1)"
      @keydown.right.prevent="step(1)"
    >
      <AwardStage
        :award="selected"
        :position="selectedIndex + 1"
        :total="currentAwards.length"
        class="gallery__stage"
        @open="isEnlarged = true"
        @step="step"
      />
      <AwardList
        v-for="{ kind, awards: groupedAwards } in groups"
        v-show="kind === selected.kind"
        :key="kind"
        :awards="groupedAwards"
        :selected="selected"
        @select="select"
      />
    </div>

    <AwardLightbox
      v-if="isEnlarged"
      :award="selected"
      @close="isEnlarged = false"
    />
  </section>
</template>

<style scoped>
.gallery {
  margin-top: 64px;
}

.gallery__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.tab {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 9px 20px;
  font-size: 17px;
  color: var(--text-color-0);
  background: none;
  border: 1px solid currentcolor;
  border-radius: 24px;
}

.tab:hover {
  background-color: var(--chat-reply-back-color);
}

.tab--active,
.tab--active:hover {
  color: var(--contact-button-color);
  background-color: var(--contact-button-back-color);
  border-color: var(--contact-button-back-color);
}

.gallery__viewer {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 20px;
  align-items: start;
}

/* Stays in view while the list is scrolled. */
.gallery__stage {
  position: sticky;
  top: 82px;
}

@media (max-width: 900px) {
  .gallery {
    margin-top: 48px;
  }

  .gallery__viewer {
    grid-template-columns: 1fr;
  }

  .gallery__stage {
    position: static;
  }
}
</style>
