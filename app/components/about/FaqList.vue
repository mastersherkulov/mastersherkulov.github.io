<script setup lang="ts">
defineProps<{ faqs: Faq[] }>()
</script>

<template>
  <div class="faqs">
    <details
      v-for="({ question, answer }, index) in faqs"
      :key="question"
      class="faq"
      :open="index === 0"
    >
      <summary
        class="faq__question"
        data-magnetic
      >
        {{ question }}
        <Icon
          name="bx:chevron-down"
          class="faq__arrow"
        />
      </summary>
      <p class="faq__answer">
        {{ answer }}
      </p>
    </details>
  </div>
</template>

<style scoped>
.faqs {
  display: grid;
  gap: 10px;
  max-width: 860px;
  margin: 0 auto;
}

.faq {
  background-color: var(--back-color-2);
  border-radius: 12px;
}

.faq__question {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  font-size: 17px;
  list-style: none;
  border-radius: 12px;
}

.faq__question::-webkit-details-marker {
  display: none;
}

.faq__question:hover,
.faq[open] .faq__question {
  color: var(--text-color-0);
}

.faq__arrow {
  font-size: 24px;
  transition: transform 0.3s;
}

.faq[open] .faq__arrow {
  transform: rotate(180deg);
}

.faq__answer {
  padding: 0 20px 18px;
  margin: 0;
  line-height: 1.6;
  color: var(--text-color-2);
  overflow-wrap: anywhere;
}
</style>
