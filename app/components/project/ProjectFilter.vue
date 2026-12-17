<script setup lang="ts">
import type { Project } from '#shared/types/profile'

const { projects } = defineProps<{ projects: Project[] }>()

const options = computed(() => [
  { label: 'All', to: '/portfolio', count: projects.length },
  ...listCategories(projects).map(category => ({
    label: category.name,
    to: categoryPath(category),
    count: projects.filter(project => project.category.slug === category.slug).length,
  })),
])
</script>

<template>
  <nav aria-label="Project categories">
    <ul class="filter list-reset">
      <li
        v-for="{ label, to, count } in options"
        :key="to"
      >
        <NuxtLink
          :to="to"
          class="filter__link"
          exact-active-class="filter__link--active"
          data-magnetic
        >
          {{ label }} <small class="filter__count">{{ count }}</small>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}

.filter__link {
  display: flex;
  gap: 7px;
  align-items: center;
  padding: 8px 16px;
  font-size: 15px;
  color: var(--text-color-0);
  border: 1px solid currentcolor;
  border-radius: 20px;
}

.filter__link:hover {
  background-color: var(--chat-reply-back-color);
}

.filter__link--active {
  color: var(--contact-button-color);
  pointer-events: none;
  background-color: var(--contact-button-back-color);
  border-color: var(--contact-button-back-color);
}

.filter__count {
  font-size: 12px;
  opacity: 0.75;
}
</style>
