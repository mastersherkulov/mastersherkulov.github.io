<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  /** Keeps the original letter case, e.g. for project names. */
  preserveCase?: boolean
}>()
</script>

<template>
  <section class="section">
    <div class="container">
      <h1
        class="section__title"
        :class="{ 'section__title--preserve-case': preserveCase }"
      >
        {{ title }}
      </h1>
      <p
        v-if="description"
        class="section__description"
      >
        {{ description }}
      </p>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.section {
  min-height: calc(100vh - 95px);
  padding: 18px 32px 81px;
}

.section__title {
  margin: 32px 0 0;
  font-size: 42px;
  line-height: 1.5;
  letter-spacing: 2px;
  color: var(--header-color-1);
  text-transform: uppercase;
  overflow-wrap: anywhere;
}

.section__title--preserve-case {
  text-transform: none;
}

.section__description {
  position: relative;
  padding-left: 63px;
  margin: 0 0 45px;
  font-size: small;
  color: var(--text-color-2);
}

.section__description::before {
  position: absolute;
  top: 9px;
  left: 0;
  width: 50px;
  height: 1px;
  content: '';
  background-color: var(--text-color-2);
}

@media (max-width: 650px) {
  .section {
    padding: 21px 21px 81px;
  }

  .section__title {
    font-size: 36px;
  }

  .section__description {
    margin-bottom: 27px;
  }
}
</style>
