<script setup lang="ts">
import type { Award } from '#shared/types/profile'

defineProps<{
  awards: Award[]
  selected: Award
}>()
defineEmits<{ select: [award: Award] }>()
</script>

<template>
  <ul class="list list-reset">
    <li
      v-for="award in awards"
      :key="award.id"
    >
      <button
        type="button"
        class="item"
        :class="{ 'item--active': award.id === selected.id }"
        :aria-current="award.id === selected.id || undefined"
        @click="$emit('select', award)"
      >
        <img
          v-if="award.photo"
          :src="award.photo"
          alt=""
          class="item__photo"
          width="56"
          height="56"
          loading="lazy"
          decoding="async"
        >
        <span class="item__text">
          <span class="item__name">{{ award.name }}</span>
          <span class="item__organization">{{ award.organization }}</span>
        </span>
        <time
          v-if="award.issuedDate"
          :datetime="award.issuedDate"
          class="item__year"
        >{{ award.issuedDate.slice(0, 4) }}</time>
      </button>
    </li>
  </ul>
</template>

<style scoped>
.list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 4px;
}

.item {
  display: flex;
  gap: 14px;
  align-items: center;
  width: 100%;
  padding: 9px 16px 9px 11px;
  color: var(--text-color-1);
  text-align: left;
  background: none;
  border: 0;
  border-left: 3px solid transparent;
  border-radius: 10px;
}

.item:hover {
  background-color: var(--back-color-2);
}

.item--active,
.item--active:hover {
  background-color: var(--chat-reply-back-color);
  border-left-color: var(--text-color-0);
}

/* The top of a certificate holds its title, so that part is kept. */
.item__photo {
  flex-shrink: 0;
  object-fit: cover;
  object-position: top;
  border-radius: 7px;
}

.item__text {
  flex: 1;
  min-width: 0;
}

.item__name,
.item__organization {
  display: block;
  overflow-wrap: anywhere;
}

.item__name {
  font-size: 16px;
  line-height: 1.4;
}

.item--active .item__name {
  color: var(--text-color-0);
}

.item__organization {
  font-size: 13px;
  color: var(--text-color-2);
}

.item__year {
  font-size: 14px;
  color: var(--text-color-2);
}
</style>
