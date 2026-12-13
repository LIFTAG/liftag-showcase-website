<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { appTargetPath, type AppTarget } from '~/utils/gymWorkouts'
import { absoluteUrl } from '~/utils/seoSchema'
import { withSiteLocaleQuery } from '~/utils/siteLocale'
/**
 * Why to take this workout into the app, and the way there. On a phone the
 * button stays pinned to the bottom edge; on a desktop the whole thing is a
 * card beside the workout, with a code the phone can scan.
 */
const props = defineProps<{ label: string; target: AppTarget; locale: DiscoveryLocale }>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
const phoneLink = computed(() => absoluteUrl(withSiteLocaleQuery(appTargetPath(props.target), props.locale)))
const reasons = ['pitchLog', 'pitchRest', 'pitchWeights'] as const
</script>
<template>
  <aside class="gw-cta">
    <div class="gw-cta__pitch">
      <h2>
        <img src="/assets/logo.svg" width="24" height="24" alt="" />
        {{ t('pitchTitle') }}
      </h2>
      <ul>
        <li v-for="reason in reasons" :key="reason">
          <GymWorkoutsIcon name="check" :stroke="2.6" />
          {{ t(reason) }}
        </li>
      </ul>
      <div class="gw-cta__scan">
        <ShareQrCode :value="phoneLink" :label="t('phoneQrLabel')" size="104px" />
        <div>
          <b>{{ t('phoneTitle') }}</b>
          <p>{{ t('phoneHint') }}</p>
        </div>
      </div>
    </div>
    <div class="gw-cta__bar">
      <GymWorkoutsInstallLink class="gw-btn" :locale="locale" :target="target" @install="$emit('install')">
        {{ label }}
      </GymWorkoutsInstallLink>
      <small>{{ t('ctaHint') }}</small>
    </div>
  </aside>
</template>
<style scoped>
.gw-cta__pitch {
  padding: 18px;
  border: 1px solid var(--gw-line);
  border-radius: 22px;
  background: var(--gw-s1);
}
.gw-cta h2 {
  display: flex;
  align-items: center;
  gap: 10px;
  font: 600 1.125rem/1.25 var(--gw-head);
  letter-spacing: -0.015em;
}
.gw-cta ul {
  display: grid;
  gap: 11px;
  margin-top: 14px;
  padding: 0;
  list-style: none;
}
.gw-cta li {
  display: grid;
  grid-template-columns: 20px minmax(0, 1fr);
  align-items: center;
  gap: 10px;
  color: rgba(255, 255, 255, 0.84);
  font-size: 0.90625rem;
}
.gw-cta li svg {
  color: var(--gw-lime);
}
.gw-cta__scan {
  display: none;
}
/* Pinned over the page's last lines; the fade keeps what scrolls under it readable. */
.gw-cta__bar {
  position: fixed;
  z-index: 20;
  inset: auto 0 0;
  padding: 26px max(16px, var(--liftag-safe-right)) calc(12px + var(--liftag-safe-bottom))
    max(16px, var(--liftag-safe-left));
  background: linear-gradient(180deg, transparent, rgba(0, 0, 0, 0.94) 26%, #000 40%);
  pointer-events: none;
}
.gw-cta__bar > * {
  pointer-events: auto;
}
.gw-cta__bar .gw-btn {
  max-width: 640px;
  margin-inline: auto;
}
.gw-cta__bar small {
  display: block;
  margin-top: 9px;
  color: var(--gw-dim);
  font-size: 0.75rem;
  text-align: center;
}
@media (min-width: 1024px) {
  .gw-cta {
    position: sticky;
    top: calc(var(--gw-bar) + 24px);
    display: grid;
    gap: 14px;
  }
  .gw-cta__pitch {
    padding: 24px;
    border-color: var(--gw-line-2);
    border-radius: 26px;
    background:
      radial-gradient(120% 70% at 100% 0, rgba(204, 255, 0, 0.11), transparent 60%),
      linear-gradient(180deg, #101010, #090909);
  }
  .gw-cta h2 {
    font-size: 1.3125rem;
  }
  .gw-cta__scan {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 18px;
    margin-top: 22px;
    padding-top: 22px;
    border-top: 1px solid var(--gw-line);
  }
  .gw-cta__scan b {
    display: block;
    font: 600 1rem/1.25 var(--gw-head);
  }
  .gw-cta__scan p {
    margin-top: 5px;
    color: var(--gw-muted);
    font-size: 0.8125rem;
    line-height: 1.45;
  }
  .gw-cta__bar {
    position: static;
    padding: 0;
    background: none;
  }
}
</style>
