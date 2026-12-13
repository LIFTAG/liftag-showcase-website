<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { WorkoutsGym } from '~/types/gymWorkouts'
/**
 * The first screen after the scan. The gym leads: its photo, its logo locking
 * into four brackets the way a scanned code does, then one question.
 */
const props = defineProps<{
  gym: WorkoutsGym
  locale: DiscoveryLocale
  /** Workouts and plans on the page. Zero renders the empty state. */
  count: number
}>()
const t = useGymWorkoutsCopy(() => props.locale)
const coverFailed = shallowRef(false)
const cover = computed(() => (coverFailed.value ? null : props.gym.cover))
// One message keeps the word order with the translator; the marker is where the accent goes.
const headline = computed(() => {
  const [lead = '', tail = ''] = t('headline', { accent: '\n' }).split('\n')
  return { lead, accent: t('headlineAccent'), tail }
})
</script>
<template>
  <section class="gw-hero" :class="{ 'gw-hero--plain': !cover }">
    <img
      v-if="cover"
      class="gw-hero__img"
      :src="cover"
      alt=""
      fetchpriority="high"
      decoding="async"
      @error="coverFailed = true"
    />
    <div class="gw-hero__shade" />
    <div class="gw-hero__scan" aria-hidden="true" />
    <div class="gw-hero__body gw-wrap">
      <div class="gw-hero__lock gw-rise">
        <GymWorkoutsLogo :gym="gym" :size="64" />
        <i /><i /><i /><i />
      </div>
      <p class="gw-eyebrow gw-rise" style="--gw-i: 1">{{ t('welcome', { gym: gym.name }) }}</p>
      <template v-if="count">
        <h1 class="gw-rise" style="--gw-i: 2">
          {{ headline.lead }}<em>{{ headline.accent }}</em>{{ headline.tail }}
        </h1>
        <p class="gw-hero__intro gw-rise" style="--gw-i: 3">{{ t('intro', { count }) }}</p>
      </template>
      <template v-else>
        <h1 class="gw-rise" style="--gw-i: 2">{{ t('emptyTitle') }}</h1>
        <p class="gw-hero__intro gw-rise" style="--gw-i: 3">{{ t('emptyHint') }}</p>
      </template>
    </div>
  </section>
</template>
<style scoped>
.gw-hero {
  position: relative;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
  min-height: clamp(420px, 63svh, 520px);
  padding: calc(var(--gw-bar) + 24px) 0 22px;
  background: #000;
}
/* No photo yet: the page still opens on the gym's name, over a quiet lime horizon. */
.gw-hero--plain {
  background:
    radial-gradient(90% 70% at 78% 0%, rgba(204, 255, 0, 0.16), transparent 62%),
    radial-gradient(70% 60% at 0% 100%, rgba(204, 255, 0, 0.05), transparent 70%),
    #050505;
}
.gw-hero--plain::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: linear-gradient(180deg, #000, transparent 85%);
  -webkit-mask-image: linear-gradient(180deg, #000, transparent 85%);
}
.gw-hero__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 50% 30%;
  transform: scale(1.02);
  animation: gw-settle 2.4s var(--gw-ease) backwards;
}
.gw-hero__shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.62) 0,
    rgba(0, 0, 0, 0) 21%,
    rgba(0, 0, 0, 0) 30%,
    rgba(0, 0, 0, 0.58) 55%,
    rgba(0, 0, 0, 0.93) 76%,
    #000 94%
  );
}
.gw-hero--plain .gw-hero__shade {
  background: linear-gradient(180deg, transparent 55%, #000 100%);
}
.gw-hero__scan {
  position: absolute;
  inset: 8% 0 auto;
  height: 2px;
  opacity: 0;
  background: linear-gradient(90deg, transparent, var(--gw-lime) 18%, var(--gw-lime) 82%, transparent);
  box-shadow: 0 0 22px 3px rgba(204, 255, 0, 0.5);
  animation: gw-scan 1.3s 0.3s cubic-bezier(0.45, 0, 0.2, 1) both;
}
.gw-hero__body {
  position: relative;
}
.gw-hero__lock {
  position: relative;
  width: 64px;
  height: 64px;
  margin-bottom: 18px;
  filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.6));
}
.gw-hero__lock i {
  position: absolute;
  width: 11px;
  height: 11px;
  border: 2px solid var(--gw-lime);
  animation: gw-lock 0.5s 1.35s var(--gw-ease) backwards;
}
.gw-hero__lock i:nth-of-type(1) {
  top: -7px;
  left: -7px;
  border-right: 0;
  border-bottom: 0;
  border-radius: 5px 0 0;
}
.gw-hero__lock i:nth-of-type(2) {
  top: -7px;
  right: -7px;
  border-bottom: 0;
  border-left: 0;
  border-radius: 0 5px 0 0;
}
.gw-hero__lock i:nth-of-type(3) {
  bottom: -7px;
  left: -7px;
  border-top: 0;
  border-right: 0;
  border-radius: 0 0 0 5px;
}
.gw-hero__lock i:nth-of-type(4) {
  right: -7px;
  bottom: -7px;
  border-top: 0;
  border-left: 0;
  border-radius: 0 0 5px;
}
.gw-hero h1 {
  margin: 12px 0;
  max-width: 14ch;
  font: 600 clamp(2.125rem, 10.25vw, 2.5rem) / 1.02 var(--gw-head);
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.gw-hero h1 em {
  color: var(--gw-lime);
  font-style: normal;
}
.gw-hero__intro {
  max-width: 31ch;
  color: rgba(255, 255, 255, 0.74);
  font-size: 0.96875rem;
  line-height: 1.45;
}
@keyframes gw-settle {
  from {
    transform: scale(1.14);
  }
}
@keyframes gw-scan {
  0% {
    top: 8%;
    opacity: 0;
  }
  14%,
  80% {
    opacity: 0.95;
  }
  100% {
    top: 66%;
    opacity: 0;
  }
}
@keyframes gw-lock {
  from {
    opacity: 0;
    transform: scale(1.5);
  }
}
@media (min-width: 768px) {
  .gw-hero {
    min-height: clamp(440px, 58svh, 560px);
    padding-bottom: 36px;
  }
  .gw-hero h1 {
    max-width: 16ch;
    font-size: clamp(2.75rem, 5.4vw, 4rem);
  }
  .gw-hero__intro {
    max-width: 44ch;
    font-size: 1.0625rem;
  }
  .gw-hero__shade {
    background:
      linear-gradient(90deg, rgba(0, 0, 0, 0.72) 0, rgba(0, 0, 0, 0.3) 46%, transparent 72%),
      linear-gradient(180deg, rgba(0, 0, 0, 0.62) 0, transparent 22%, transparent 40%, rgba(0, 0, 0, 0.82) 80%, #000 98%);
  }
}
</style>
