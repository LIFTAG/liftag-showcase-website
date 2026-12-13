<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { RoutineCard } from '~/types/gymWorkouts'
import { discoveryCount } from '~/utils/discoveryCopy'
import { musclesText, workoutDuration } from '~/utils/gymWorkoutsCopy'
/** The gym's first pick, large enough to be the obvious first tap for someone new. */
const props = defineProps<{ workout: RoutineCard; to: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const duration = computed(() => workoutDuration(props.workout, props.locale))
</script>
<template>
  <NuxtLink :to="to" class="gw-feat">
    <GymWorkoutsMosaic :images="workout.images" numbered eager class="gw-feat__media" />
    <div class="gw-feat__body">
      <h3>{{ workout.name }}</h3>
      <p v-if="workout.muscles.length" class="gw-muscles">{{ musclesText(workout.muscles, locale, 4) }}</p>
      <div class="gw-meta">
        <GymWorkoutsLevel v-if="workout.difficulty" :difficulty="workout.difficulty" :locale="locale" labelled />
        <span>
          <GymWorkoutsIcon name="list" :size="13" />
          {{ discoveryCount(workout.exerciseCount, 'exercises', locale) }}
        </span>
        <span v-if="duration" :aria-label="duration.label">
          <GymWorkoutsIcon name="clock" :size="13" />
          {{ duration.text }}
        </span>
      </div>
      <div v-if="workout.author.name" class="gw-feat__foot">
        <GymWorkoutsAuthor :author="workout.author" :locale="locale" />
      </div>
      <span class="gw-btn gw-btn--white gw-feat__go">
        {{ t('viewWorkout') }}
        <GymWorkoutsIcon name="arrow" :stroke="2.4" />
      </span>
    </div>
  </NuxtLink>
</template>
<style scoped>
.gw-feat {
  display: block;
  overflow: hidden;
  border: 1px solid var(--gw-line-2);
  border-radius: 26px;
  background: linear-gradient(180deg, #0d0d0d, #080808);
  transition:
    transform 0.2s var(--gw-ease),
    border-color 0.2s;
}
.gw-feat:active {
  transform: scale(0.985);
}
.gw-feat__media {
  height: 214px;
}
/* The photos melt into the card instead of ending on a hard edge. */
.gw-feat__media::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 56px;
  background: linear-gradient(180deg, transparent, #0c0c0c);
  pointer-events: none;
}
.gw-feat__body {
  padding: 16px 18px 18px;
}
.gw-feat h3 {
  font: 600 1.6875rem/1.08 var(--gw-head);
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.gw-feat .gw-muscles {
  margin-top: 7px;
}
.gw-feat .gw-meta {
  margin-top: 12px;
}
.gw-feat__foot {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid var(--gw-line);
}
.gw-feat__go {
  margin-top: 16px;
}
@media (hover: hover) {
  .gw-feat:hover {
    border-color: rgba(255, 255, 255, 0.26);
  }
}
@media (min-width: 720px) {
  .gw-feat {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr);
  }
  .gw-feat__media {
    height: auto;
    min-height: 320px;
  }
  .gw-feat__media::after {
    inset: 0 0 0 auto;
    width: 72px;
    height: auto;
    background: linear-gradient(90deg, transparent, #0b0b0b);
  }
  .gw-feat__body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 28px 28px 28px 20px;
  }
  .gw-feat h3 {
    font-size: 2rem;
  }
  .gw-feat__go {
    margin-top: 22px;
  }
}
</style>
