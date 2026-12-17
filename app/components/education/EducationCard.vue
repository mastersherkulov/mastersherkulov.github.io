<script setup lang="ts">
import type { Education } from '#shared/types/profile'

defineProps<{ education: Education }>()
</script>

<template>
  <TimelineItem icon="bxs:graduation">
    <h3 class="education__degree">
      {{ education.degree }}
    </h3>
    <p class="education__period">
      {{ formatPeriod(education.startYear, education.endYear) }}
    </p>
    <p v-if="education.fieldOfStudy">
      {{ education.fieldOfStudy }}
    </p>
    <p>
      <Icon name="bxs:building-house" /> {{ education.institution }}
    </p>
    <p v-if="education.country">
      <Icon name="bxs:map" /> {{ education.country }}
    </p>
  </TimelineItem>
</template>

<style scoped>
p {
  display: flex;
  gap: 5px;
  align-items: center;
  margin: 1px 0 3px;
}

.education__degree {
  margin: 0;
  font-size: xx-large;
}

.education__period {
  margin-bottom: 12px;
  font-size: 14px;
  color: var(--text-color-2);
}

@media (max-width: 650px) {
  .education__degree {
    padding-top: 8px;
    font-size: 21px;
  }

  p {
    font-size: 14px;
  }
}
</style>
