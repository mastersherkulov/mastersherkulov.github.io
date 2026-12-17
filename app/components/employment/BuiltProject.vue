<script setup lang="ts">
import type { Project } from '#shared/types/profile'

defineProps<{ project: Project }>()

const { isHovered, hoverListeners } = usePointerHover()
</script>

<template>
  <NuxtLink
    :to="projectPath(project)"
    class="built"
    v-on="hoverListeners"
  >
    <ProjectPreview
      :project="project"
      :is-active="isHovered"
      loading="eager"
      class="built__preview"
    />
    <span class="built__name">
      {{ project.shortName }} <Icon name="bx:right-arrow-alt" />
    </span>
  </NuxtLink>
</template>

<style scoped>
.built {
  display: block;
  color: var(--text-color-1);
}

.built:hover {
  color: var(--text-color-0);
}

.built__preview {
  border: 1px solid var(--project-frame-color);
  border-radius: 12px;
  transition: border-color 0.3s;
}

.built:hover .built__preview {
  border-color: var(--text-color-0);
}

.built__name {
  display: flex;
  gap: 5px;
  align-items: center;
  margin-top: 9px;
  font-size: 16px;
}
</style>
