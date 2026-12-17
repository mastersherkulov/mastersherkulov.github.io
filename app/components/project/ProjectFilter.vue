<script setup lang="ts">
import type { Category } from '#shared/types/profile'

defineProps<{ categories: Category[] }>()
</script>

<template>
  <nav aria-label="Project categories">
    <ul class="filter list-reset">
      <li>
        <NuxtLink
          to="/portfolio"
          class="filter__link"
          exact-active-class="filter__link--active"
          data-magnetic
        >
          All
        </NuxtLink>
      </li>
      <li
        v-for="category in categories"
        :key="category.slug"
      >
        <NuxtLink
          :to="categoryPath(category)"
          class="filter__link"
          exact-active-class="filter__link--active"
          data-magnetic
        >
          {{ category.name }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
  margin: 7px 0 40px;
}

.filter__link {
  display: block;
  padding: 6px 12px;
  font-size: large;
  color: var(--text-color-1);
  background-color: var(--back-color-2);
  border-bottom: 2px solid transparent;
  border-radius: 7px;
}

.filter__link--active {
  pointer-events: none;
  border-bottom-color: var(--text-color-0);
}
</style>
