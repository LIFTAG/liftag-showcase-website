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
    <div class="gw-plan__media" :data-count="Math.min(plan.images.length, 2)">
      <span class="gw-plan__kind">
        <GymWorkoutsIcon name="calendar" :size="12" :stroke="2.3" />
        {{ t('planTag') }}
      </span>
      <div v-for="image in plan.images.slice(0, 2)" :key="image">
        <img :src="image" alt="" loading="lazy" decoding="async" />
      </div>
      <GymWorkoutsIcon v-if="!plan.images.length" name="calendar" :size="34" :stroke="1.5" class="gw-plan__empty" />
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
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  height: 132px;
  background: #000;
}
.gw-plan__media[data-count='1'] {
  grid-template-columns: 1fr;
}
.gw-plan__media[data-count='0'] {
  place-items: center;
  grid-template-columns: 1fr;
  background:
    radial-gradient(80% 100% at 50% 0%, rgba(204, 255, 0, 0.09), transparent 70%),
    #070707;
}
.gw-plan__media > div {
  position: relative;
  overflow: hidden;
}
.gw-plan__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.gw-plan__media::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 48px;
  background: linear-gradient(180deg, transparent, var(--gw-s1));
}
.gw-plan__empty {
  color: rgba(255, 255, 255, 0.2);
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
