<script setup lang="ts">
import { TELEGRAM_CONTACTS } from '~/config/site'
</script>

<template>
  <div class="links">
    <a
      v-for="{ label, handle, icon } in TELEGRAM_CONTACTS"
      :key="handle"
      :href="`https://t.me/${handle}`"
      class="btn link"
      target="_blank"
      rel="noopener"
      data-magnetic
    >
      <Icon
        :name="icon"
        class="link__icon"
      />
      <span>
        {{ label }}
        <small class="link__handle">@{{ handle }}</small>
      </span>
    </a>
  </div>
</template>

<style scoped>
.links {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 22px;
}

.link {
  justify-content: flex-start;
  padding: 12px;
  font-size: 24px;
}

.link__icon {
  font-size: 63px;
}

.link__handle {
  display: block;
  font-size: 12px;
  letter-spacing: 1.8px;
  text-transform: lowercase;
}

@media (max-width: 650px) {
  .links {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}
</style>
