<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { PlanCard } from '~/types/gymWorkouts'
import { discoveryCount } from '~/utils/discoveryCopy'
import { planRhythmText } from '~/utils/gymWorkoutsCopy'
const props = defineProps<{ plan: PlanCard; to: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const summary = computed(() =>
  [
    planRhythmText(props.plan, props.locale),
    props.plan.exerciseCount ? discoveryCount(props.plan.exerciseCount, 'exercises', props.locale) : null,
  ]
    .filter(Boolean)
    .join(' · '),
)
</script>
<template>
  <NuxtLink :to="to" class="gw-plan">
    <div class="gw-plan__media">
      <span class="gw-plan__kind">
        <GymWorkoutsIcon name="calendar" :size="12" :stroke="2.3" />
        {{ t('planTag') }}
      </span>
      <GymWorkoutsMosaic :images="plan.images.slice(0, 2)" icon="calendar" class="gw-plan__mosaic" />
    </div>
    <div class="gw-plan__body">
      <h3>{{ plan.name }}</h3>
      <p class="gw-plan__sub">{{ summary }}</p>
      <GymWorkoutsWeek :plan="plan" :locale="locale" class="gw-plan__week" />
    </div>
  </NuxtLink>
</template>
<style scoped>
.gw-plan {
  display: block;
  overflow: hidden;
  height: 100%;
  border: 1px solid var(--gw-line);
  border-radius: 22px;
  background: var(--gw-s1);
  transition:
    transform 0.2s var(--gw-ease),
    border-color 0.2s;
}
.gw-plan:active {
  transform: scale(0.98);
}
.gw-plan__media {
  position: relative;
}
.gw-plan__mosaic {
  height: 132px;
}
.gw-plan__media::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 48px;
  background: linear-gradient(180deg, transparent, var(--gw-s1));
}
.gw-plan__kind {
  position: absolute;
  z-index: 1;
  top: 12px;
  left: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 9px;
  border: 1px solid var(--gw-line-2);
  border-radius: 7px;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  font: 600 0.625rem/1 var(--gw-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.gw-plan__body {
  padding: 12px 16px 16px;
}
.gw-plan h3 {
  overflow: hidden;
  font: 600 1.25rem/1.15 var(--gw-head);
  letter-spacing: -0.02em;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gw-plan__sub {
  overflow: hidden;
  margin-top: 5px;
  color: var(--gw-muted);
  font-size: 0.84375rem;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gw-plan__week {
  margin-top: 14px;
}
@media (hover: hover) {
  .gw-plan:hover {
    border-color: rgba(255, 255, 255, 0.22);
  }
}
</style>
