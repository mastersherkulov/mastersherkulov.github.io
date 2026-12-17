<script setup lang="ts">
import type { Employer, Position } from '#shared/types/profile'

defineProps<{ employer: Employer }>()

function periodOf({ startDate, endDate }: Position) {
  return formatPeriod(formatMonthYear(startDate), endDate && formatMonthYear(endDate))
}
</script>

<template>
  <TimelineItem icon="bxs:briefcase">
    <h2 class="employer__name">
      {{ employer.name }}
    </h2>
    <p
      v-if="employer.country"
      class="employer__country"
    >
      <Icon name="bx:map" /> {{ employer.country }}
    </p>

    <section
      v-for="position in employer.positions"
      :key="position.id"
      class="position"
    >
      <Icon
        :name="position.isCurrent ? 'bxs:hand-right' : 'bx:up-arrow-alt'"
        class="position__icon"
      />
      <h3 class="position__title">
        {{ position.title }}
      </h3>
      <p class="position__period">
        {{ periodOf(position) }}
      </p>
      <ul class="position__tasks list-reset">
        <li
          v-for="task in position.tasks"
          :key="task"
          class="position__task"
        >
          {{ task }}
        </li>
      </ul>
    </section>
  </TimelineItem>
</template>

<style scoped>
.employer__name {
  padding-top: 6px;
  margin: 0;
  font-size: 27px;
  line-height: 38px;
}

.employer__country {
  display: flex;
  gap: 2px;
  align-items: center;
  margin: 0 0 9px;
  font-size: 13px;
  color: var(--text-color-2);
}

.position {
  position: relative;
  padding: 0 24px;
  margin-bottom: 32px;
}

.position__icon {
  position: absolute;
  top: 5px;
  left: 2px;
  font-size: 19px;
}

.position__title {
  margin: 0 3px;
  font-size: large;
}

.position__period {
  padding: 1px 5px 7px;
  margin: 0;
  font-size: 13px;
  color: var(--text-color-2);
}

.position__tasks {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 4px;
}

.position__task {
  padding: 3px 7px;
  font-size: 15px;
  font-weight: 600;
  border: 1px solid var(--employment-position-color);
  border-radius: 3px;
}

@media (max-width: 650px) {
  .employer__name {
    font-size: 24px;
    line-height: 32px;
  }

  .position {
    padding-right: 0;
  }

  .position__task {
    font-size: 13px;
  }
}
</style>
