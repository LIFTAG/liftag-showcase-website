<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { WorkoutsGym } from '~/types/gymWorkouts'
import type { GymWorkoutsMessage } from '~/utils/gymWorkoutsCopy'
/**
 * What the app adds and how to get from this page into it. On a phone the card
 * ends in the install button; on a desktop, where nothing can be installed, it
 * ends in a code to scan.
 */
const props = defineProps<{
  gym: Pick<WorkoutsGym, 'supported'>
  locale: DiscoveryLocale
  /** The gym has picked nothing yet, so there is no workout to come back for. */
  empty?: boolean
}>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
const steps = computed(() => {
  const list: [GymWorkoutsMessage, GymWorkoutsMessage][] = [['stepGet', 'stepGetHint']]
  if (!props.empty) list.push(['stepScan', 'stepScanHint'])
  // Only a gym with LIFTAG tags on its machines has codes to scan there.
  if (props.gym.supported) list.push(['stepMachine', 'stepMachineHint'])
  // One step is not a sequence; the button below already says it.
  return list.length > 1 ? list : []
})
</script>
<template>
  <section class="gw-app">
    <img
      class="gw-app__phone"
      src="/assets/screens/active-session-360.webp"
      width="360"
      height="782"
      :alt="t('appScreenAlt')"
      loading="lazy"
      decoding="async"
    />
    <p class="gw-eyebrow gw-eyebrow--lime">{{ t('appEyebrow') }}</p>
    <h2>{{ t(empty ? 'appTitleEmpty' : 'appTitle') }}</h2>
    <p class="gw-app__hint">{{ t('appHint') }}</p>
    <ol v-if="steps.length" class="gw-steps gw-app__steps">
      <li v-for="([title, hint], index) in steps" :key="title" class="gw-step">
        <span class="gw-step__n" aria-hidden="true">{{ index + 1 }}</span>
        <div class="gw-step__text">
          <b>{{ t(title) }}</b>
          <span>{{ t(hint) }}</span>
        </div>
      </li>
    </ol>
    <GymWorkoutsInstallLink class="gw-btn gw-app__cta" :locale="locale" @install="$emit('install')">
      {{ t('getApp') }}
      <GymWorkoutsIcon name="arrow" :stroke="2.4" />
    </GymWorkoutsInstallLink>
    <div class="gw-app__scan">
      <InstallQrCode size="112px" padding="10px" radius="18px" />
      <div>
        <p>{{ t('getQrHint') }}</p>
        <GymWorkoutsInstallLink class="gw-app__more" :locale="locale" @install="$emit('install')">
          {{ t('getApp') }}
          <GymWorkoutsIcon name="arrow" :size="15" :stroke="2.4" />
        </GymWorkoutsInstallLink>
      </div>
    </div>
  </section>
</template>
<style scoped>
.gw-app {
  position: relative;
  overflow: hidden;
  padding: 24px 20px 20px;
  border: 1px solid var(--gw-line-2);
  border-radius: 28px;
  background:
    radial-gradient(120% 70% at 100% 0, rgba(204, 255, 0, 0.13), transparent 60%),
    linear-gradient(180deg, #101010, #090909);
}
.gw-app h2 {
  max-width: 190px;
  margin: 12px 0 10px;
  font: 600 1.8125rem/1.06 var(--gw-head);
  letter-spacing: -0.03em;
}
.gw-app__hint {
  max-width: 196px;
  color: var(--gw-muted);
  font-size: 0.90625rem;
  line-height: 1.45;
}
/* A real screen of the app, tilted out of the corner and fading into the card. */
.gw-app__phone {
  position: absolute;
  top: 22px;
  right: -30px;
  width: 142px;
  height: 214px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 24px;
  object-fit: cover;
  object-position: top;
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.7);
  transform: rotate(7deg);
  mask-image: linear-gradient(180deg, #000 62%, transparent);
  -webkit-mask-image: linear-gradient(180deg, #000 62%, transparent);
}
.gw-app__steps {
  margin: 26px 0 0;
}
.gw-app__cta {
  margin-top: 20px;
}
.gw-app__scan {
  display: none;
}
@media (max-width: 359px) {
  .gw-app__phone {
    right: -48px;
    opacity: 0.7;
  }
}
/* Beside the list on a desktop: scan instead of tap. */
@media (min-width: 1024px) {
  .gw-app {
    padding: 26px 24px 24px;
  }
  .gw-app h2 {
    max-width: 210px;
  }
  .gw-app__hint {
    max-width: 200px;
  }
  .gw-app .gw-app__cta {
    display: none;
  }
  .gw-app__scan {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr);
    align-items: center;
    gap: 18px;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--gw-line);
  }
  .gw-app__scan p {
    color: var(--gw-text-2);
    font-size: 0.875rem;
    line-height: 1.45;
  }
  .gw-app__more {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 10px;
    color: var(--gw-lime);
    font: 600 0.875rem/1.3 var(--gw-head);
    cursor: pointer;
  }
}
</style>
