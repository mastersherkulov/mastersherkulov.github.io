<script setup lang="ts">
const colorMode = useColorMode()

// The theme is unknown while the page is generated, so CSS draws the switch
// from `html[data-theme]` and only the accessible state waits for the browser.
const isMounted = useMounted()
const isLight = computed(() => isMounted.value && colorMode.value === 'light')

function toggleTheme() {
  colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <button
    type="button"
    class="switch"
    role="switch"
    aria-label="Light theme"
    :aria-checked="isLight"
    @click="toggleTheme"
  >
    <span class="switch__thumb" />
  </button>
</template>

<style scoped>
.switch {
  --thumb-size: 34px;

  position: relative;
  display: block;
  width: 63px;
  height: 16px;
  padding: 0;
  margin: 12px;
  background-color: #03f2ef;
  border: 0;
  border-radius: 34px;
}

.switch__thumb {
  position: absolute;
  top: 50%;
  left: 0;
  width: var(--thumb-size);
  height: var(--thumb-size);
  background: var(--change-theme-back-color) url('~/assets/theme-night.png') center no-repeat;
  border: 2px dotted #03f2ef;
  border-radius: 50%;
  box-shadow: 0 0 15px #2020203d;
  transform: translateY(-50%);
  transition: left 0.4s;
}

html[data-theme='light'] .switch {
  background-color: #0044ff21;
}

html[data-theme='light'] .switch__thumb {
  left: calc(100% - var(--thumb-size) + 4px);
  background-color: white;
  background-image: url('~/assets/theme-light.png');
}

@media (max-width: 900px) {
  .switch {
    width: calc(100% - 24px);
    margin-top: 32px;
  }
}
</style>
