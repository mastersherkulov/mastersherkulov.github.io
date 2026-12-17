<script setup lang="ts">
import type { Education } from '#shared/types/profile'

defineProps<{ educations: Education[] }>()
</script>

<template>
  <ol class="path list-reset">
    <li
      v-for="{ id, degree, fieldOfStudy, institution, country, startYear, endYear } in educations"
      :key="id"
      class="step"
    >
      <p class="step__period">
        {{ formatPeriod(startYear, endYear) }}
      </p>
      <div class="step__card">
        <Icon
          name="bxs:graduation"
          class="step__icon"
        />
        <h2 class="step__degree">
          {{ degree }}
        </h2>
        <p
          v-if="fieldOfStudy"
          class="step__field"
        >
          {{ fieldOfStudy }}
        </p>
        <p class="step__place">
          {{ [institution, country].filter(Boolean).join(', ') }}
        </p>
      </div>
    </li>
  </ol>
</template>

<style scoped>
.path {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, 1fr));
  grid-auto-flow: column;
}

.step {
  --marker-size: 17px;

  position: relative;
  display: flex;
  flex-direction: column;
  padding-right: 20px;
}

.step:last-child {
  padding-right: 0;
}

.step__period {
  margin: 0 0 44px;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--text-color-0);
}

/* The path between the steps, with a marker at each one. */
.step::before {
  position: absolute;
  top: 54px;
  right: 0;
  left: 0;
  height: 2px;
  content: '';
  background-color: var(--project-frame-color);
}

.step::after {
  position: absolute;
  top: calc(55px - var(--marker-size) / 2);
  left: 0;
  width: var(--marker-size);
  height: var(--marker-size);
  content: '';
  background-color: var(--back-color-1);
  border: 4px solid var(--text-color-0);
  border-radius: 50%;
}

.step:first-child::after {
  background-color: var(--text-color-0);
}

.step__card {
  flex: 1;
  padding: 22px 24px;
  background-color: var(--back-color-2);
  border: 1px solid transparent;
  border-radius: 16px;
}

.step:first-child .step__card {
  background-color: var(--chat-reply-back-color);
  border-color: var(--project-frame-color);
}

.step__icon {
  font-size: 32px;
  color: var(--text-color-0);
}

.step__degree {
  margin: 8px 0 0;
  font-size: 21px;
  line-height: 1.35;
}

.step__field {
  margin: 4px 0 0;
}

.step__place {
  margin: 8px 0 0;
  font-size: 15px;
  color: var(--text-color-2);
}

@media (max-width: 800px) {
  .path {
    grid-template-columns: 1fr;
    grid-auto-flow: row;
  }

  .step {
    padding: 0 0 26px 34px;
  }

  .step:last-child {
    padding: 0 0 0 34px;
  }

  .step__period {
    margin: 0 0 8px;
    font-size: 20px;
  }

  .step::before {
    top: 14px;
    right: auto;
    bottom: -14px;
    left: 7px;
    width: 2px;
    height: auto;
  }

  .step:last-child::before {
    display: none;
  }

  .step::after {
    top: 6px;
  }
}
</style>
