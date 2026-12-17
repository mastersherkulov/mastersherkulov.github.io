<script setup lang="ts">
import type { Project } from '#shared/types/profile'

defineProps<{
  project: Project
  author: string
}>()
</script>

<template>
  <div class="details">
    <template v-if="project.description">
      <DetailsHeading icon="bx:info-circle">
        About the project
      </DetailsHeading>
      <p class="details__text">
        {{ project.description }}
      </p>
    </template>

    <template v-if="project.skills.length">
      <DetailsHeading icon="bx:grid-alt">
        Skills
      </DetailsHeading>
      <ul class="details__skills list-reset">
        <li
          v-for="skill in project.skills"
          :key="skill.slug"
          class="details__skill"
          data-magnetic
        >
          <SkillIcon :slug="skill.slug" /> {{ skill.name }}
        </li>
      </ul>
    </template>

    <DetailsHeading icon="bx:group">
      Author
    </DetailsHeading>
    <p class="details__text">
      {{ author }}
    </p>

    <DetailsHeading icon="bx:calendar">
      Date of creation
    </DetailsHeading>
    <p class="details__text">
      <time :datetime="project.startDate">{{ formatMonthYear(project.startDate) }}</time>
    </p>

    <template v-if="project.url">
      <DetailsHeading icon="bx:link">
        Link of project
      </DetailsHeading>
      <a
        :href="project.url"
        class="details__open"
        target="_blank"
        rel="noopener"
        data-magnetic
      >
        <Icon name="bx:link-external" /> Open Project
      </a>
    </template>
  </div>
</template>

<style scoped>
.details {
  position: sticky;
  top: 72px;
  padding: 0 12px;
}

.details > :first-child {
  margin-top: 0;
}

.details__text {
  margin: 0;
}

.details__skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.details__skill {
  display: flex;
  gap: 6px;
  align-items: center;
  padding: 6px 15px 6px 11px;
  font-size: 14px;
  background-color: var(--back-color-2);
  border-radius: 7px;
}

.details__skill .iconify {
  font-size: 22px;
}

.details__open {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 9px 16px;
  color: var(--project-open-color);
  background-color: var(--project-open-back-color);
  border-radius: 7px;
}

.details__open:hover {
  color: var(--project-open-color);
  background-color: var(--project-open-back-hover-color);
}
</style>
