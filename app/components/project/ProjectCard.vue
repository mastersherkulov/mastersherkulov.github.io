<script setup lang="ts">
import type { Project } from '#shared/types/profile'

defineProps<{ project: Project }>()
</script>

<template>
  <article class="card">
    <div class="card__preview">
      <img
        v-if="project.cover"
        :src="project.cover"
        :alt="`${project.name} project`"
        class="card__cover"
        loading="lazy"
      >
      <div class="card__overlay">
        <p class="card__description">
          {{ project.description }}
        </p>
        <span class="card__more">
          <Icon name="bx:link-external" /> Read More
        </span>
      </div>
    </div>
    <h2 class="card__title">
      <NuxtLink
        :to="projectPath(project)"
        class="card__link"
      >
        {{ project.name }}
      </NuxtLink>
    </h2>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  margin-bottom: 21px;
  overflow: hidden;
  break-inside: avoid;
  border: 1px solid transparent;
  border-radius: 10px;
  transition: transform 0.3s, border-color 0.3s;
}

.card:hover,
.card:focus-within {
  border-color: var(--project-border-color);
  box-shadow: 0 0 1px 0 var(--project-hover-boxshadow-color);
  transform: scale(0.96);
}

.card__preview {
  position: relative;
  min-height: 120px;
}

.card__cover {
  display: block;
  width: 100%;
  border: 1px solid #eeeeee1f;
  border-radius: 10px;
}

.card__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  align-items: center;
  justify-content: center;
  padding: 12px 5%;
  text-align: center;
  background-color: var(--project-content-color);
  border-radius: 10px;
  opacity: 0;
  transition: opacity 0.3s;
}

.card:hover .card__overlay,
.card:focus-within .card__overlay {
  opacity: 1;
}

.card__description {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  font-size: 15px;
  color: var(--text-color-2);
  -webkit-box-orient: vertical;
}

.card__more {
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 5px 9px;
  font-size: 15px;
  color: var(--project-open-color);
  background-color: var(--project-open-back-color);
  border-radius: 7px;
}

.card__title {
  display: flex;
  gap: 9px;
  padding: 3px 7px 7px 11px;
  margin: 0;
  font-size: 16px;
  font-weight: 400;
}

.card__title::before {
  flex-shrink: 0;
  width: 7px;
  height: 1px;
  margin-top: 12px;
  content: '';
  background-color: currentcolor;
}

.card__link {
  color: var(--text-color-1);
}

/* Stretches the only link over the card, so no ancestor below it may be positioned. */
.card__link::after {
  position: absolute;
  inset: 0;
  content: '';
}

.card:hover .card__link,
.card:hover .card__title {
  color: var(--text-color-0);
}
</style>
