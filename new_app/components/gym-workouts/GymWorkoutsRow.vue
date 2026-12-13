<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { RoutineCard } from '~/types/gymWorkouts'
import { discoveryCount } from '~/utils/discoveryCopy'
import { musclesText, workoutDuration } from '~/utils/gymWorkoutsCopy'
const props = defineProps<{ workout: RoutineCard; to: string; locale: DiscoveryLocale }>()
const duration = computed(() => workoutDuration(props.workout, props.locale))
</script>
<template>
  <NuxtLink :to="to" class="gw-row">
    <span class="gw-thumb gw-row__thumb">
      <img v-if="workout.images[0]" :src="workout.images[0]" alt="" loading="lazy" decoding="async" />
      <GymWorkoutsIcon v-else name="dumbbell" :size="26" :stroke="1.8" />
    </span>
    <div class="gw-row__text">
      <h3>{{ workout.name }}</h3>
      <p v-if="workout.muscles.length" class="gw-muscles">{{ musclesText(workout.muscles, locale, 3) }}</p>
      <div class="gw-meta">
        <span>{{ discoveryCount(workout.exerciseCount, 'exercises', locale) }}</span>
        <span v-if="duration" :aria-label="duration.label">{{ duration.text }}</span>
        <GymWorkoutsLevel v-if="workout.difficulty" :difficulty="workout.difficulty" :locale="locale" />
      </div>
    </div>
    <GymWorkoutsIcon name="chevron" class="gw-row__go" />
  </NuxtLink>
</template>
<style scoped>
.gw-row {
  position: relative;
  display: grid;
  grid-template-columns: 88px minmax(0, 1fr) 18px;
  align-items: center;
  gap: 14px;
  padding: 12px var(--gw-gutter);
  transition: background-color 0.15s;
}
.gw-row:active {
  background: rgba(255, 255, 255, 0.045);
}
.gw-row__thumb {
  width: 88px;
  height: 88px;
  border-radius: 18px;
}
.gw-row__text {
  min-width: 0;
}
.gw-row h3 {
  display: -webkit-box;
  overflow: hidden;
  font: 600 1.125rem/1.18 var(--gw-head);
  letter-spacing: -0.02em;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.gw-row .gw-muscles {
  overflow: hidden;
  margin-top: 4px;
  font-size: 0.84375rem;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gw-row .gw-meta {
  gap: 4px 10px;
  margin-top: 8px;
  font-size: 0.65625rem;
}
.gw-row__go {
  opacity: 0.35;
  transition:
    opacity 0.15s,
    transform 0.2s var(--gw-ease);
}
@media (hover: hover) {
  .gw-row:hover {
    background: rgba(255, 255, 255, 0.035);
  }
  .gw-row:hover .gw-row__go {
    opacity: 0.8;
    transform: translateX(3px);
  }
}
</style>
