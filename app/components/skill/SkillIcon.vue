<script setup lang="ts">
const { slug } = defineProps<{ slug: string }>()

const meta = computed(() => getSkillMeta(slug))
</script>

<template>
  <Icon
    :name="meta.icon"
    :style="{ color: meta.color }"
  />
</template>
