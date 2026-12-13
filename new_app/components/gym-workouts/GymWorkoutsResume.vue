<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { appTargetPath, type AppTarget } from '~/utils/gymWorkouts'
import { withSiteLocaleQuery } from '~/utils/siteLocale'
/**
 * Shown to someone who left for the store with a workout and has come back:
 * the workout they picked, one tap from opening in the app.
 */
const props = defineProps<{ target: AppTarget; locale: DiscoveryLocale }>()
defineEmits<{ open: []; dismiss: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
</script>
<template>
  <aside class="gw-resume">
    <div class="gw-resume__text">
      <b>{{ t('resumeTitle') }}</b>
      <span>{{ t('resumeHint', { name: target.name }) }}</span>
    </div>
    <button type="button" class="gw-resume__close" :aria-label="t('resumeDismiss')" @click="$emit('dismiss')">
      <GymWorkoutsIcon name="close" :size="14" :stroke="2.4" />
    </button>
    <!-- A full page load: the handoff route reads the device from the request. -->
    <a class="gw-btn gw-resume__open" :href="withSiteLocaleQuery(appTargetPath(target), locale)" @click="$emit('open')">
      {{ t('openInApp') }}
      <GymWorkoutsIcon name="external" :size="15" :stroke="2.4" />
    </a>
  </aside>
</template>
<style scoped>
.gw-resume {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 14px 12px;
  margin: 8px 0 20px;
  padding: 16px;
  border: 1px solid var(--gw-lime-line);
  border-radius: 22px;
  background: linear-gradient(180deg, rgba(204, 255, 0, 0.1), rgba(204, 255, 0, 0.03));
  animation: gw-rise 0.5s var(--gw-ease) backwards;
}
.gw-resume__text b {
  display: block;
  font: 600 1.125rem/1.2 var(--gw-head);
  letter-spacing: -0.015em;
}
.gw-resume__text span {
  display: block;
  margin-top: 4px;
  color: var(--gw-text-2);
  font-size: 0.875rem;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.gw-resume__close {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  cursor: pointer;
}
.gw-resume__open {
  grid-column: 1 / -1;
  min-height: 52px;
}
@media (min-width: 720px) {
  .gw-resume {
    grid-template-columns: minmax(0, 1fr) auto auto;
    align-items: center;
    padding: 18px 20px;
  }
  .gw-resume__open {
    grid-column: auto;
    grid-row: 1;
    width: auto;
    padding-inline: 24px;
  }
  .gw-resume__close {
    grid-column: 3;
  }
}
</style>
