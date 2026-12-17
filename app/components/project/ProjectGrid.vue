<script setup lang="ts">
import type { Project } from '#shared/types/profile'

defineProps<{ projects: Project[] }>()
</script>

<template>
  <div class="grid">
    <ProjectCard
      v-for="project in projects"
      :key="project.id"
      :project="project"
    />
  </div>
</template>

<style scoped>
.grid {
  column-gap: 18px;
  column-count: 4;
}

@media (max-width: 900px) {
  .grid {
    column-count: 3;
  }
}

@media (max-width: 650px) {
  .grid {
    column-count: 2;
  }
}

@media (max-width: 450px) {
  .grid {
    column-count: 1;
  }
}
</style>
