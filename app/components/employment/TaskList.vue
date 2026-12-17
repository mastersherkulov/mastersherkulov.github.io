<script setup lang="ts">
defineProps<{ tasks: string[] }>()
</script>

<template>
  <ul
    v-if="tasks.length"
    class="tasks list-reset"
  >
    <li
      v-for="task in tasks"
      :key="task"
      class="task"
    >
      <Icon
        name="bx:check"
        class="task__icon"
      />
      {{ task }}
    </li>
  </ul>
</template>

<style scoped>
.tasks {
  display: grid;
  gap: 6px;
}

.task {
  display: flex;
  gap: 8px;
  line-height: 1.5;
}

.task__icon {
  margin-top: 2px;
  font-size: 20px;
  color: var(--text-color-0);
}
</style>
