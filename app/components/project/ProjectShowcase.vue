<script setup lang="ts">
import type { Project } from '#shared/types/profile'

const { project } = defineProps<{ project: Project }>()

const { isHovered, hoverListeners } = usePointerHover()
/** "Freelance Platform" of "Portfly — Freelance Platform". */
const tagline = computed(() => project.name.slice(project.shortName.length).replace(/^\s*—\s*/, ''))
</script>

<template>
  <article class="showcase">
    <NuxtLink
      :to="projectPath(project)"
      class="showcase__preview"
      tabindex="-1"
      aria-hidden="true"
      v-on="hoverListeners"
    >
      <ProjectPreview
        :project="project"
        :is-active="isHovered"
        loading="eager"
      />
    </NuxtLink>
    <div class="showcase__body">
      <p class="showcase__meta">
        {{ project.category.name }} ·
        <time :datetime="project.startDate">{{ formatMonthYear(project.startDate) }}</time>
      </p>
      <h2 class="showcase__title">
        <NuxtLink
          :to="projectPath(project)"
          class="showcase__link"
        >
          {{ project.shortName }}
        </NuxtLink>
      </h2>
      <p
        v-if="tagline"
        class="showcase__tagline"
      >
        {{ tagline }}
      </p>
      <p
        v-if="project.description"
        class="showcase__description"
      >
        {{ project.description }}
      </p>
      <SkillList :skills="project.skills" />
      <div class="showcase__actions">
        <NuxtLink
          :to="projectPath(project)"
          class="showcase__action showcase__action--main"
          data-magnetic
        >
          View project <Icon name="bx:right-arrow-alt" />
        </NuxtLink>
        <a
          v-if="project.url"
          :href="project.url"
          class="showcase__action"
          target="_blank"
          rel="noopener"
          data-magnetic
        >
          Open live <Icon name="bx:link-external" />
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.showcase {
  display: grid;
  grid-template-columns: 7fr 5fr;
  gap: 40px;
  align-items: center;
}

.showcase:nth-child(even) {
  grid-template-columns: 5fr 7fr;
}

.showcase:nth-child(even) .showcase__preview {
  order: 1;
}

.showcase__preview {
  display: block;
  overflow: hidden;
  border: 1px solid var(--project-frame-color);
  border-radius: 14px;
}

.showcase__preview:hover {
  border-color: var(--text-color-0);
}

.showcase__meta {
  margin: 0;
  font-size: 13px;
  color: var(--text-color-2);
}

.showcase__title {
  margin: 4px 0 0;
  font-size: 34px;
  line-height: 1.25;
}

.showcase__link {
  color: var(--text-color-1);
}

.showcase__link:hover {
  color: var(--text-color-0);
}

.showcase__tagline {
  margin: 4px 0 0;
  font-size: 17px;
  color: var(--text-color-0);
}

.showcase__description {
  display: -webkit-box;
  margin: 14px 0 18px;
  overflow: hidden;
  -webkit-line-clamp: 4;
  line-clamp: 4;
  font-size: 15px;
  line-height: 1.65;
  color: var(--text-color-2);
  -webkit-box-orient: vertical;
}

.showcase__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

.showcase__action {
  display: flex;
  gap: 6px;
  align-items: center;
  padding: 9px 18px;
  font-size: 15px;
  color: var(--text-color-0);
  border: 1px solid currentcolor;
  border-radius: 20px;
}

.showcase__action:hover {
  background-color: var(--chat-reply-back-color);
}

.showcase__action--main,
.showcase__action--main:hover {
  color: var(--contact-button-color);
  background-color: var(--contact-button-back-color);
  border-color: var(--contact-button-back-color);
}

@media (max-width: 900px) {
  .showcase,
  .showcase:nth-child(even) {
    grid-template-columns: 1fr;
    gap: 18px;
  }

  .showcase:nth-child(even) .showcase__preview {
    order: 0;
  }
}

@media (max-width: 650px) {
  .showcase__title {
    font-size: 28px;
  }
}
</style>
