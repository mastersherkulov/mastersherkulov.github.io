<script setup lang="ts">
defineProps<{ icon: string }>()
</script>

<template>
  <article class="timeline">
    <span class="timeline__marker">
      <Icon :name="icon" />
    </span>
    <slot />
  </article>
</template>

<style scoped>
.timeline {
  position: relative;
  padding-left: 46px;
  margin-bottom: 26px;
}

.timeline::after {
  position: absolute;
  top: 44px;
  bottom: 0;
  left: 15px;
  content: '';
  border-left: 2px dashed currentcolor;
}

.timeline__marker {
  position: absolute;
  top: 9px;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 31px;
  height: 31px;
  font-size: 20px;
  border: 1px solid currentcolor;
  border-radius: 50%;
}

@media (max-width: 650px) {
  .timeline {
    padding-left: 42px;
  }
}
</style>
