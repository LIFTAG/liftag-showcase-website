<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
/**
 * The install bar that follows a phone visitor down the page. It stays away
 * while the page's own install button is on screen, so there is never two.
 */
const props = defineProps<{ visible: boolean; locale: DiscoveryLocale }>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
</script>
<template>
  <div class="gw-dock" :class="{ 'is-on': visible }" :inert="visible ? undefined : true">
    <span class="gw-appicon"><img src="/assets/logo.svg" width="30" height="30" alt="" /></span>
    <div class="gw-dock__text">
      <b>LIFTAG</b>
      <span>{{ t('dockHint') }}</span>
    </div>
    <button type="button" class="gw-dock__cta" @click="$emit('install')">{{ t('dockCta') }}</button>
  </div>
</template>
<style scoped>
.gw-dock {
  position: fixed;
  z-index: 25;
  inset: auto 0 0;
  display: grid;
  grid-template-columns: 42px minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
  /* On a tablet the bar's content lines up with the reading column above it. */
  padding: 10px max(14px, var(--liftag-safe-right), calc(50% - 320px)) calc(10px + var(--liftag-safe-bottom))
    max(14px, var(--liftag-safe-left), calc(50% - 320px));
  border-top: 1px solid var(--gw-line-2);
  background: rgba(8, 8, 8, 0.8);
  backdrop-filter: blur(22px) saturate(1.5);
  -webkit-backdrop-filter: blur(22px) saturate(1.5);
  transform: translateY(110%);
  visibility: hidden;
  transition:
    transform 0.45s var(--gw-ease),
    visibility 0s 0.45s;
}
.gw-dock.is-on {
  transform: none;
  visibility: visible;
  transition:
    transform 0.45s var(--gw-ease),
    visibility 0s;
}
.gw-dock__text b {
  display: block;
  font: 600 0.96875rem/1.2 var(--gw-head);
  letter-spacing: -0.01em;
}
.gw-dock__text span {
  display: block;
  overflow: hidden;
  margin-top: 1px;
  color: var(--gw-muted);
  font-size: 0.78125rem;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gw-dock__cta {
  min-height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  background: var(--gw-lime);
  color: var(--gw-ink);
  font: 700 0.9375rem/1 var(--gw-head);
  cursor: pointer;
}
.gw-dock__cta:active {
  filter: brightness(0.94);
}
@media (min-width: 1024px) {
  .gw-dock {
    display: none;
  }
}
</style>
