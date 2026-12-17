<script setup lang="ts">
import type { Project } from '#shared/types/profile'

defineProps<{ project: Project }>()

const { isHovered, hoverListeners } = usePointerHover()
</script>

<template>
  <article
    class="row"
    v-on="hoverListeners"
  >
    <ProjectPreview
      :project="project"
      :is-active="isHovered"
      loading="lazy"
      class="row__preview"
    />
    <div class="row__body">
      <h3 class="row__title">
        <NuxtLink
          :to="projectPath(project)"
          class="row__link"
        >
          {{ project.shortName }}
        </NuxtLink>
      </h3>
      <p
        v-if="project.description"
        class="row__description"
      >
        {{ project.description }}
      </p>
      <SkillList
        :skills="project.skills"
        compact
        class="row__skills"
      />
    </div>
    <time
      :datetime="project.startDate"
      class="row__date"
    >{{ formatMonthYear(project.startDate) }}</time>
    <a
      v-if="project.url"
      :href="project.url"
      :aria-label="`Open ${project.shortName} live`"
      class="row__open"
      target="_blank"
      rel="noopener"
      data-magnetic
    >
      <Icon name="bx:link-external" />
    </a>
  </article>
</template>

<style scoped>
.row {
  position: relative;
  display: grid;
  grid-template-columns: 208px 1fr auto 40px;
  gap: 24px;
  align-items: center;
  padding: 14px;
  border-radius: 14px;
  transition: background-color 0.3s;
}

.row:hover,
.row:focus-within {
  background-color: var(--back-color-2);
}

.row__preview {
  border: 1px solid var(--project-frame-color);
  border-radius: 10px;
}

.row__title {
  margin: 0;
  font-size: 20px;
  line-height: 1.35;
}

.row__link {
  color: var(--text-color-1);
}

/* Stretches the link over the row, so no ancestor below the row may be positioned. */
.row__link::after {
  position: absolute;
  inset: 0;
  content: '';
}

.row:hover .row__link {
  color: var(--text-color-0);
}

.row__description {
  display: -webkit-box;
  max-width: 560px;
  margin: 4px 0 0;
  overflow: hidden;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  font-size: 15px;
  line-height: 1.5;
  color: var(--text-color-2);
  -webkit-box-orient: vertical;
}

.row__skills {
  margin-top: 10px;
}

.row__date {
  font-size: 14px;
  color: var(--text-color-2);
}

/* Lies above the stretched link. */
.row__open {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  font-size: 19px;
  color: var(--text-color-2);
  border-radius: 50%;
}

.row__open:hover {
  color: var(--text-color-0);
}

@media (max-width: 900px) {
  .row {
    grid-template-columns: 168px 1fr 40px;
    gap: 6px 18px;
  }

  .row__preview {
    grid-row: span 2;
  }

  .row__body {
    grid-row: 2;
    grid-column: 2 / -1;
    align-self: start;
  }

  .row__date {
    grid-row: 1;
    grid-column: 2;
    font-size: 13px;
  }

  .row__open {
    grid-row: 1;
    grid-column: 3;
    /* Keeps rows with and without a link equally high. */
    margin: -10px 0;
  }
}

@media (max-width: 650px) {
  .row {
    grid-template-columns: 1fr 40px;
    padding: 0 0 20px;
  }

  .row:hover,
  .row:focus-within {
    background: none;
  }

  .row__preview {
    grid-row: 1;
    grid-column: 1 / -1;
  }

  .row__date {
    grid-row: 2;
    grid-column: 1;
  }

  .row__open {
    grid-row: 2;
    grid-column: 2;
  }

  .row__body {
    grid-row: 3;
    grid-column: 1 / -1;
  }
}
</style>
