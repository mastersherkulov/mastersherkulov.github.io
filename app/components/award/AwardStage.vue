<script setup lang="ts">
import type { Award } from '#shared/types/profile'

defineProps<{
  award: Award
  position: number
  total: number
}>()
defineEmits<{
  open: []
  /** Distance to the award to show instead. */
  step: [offset: number]
}>()
</script>

<template>
  <div class="stage">
    <button
      type="button"
      class="stage__frame"
      :aria-label="`Enlarge ${award.name}`"
      @click="$emit('open')"
    >
      <Transition
        name="fade"
        mode="out-in"
      >
        <img
          v-if="award.photo"
          :key="award.id"
          :src="award.photo"
          :alt="award.name"
          class="stage__photo"
        >
      </Transition>
    </button>

    <div class="stage__caption">
      <div
        class="stage__text"
        aria-live="polite"
      >
        <h3 class="stage__name">
          {{ award.name }}
        </h3>
        <p class="stage__details">
          {{ award.organization }}
        </p>
        <p class="stage__details">
          <span v-if="award.credentialId">№ {{ award.credentialId }}</span>
          <time
            v-if="award.issuedDate"
            :datetime="award.issuedDate"
          >{{ formatMonthYear(award.issuedDate) }}</time>
          <a
            v-if="award.url"
            :href="award.url"
            class="stage__verify"
            target="_blank"
            rel="noopener"
          >
            <Icon name="bx:check-shield" /> Verify
          </a>
        </p>
      </div>
      <div
        v-if="total > 1"
        class="stage__controls"
      >
        <button
          type="button"
          class="stage__step"
          aria-label="Previous"
          data-magnetic
          @click="$emit('step', -1)"
        >
          <Icon name="bx:chevron-left" />
        </button>
        <span class="stage__position">{{ position }} / {{ total }}</span>
        <button
          type="button"
          class="stage__step"
          aria-label="Next"
          data-magnetic
          @click="$emit('step', 1)"
        >
          <Icon name="bx:chevron-right" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stage {
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background-color: var(--back-color-2);
  border: 1px solid var(--project-frame-color);
  border-radius: 18px;
}

.stage__frame {
  display: flex;
  align-items: center;
  justify-content: center;
  height: clamp(300px, 58vh, 520px);
  padding: 26px;
  background: radial-gradient(circle, var(--chat-reply-back-color), transparent 70%);
  border: 0;
}

.stage__frame:focus-visible {
  outline-offset: -4px;
}

.stage__photo {
  max-width: 100%;
  max-height: 100%;
  border-radius: 6px;
  box-shadow: 0 12px 40px #0000004d;
  transition: transform 0.3s, opacity 0.2s;
}

.stage__frame:hover .stage__photo {
  transform: scale(1.02);
}

.stage__caption {
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: space-between;
  min-height: 134px;
  padding: 16px 22px;
  border-top: 1px solid var(--project-frame-color);
}

.stage__text {
  min-width: 0;
}

.stage__name {
  margin: 0 0 3px;
  font-size: 18px;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

.stage__details {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 18px;
  margin: 0;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-color-2);
}

.stage__verify {
  display: flex;
  gap: 5px;
  align-items: center;
  color: var(--text-color-0);
}

.stage__verify:hover {
  color: var(--text-color-0);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.stage__controls {
  display: flex;
  flex-shrink: 0;
  gap: 10px;
  align-items: center;
}

.stage__step {
  display: flex;
  padding: 7px;
  font-size: 24px;
  color: var(--text-color-0);
  background: none;
  border: 1px solid currentcolor;
  border-radius: 50%;
}

.stage__step:hover {
  background-color: var(--chat-reply-back-color);
}

.stage__position {
  min-width: 52px;
  font-size: 14px;
  color: var(--text-color-2);
  text-align: center;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 650px) {
  .stage__frame {
    height: 320px;
    padding: 18px;
  }

  .stage__caption {
    flex-direction: column;
    gap: 14px;
    align-items: stretch;
    min-height: 190px;
    padding: 16px;
  }

  .stage__controls {
    justify-content: space-between;
    margin-top: auto;
  }
}
</style>
