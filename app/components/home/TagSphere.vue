<script setup lang="ts">
defineProps<{ tags: string[] }>()

const container = useTemplateRef<HTMLElement>('container')
useTagSphere(container)
</script>

<template>
  <div
    ref="container"
    class="sphere"
    aria-hidden="true"
  >
    <span
      v-for="tag in tags"
      :key="tag"
      class="sphere__tag"
      data-magnetic
    >{{ tag }}</span>
  </div>
</template>

<style scoped>
.sphere {
  position: fixed;
  top: 95px;
  right: 0;
  z-index: 3;
  width: 45%;
  height: calc(100vh - 100px);
  font-size: 20px;
  opacity: 0.27;
}

.sphere__tag {
  position: absolute;
  top: 50%;
  left: 50%;
  white-space: nowrap;
  opacity: 0;
  will-change: transform, opacity;
}

.sphere__tag:hover {
  font-weight: 600;
  color: var(--text-color-0);
}

@media (max-width: 1100px) {
  .sphere {
    display: none;
  }
}
</style>
