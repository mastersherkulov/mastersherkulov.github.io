<script setup lang="ts">
const ring = useTemplateRef<HTMLElement>('ring')
const dot = useTemplateRef<HTMLElement>('dot')

const { isHovering } = useCustomCursor(ring, dot)
</script>

<template>
  <div
    class="cursor"
    :class="{ 'cursor--hover': isHovering }"
    aria-hidden="true"
  >
    <div
      ref="ring"
      class="cursor__ring"
    />
    <div
      ref="dot"
      class="cursor__dot"
    />
  </div>
</template>

<style>
html.has-custom-cursor,
html.has-custom-cursor * {
  cursor: none !important;
}
</style>

<style scoped>
.cursor {
  display: none;
}

html.has-custom-cursor .cursor {
  display: block;
}

.cursor__ring,
.cursor__dot {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 9999;
  pointer-events: none;
  border-radius: 50%;
  mix-blend-mode: difference;
}

.cursor__ring {
  border: 1px solid var(--cursor-circle-color);
  transition: transform 0.12s ease-out, width 0.3s, height 0.3s, border-radius 0.2s;
}

.cursor__dot {
  width: 9px;
  height: 9px;
  background: var(--cursor-color);
  transition: background 0.2s;
}

.cursor--hover .cursor__ring {
  border-color: var(--text-color-0);
  border-radius: 7px;
  mix-blend-mode: normal;
}

.cursor--hover .cursor__dot {
  background: var(--cursor-hover-color);
}
</style>
