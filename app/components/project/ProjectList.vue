<script setup lang="ts">
import type { Project } from '#shared/types/profile'
import { FEATURED_PROJECTS } from '~/config/site'

const { projects } = defineProps<{ projects: Project[] }>()

const groups = computed(() => splitFeatured(projects, FEATURED_PROJECTS))
</script>

<template>
  <div>
    <div
      v-if="groups.featured.length"
      class="featured"
    >
      <ProjectShowcase
        v-for="project in groups.featured"
        :key="project.id"
        :project="project"
      />
    </div>
    <template v-if="groups.others.length">
      <h2 class="others-title">
        {{ groups.featured.length ? 'More projects' : 'Projects' }}
      </h2>
      <div class="others">
        <ProjectRow
          v-for="project in groups.others"
          :key="project.id"
          :project="project"
        />
      </div>
    </template>
  </div>
</template>

<style scoped>
.featured {
  display: grid;
  gap: 64px;
  margin: 40px 0 72px;
}

.others-title {
  margin: 0 0 12px;
  font-size: 26px;
}

.others {
  display: grid;
  gap: 8px;
}

@media (min-width: 651px) {
  /* Lines the previews up with the heading; the padding shows on hover only. */
  .others {
    margin: 0 -14px;
  }
}

@media (max-width: 650px) {
  .featured {
    gap: 44px;
    margin: 28px 0 52px;
  }
}
</style>
