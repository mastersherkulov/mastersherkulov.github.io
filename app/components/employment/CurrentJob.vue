<script setup lang="ts">
import type { Project } from '#shared/types/profile'

const { job, projects } = defineProps<{
  job: Job
  projects: Project[]
}>()

const { period, duration, builtProjects, otherTasks } = useJob(job, projects)
</script>

<template>
  <article class="current">
    <header class="current__header">
      <div>
        <p class="current__badge">
          <span class="current__pulse" /> Working now
        </p>
        <h2 class="current__title">
          {{ job.title }}
        </h2>
        <p class="current__employer">
          {{ [job.employer, job.country].filter(Boolean).join(', ') }}
        </p>
      </div>
      <p class="current__time">
        <strong class="current__duration">{{ duration }}</strong>
        {{ period }}
      </p>
    </header>

    <ul
      v-if="builtProjects.length"
      class="current__projects list-reset"
    >
      <li
        v-for="project in builtProjects"
        :key="project.id"
      >
        <BuiltProject :project="project" />
      </li>
    </ul>
    <TaskList :tasks="otherTasks" />
    <SkillList :skills="job.skills" />
  </article>
</template>

<style scoped>
.current {
  display: grid;
  gap: 26px;
  padding: 32px;
  background-color: var(--back-color-2);
  border: 1px solid var(--project-frame-color);
  border-radius: 18px;
}

.current__header {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  align-items: flex-end;
  justify-content: space-between;
}

.current__badge {
  display: flex;
  gap: 9px;
  align-items: center;
  margin: 0;
  font-size: 14px;
  color: var(--text-color-0);
}

.current__pulse {
  width: 9px;
  height: 9px;
  background-color: currentcolor;
  border-radius: 50%;
  animation: pulse 2s infinite;
}

.current__title {
  margin: 6px 0 0;
  font-size: 36px;
  line-height: 1.25;
}

.current__employer {
  margin: 4px 0 0;
  font-size: 18px;
  color: var(--text-color-2);
}

.current__time {
  margin: 0;
  font-size: 14px;
  color: var(--text-color-2);
  text-align: right;
}

.current__duration {
  display: block;
  font-size: 24px;
  line-height: 1.4;
  color: var(--text-color-0);
}

.current__projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
}

@keyframes pulse {
  from {
    box-shadow: 0 0 0 0 var(--text-color-0);
  }

  70%,
  to {
    box-shadow: 0 0 0 9px transparent;
  }
}

@media (max-width: 650px) {
  .current {
    gap: 20px;
    padding: 22px 18px;
  }

  .current__title {
    font-size: 29px;
  }

  .current__time {
    text-align: left;
  }
}
</style>
