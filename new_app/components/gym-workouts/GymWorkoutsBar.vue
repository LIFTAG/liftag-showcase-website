<script setup lang="ts">
/** The fixed bar: clear over the photo at the top of a page, solid once the photo has scrolled away. */
defineProps<{ solid: boolean }>()
</script>
<template>
  <header class="gw-bar" :class="{ 'is-solid': solid }">
    <div class="gw-bar__in gw-wrap"><slot /></div>
  </header>
</template>
<style scoped>
.gw-bar {
  position: fixed;
  z-index: 30;
  inset: 0 0 auto;
  padding-top: var(--liftag-safe-top);
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.25s,
    border-color 0.25s;
}
.gw-bar.is-solid {
  border-color: var(--gw-line);
  background: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(18px) saturate(1.4);
  -webkit-backdrop-filter: blur(18px) saturate(1.4);
}
.gw-bar__in {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  height: calc(var(--gw-bar) - var(--liftag-safe-top));
}
</style>
