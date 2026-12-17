<script setup lang="ts">
import type { Project } from '#shared/types/profile'

const { job, projects } = defineProps<{
  job: Job
  projects: Project[]
}>()

const { period, duration, builtProjects, otherTasks } = useJob(job, projects)
const tasks = [...builtProjects.map(({ shortName }) => shortName), ...otherTasks]
</script>

<template>
  <article class="past">
    <div class="past__card">
      <h3 class="past__title">
        {{ job.title }}
      </h3>
      <p class="past__employer">
        <Icon name="bxs:briefcase" /> {{ job.employer }}
      </p>
      <TaskList
        :tasks="tasks"
        class="past__details"
      />
      <SkillList
        v-if="job.skills.length"
        :skills="job.skills"
        class="past__details"
      />
    </div>
    <div class="past__time">
      <p
        class="past__year"
        aria-hidden="true"
      >
        {{ job.startDate.slice(0, 4) }}
      </p>
      <p class="past__period">
        {{ period }}
      </p>
      <p class="past__period">
        {{ duration }}
      </p>
    </div>
  </article>
</template>

<style scoped>
.past {
  --marker-size: 17px;
  --path-position: 50%;

  position: relative;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 88px;
  align-items: center;
  padding: 10px 0;
}

.past:nth-child(even) .past__card {
  order: 1;
}

/* The path between the jobs, with a marker at each one. */
.past::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: calc(var(--path-position) - 1px);
  width: 2px;
  content: '';
  background-color: var(--project-frame-color);
}

.past:first-child::before {
  top: 50%;
}

.past:last-child::before {
  bottom: 50%;
}

.past::after {
  position: absolute;
  top: calc(50% - var(--marker-size) / 2);
  left: calc(var(--path-position) - var(--marker-size) / 2);
  width: var(--marker-size);
  height: var(--marker-size);
  content: '';
  background-color: var(--back-color-1);
  border: 4px solid var(--text-color-0);
  border-radius: 50%;
  transition: background-color 0.3s;
}

.past:hover::after {
  background-color: var(--text-color-0);
}

.past__card {
  padding: 22px 24px;
  background-color: var(--back-color-2);
  border: 1px solid transparent;
  border-radius: 16px;
  transition: border-color 0.3s;
}

.past:hover .past__card {
  border-color: var(--text-color-0);
}

.past__title {
  margin: 0;
  font-size: 20px;
  line-height: 1.4;
}

.past__employer {
  display: flex;
  gap: 7px;
  align-items: baseline;
  margin: 3px 0 0;
  font-size: 15px;
  color: var(--text-color-2);
}

.past__employer .iconify {
  position: relative;
  top: 2px;
}

.past__details {
  margin-top: 16px;
}

.past:nth-child(even) .past__time {
  text-align: right;
}

.past__year {
  margin: 0;
  font-size: 34px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--text-color-0);
}

.past__period {
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-color-2);
}

@media (max-width: 800px) {
  .past {
    --path-position: 8px;

    grid-template-columns: 1fr;
    gap: 10px;
    padding: 0 0 26px 34px;
  }

  .past .past__card,
  .past:nth-child(even) .past__card {
    order: 1;
  }

  .past:nth-child(even) .past__time {
    text-align: left;
  }

  .past::after {
    top: 6px;
  }

  .past:first-child::before {
    top: 14px;
  }

  .past:last-child::before {
    bottom: calc(100% - 14px);
  }

  .past__year {
    font-size: 22px;
  }

  .past__card {
    padding: 18px;
  }
}
</style>
