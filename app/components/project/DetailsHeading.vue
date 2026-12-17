<script setup lang="ts">
defineProps<{ icon: string }>()
</script>

<template>
  <h2 class="heading">
    <Icon
      :name="icon"
      class="heading__icon"
    />
    <slot />
  </h2>
</template>

<style scoped>
.heading {
  display: flex;
  gap: 6px;
  align-items: center;
  margin: 32px 0 9px;
  font-size: large;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.heading__icon {
  color: var(--text-color-0);
}
</style>
