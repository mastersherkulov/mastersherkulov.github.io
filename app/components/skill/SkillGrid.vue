<script setup lang="ts">
import type { RatedSkill } from '#shared/types/profile'

defineProps<{ skills: RatedSkill[] }>()
</script>

<template>
  <ul class="skills list-reset">
    <li
      v-for="skill in skills"
      :key="skill.slug"
      class="skill"
    >
      <SkillIcon
        :slug="skill.slug"
        class="skill__icon"
      />
      <span class="skill__name">{{ skill.name }}</span>
      <span class="skill__level">{{ skill.level }}</span>
    </li>
  </ul>
</template>

<style scoped>
.skills {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 8px;
}

.skill {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 0;
  padding: 12px;
  border: 0.777px solid transparent;
  border-radius: 12px;
  transition: all 0.3s;
}

.skill:hover {
  background-color: var(--skill-back-color);
  border-color: var(--skill-border-color);
  transform: scale(1.1);
}

.skill__icon {
  width: min(100%, 72px);
  height: auto;
  aspect-ratio: 1;
}

.skill__name {
  padding-top: 8px;
  font-weight: 600;
  line-height: 1.2;
  text-align: center;
}

.skill__level {
  padding-top: 4px;
  font-size: 12px;
  color: var(--text-color-2);
  text-transform: capitalize;
}

@media (max-width: 1100px) {
  .skills {
    grid-template-columns: repeat(7, 1fr);
  }
}

@media (max-width: 900px) {
  .skills {
    grid-template-columns: repeat(6, 1fr);
  }
}

@media (max-width: 650px) {
  .skills {
    grid-template-columns: repeat(4, 1fr);
  }

  .skill {
    padding: 8px 2px;
  }

  .skill__name {
    font-size: 13px;
  }
}

@media (max-width: 450px) {
  .skills {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
