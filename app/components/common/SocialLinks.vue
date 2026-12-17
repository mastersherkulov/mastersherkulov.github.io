<script setup lang="ts">
import { SOCIAL_LINKS } from '~/config/site'
</script>

<template>
  <ul class="socials list-reset">
    <li
      v-for="{ label, icon, url } in SOCIAL_LINKS"
      :key="label"
    >
      <a
        :href="url"
        :aria-label="label"
        class="social"
        target="_blank"
        rel="me noopener"
      >
        <Icon :name="icon" />
      </a>
    </li>
    <li>
      <NuxtLink
        to="/about"
        class="social social--text"
      >
        About Me
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.socials {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 4px;
}

.social {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 33px;
  height: 33px;
  font-size: 20px;
  color: var(--socials-color);
  border-radius: 20px;
  box-shadow: inset 0 0 20px 0 var(--socials-back-color);
}

.social--text {
  padding: 7px 16px;
  font-size: 15px;
  letter-spacing: 2px;
  word-spacing: 4px;
}

.social:hover {
  color: var(--socials-hover-color);
  background-color: var(--socials-back-hover-color);
  box-shadow: inset 0 0 20px 0 var(--socials-back-hover-color);
  transform: scale(1.07);
}
</style>
