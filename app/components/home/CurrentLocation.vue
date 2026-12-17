<script setup lang="ts">
import { SITE } from '~/config/site'
</script>

<template>
  <div
    class="location"
    data-magnetic
  >
    <Icon
      name="bxs:map"
      class="location__icon"
    />
    <div>
      {{ SITE.location }}
      <span class="location__hint">Where am I now?</span>
    </div>
  </div>
</template>

<style scoped>
.location {
  position: absolute;
  top: 13px;
  left: 7px;
  z-index: 21;
  display: flex;
  gap: 5px;
  align-items: center;
  padding: 9px 15px 9px 9px;
  font-size: 13px;
  color: var(--text-color-2);
  opacity: 0.555;
  transition: opacity 0.3s;
}

.location:hover {
  opacity: 1;
}

.location__icon {
  font-size: 27px;
}

.location__hint {
  display: block;
  padding-left: 1px;
  font-size: 9px;
  letter-spacing: 1.3px;
  color: var(--text-color-1);
  opacity: 0.5;
}
</style>
