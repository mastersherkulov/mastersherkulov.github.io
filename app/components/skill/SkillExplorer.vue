<script setup lang="ts">
import type { Profile } from '#shared/types/profile'

const { profile } = defineProps<{ profile: Profile }>()

const rankedSkills = computed(() => rankSkills(profile.skills, profile.projects))
const groups = computed(() => groupSkills(rankedSkills.value))
const selected = shallowRef(rankedSkills.value[0])
</script>

<template>
  <div
    v-if="selected"
    class="explorer"
  >
    <div class="explorer__groups">
      <section
        v-for="group in groups"
        :key="group.name"
      >
        <h2 class="explorer__title">
          {{ group.name }}
        </h2>
        <ul class="explorer__skills list-reset">
          <li
            v-for="skill in group.skills"
            :key="skill.slug"
          >
            <button
              type="button"
              class="tile"
              :class="{ 'tile--active': skill.slug === selected.slug }"
              :aria-pressed="skill.slug === selected.slug"
              data-magnetic
              @click="selected = skill"
            >
              <SkillIcon
                :slug="skill.slug"
                class="tile__icon"
              />
              <span class="tile__text">
                <span class="tile__name">{{ skill.name }}</span>
                <span class="tile__level">{{ skill.level }}</span>
              </span>
            </button>
          </li>
        </ul>
      </section>
    </div>

    <div
      class="explorer__details"
      aria-live="polite"
    >
      <SkillDetails
        :skill="selected"
        :profile="profile"
      />
    </div>
  </div>
</template>

<style scoped>
.explorer {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 36px;
  align-items: start;
}

.explorer__details {
  position: sticky;
  top: 82px;
}

.explorer__groups {
  display: grid;
  gap: 30px;
}

.explorer__title {
  margin: 0 0 12px;
  font-size: 19px;
  line-height: 1.35;
}

.explorer__skills {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 10px;
}

.tile {
  display: flex;
  gap: 12px;
  align-items: center;
  width: 100%;
  height: 100%;
  padding: 11px 13px;
  color: var(--text-color-1);
  text-align: left;
  background-color: var(--back-color-2);
  border: 1px solid transparent;
  border-radius: 12px;
}

.tile:hover {
  background-color: var(--chat-reply-back-color);
}

.tile--active {
  background-color: var(--chat-reply-back-color);
  border-color: var(--text-color-0);
}

.tile__icon {
  flex-shrink: 0;
  width: 30px;
  font-size: 30px;
}

.tile__text {
  min-width: 0;
}

.tile__name,
.tile__level {
  display: block;
  line-height: 1.35;
}

.tile__name {
  font-size: 15px;
}

.tile__level {
  font-size: 12px;
  color: var(--text-color-2);
}

.tile__level::first-letter {
  text-transform: uppercase;
}

@media (max-width: 900px) {
  .explorer {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  /* Stays in view, so a tapped skill shows its details at once. */
  .explorer__details {
    top: 62px;
    z-index: 2;
    order: -1;
    background-color: var(--back-color-1);
    border-radius: 18px;
    backdrop-filter: blur(16px);
  }

  .explorer__skills {
    grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
  }
}
</style>
