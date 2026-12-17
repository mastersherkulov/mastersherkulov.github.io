<script setup lang="ts">
import type { Skill } from '#shared/types/profile'

defineProps<{
  skills: Skill[]
  /** Shows the icons only. */
  compact?: boolean
}>()
</script>

<template>
  <ul
    class="skills list-reset"
    :class="{ 'skills--compact': compact }"
    aria-label="Technologies"
  >
    <li
      v-for="{ slug, name } in skills"
      :key="slug"
      :title="compact ? name : undefined"
      class="skill"
    >
      <SkillIcon
        :slug="slug"
        class="skill__icon"
      />
      <span :class="{ 'visually-hidden': compact }">{{ name }}</span>
    </li>
  </ul>
</template>

<style scoped>
.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.skills--compact {
  gap: 10px;
}

.skill {
  display: flex;
  gap: 6px;
  align-items: center;
  padding: 6px 13px 6px 10px;
  font-size: 14px;
  background-color: var(--back-color-2);
  border-radius: 7px;
}

.skill__icon {
  font-size: 20px;
}

.skills--compact .skill {
  padding: 0;
  background: none;
}
</style>
