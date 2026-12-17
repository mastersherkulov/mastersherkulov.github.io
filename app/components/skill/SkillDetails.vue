<script setup lang="ts">
import type { Profile, RatedSkill } from '#shared/types/profile'
import { SKILL_LEVELS } from '~/config/skills'

const MAX_PROJECTS = 6

const { skill, profile } = defineProps<{
  skill: RatedSkill
  profile: Profile
}>()

const levelRank = computed(() => getLevelRank(skill.level))
const usage = computed(() => findSkillUsage(skill, profile))
const hiddenProjects = computed(() => usage.value.projects.length - MAX_PROJECTS)
</script>

<template>
  <article class="details">
    <header class="details__header">
      <SkillIcon
        :slug="skill.slug"
        class="details__icon"
      />
      <div>
        <h2 class="details__name">
          {{ skill.name }}
        </h2>
        <p class="details__level">
          {{ skill.level }}
          <span
            v-if="levelRank"
            class="meter"
            aria-hidden="true"
          >
            <span
              v-for="rank in SKILL_LEVELS.length"
              :key="rank"
              class="meter__step"
              :class="{ 'meter__step--reached': rank <= levelRank }"
            />
          </span>
        </p>
      </div>
      <p
        v-if="skill.years"
        class="details__years"
      >
        <strong>{{ skill.years }}</strong> {{ skill.years === 1 ? 'year' : 'years' }}
      </p>
    </header>

    <section
      v-if="usage.projects.length"
      class="details__section"
    >
      <h3 class="details__heading">
        Used in {{ usage.projects.length }} {{ usage.projects.length === 1 ? 'project' : 'projects' }}
      </h3>
      <ul class="details__projects list-reset">
        <li
          v-for="project in usage.projects.slice(0, MAX_PROJECTS)"
          :key="project.id"
        >
          <NuxtLink
            :to="projectPath(project)"
            class="project"
          >
            <img
              v-if="project.cover"
              :src="project.cover"
              alt=""
              class="project__cover"
            >
            <span class="project__name">{{ project.shortName }}</span>
          </NuxtLink>
        </li>
      </ul>
      <NuxtLink
        v-if="hiddenProjects > 0"
        to="/portfolio"
        class="details__more"
      >
        {{ hiddenProjects }} more in the portfolio <Icon name="bx:right-arrow-alt" />
      </NuxtLink>
    </section>

    <section
      v-if="usage.employers.length"
      class="details__section"
    >
      <h3 class="details__heading">
        Used at work
      </h3>
      <p class="details__text">
        {{ formatList(usage.employers.map(({ name }) => name)) }}
      </p>
    </section>

    <section
      v-if="usage.awards.length"
      class="details__section"
    >
      <h3 class="details__heading">
        Certificates
      </h3>
      <p class="details__text">
        {{ formatList(usage.awards.map(({ name }) => name)) }}
      </p>
    </section>
  </article>
</template>

<style scoped>
.details {
  padding: 26px;
  background-color: var(--back-color-2);
  border: 1px solid var(--project-frame-color);
  border-radius: 18px;
}

.details__header {
  display: flex;
  gap: 18px;
  align-items: center;
}

.details__icon {
  flex-shrink: 0;
  font-size: 64px;
}

.details__name {
  margin: 0;
  font-size: 27px;
  line-height: 1.25;
}

.details__level {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 4px 0 0;
  color: var(--text-color-2);
  text-transform: capitalize;
}

.details__years {
  margin: 0 0 0 auto;
  font-size: 14px;
  line-height: 1.3;
  color: var(--text-color-2);
  text-align: center;
}

.details__years strong {
  display: block;
  font-size: 32px;
  line-height: 1.1;
  color: var(--text-color-0);
}

.meter {
  display: flex;
  gap: 4px;
}

.meter__step {
  width: 18px;
  height: 5px;
  background-color: var(--project-frame-color);
  border-radius: 3px;
}

.meter__step--reached {
  background-color: var(--text-color-0);
}

.details__section {
  margin-top: 24px;
}

.details__heading {
  margin: 0 0 10px;
  font-size: 15px;
  font-weight: 400;
  color: var(--text-color-2);
}

.details__text {
  margin: 0;
  line-height: 1.5;
}

.details__projects {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.project {
  display: block;
  color: var(--text-color-1);
}

.project:hover {
  color: var(--text-color-0);
}

.project__cover {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
  border: 1px solid var(--project-frame-color);
  border-radius: 8px;
  transition: border-color 0.3s;
}

.project:hover .project__cover {
  border-color: var(--text-color-0);
}

.project__name {
  display: block;
  margin-top: 5px;
  overflow: hidden;
  font-size: 13px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.details__more {
  display: inline-flex;
  gap: 5px;
  align-items: center;
  margin-top: 12px;
  font-size: 14px;
  color: var(--text-color-0);
}

.details__more:hover {
  color: var(--text-color-0);
  text-decoration: underline;
  text-underline-offset: 4px;
}

@media (max-width: 900px) {
  .details {
    padding: 16px;
  }

  .details__header {
    gap: 14px;
  }

  .details__icon {
    font-size: 46px;
  }

  .details__name {
    font-size: 21px;
  }

  .details__years strong {
    font-size: 25px;
  }

  .details__section {
    margin-top: 12px;
  }

  .details__heading {
    margin-bottom: 6px;
    font-size: 13px;
  }

  .details__heading:has(+ .details__text) {
    float: left;
    margin: 0 8px 0 0;
    line-height: 1.6;
  }

  .details__text {
    overflow: hidden;
    font-size: 13px;
    line-height: 1.6;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* One row to swipe through, as the panel stays in view above the skills. */
  .details__projects {
    grid-template-columns: none;
    grid-auto-columns: 92px;
    grid-auto-flow: column;
    gap: 10px;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .details__more {
    display: none;
  }
}
</style>
