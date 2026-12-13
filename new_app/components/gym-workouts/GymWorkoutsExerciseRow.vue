<script setup lang="ts">
import type { DiscoveryLocale, RoutineExercise } from '~/types/discovery'
import { catalogHasVideo } from '~/utils/catalogVideo'
import { discoveryCopy } from '~/utils/discoveryCopy'
import { exerciseDose } from '~/utils/gymWorkouts'
import { doseText } from '~/utils/gymWorkoutsCopy'
/** One line per exercise: what it is and how much of it. The video and the how-to open in a sheet. */
const props = defineProps<{ exercise: RoutineExercise; position: number; locale: DiscoveryLocale }>()
defineEmits<{ select: [] }>()
const dose = computed(() => doseText(exerciseDose(props.exercise), props.locale))
const video = computed(() => catalogHasVideo(props.exercise.videos))
</script>
<template>
  <button type="button" class="gw-ex" @click="$emit('select')">
    <span class="gw-ex__n" aria-hidden="true">{{ String(position).padStart(2, '0') }}</span>
    <span class="gw-thumb gw-ex__thumb">
      <img v-if="exercise.image" :src="exercise.image" alt="" loading="lazy" decoding="async" />
      <GymWorkoutsIcon v-else name="dumbbell" :size="24" :stroke="1.8" />
    </span>
    <span class="gw-ex__text">
      <span class="gw-ex__name">{{ exercise.name || discoveryCopy(locale).exerciseDetails }}</span>
      <span class="gw-ex__dose">
        <b>{{ dose.amount }}</b>
        <template v-if="dose.rest"> · {{ dose.rest }}</template>
      </span>
    </span>
    <span class="gw-ex__open">
      <GymWorkoutsIcon v-if="video" name="play" :size="13" solid />
      <GymWorkoutsIcon v-else name="chevron" :size="15" />
    </span>
  </button>
</template>
<style scoped>
.gw-ex {
  display: grid;
  grid-template-columns: 24px 68px minmax(0, 1fr) 36px;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px var(--gw-gutter);
  cursor: pointer;
  transition: background-color 0.15s;
}
.gw-ex:active {
  background: rgba(255, 255, 255, 0.045);
}
.gw-ex__n {
  color: var(--gw-dim);
  font: 600 0.6875rem/1 var(--gw-mono);
  letter-spacing: 0.04em;
}
.gw-ex__thumb {
  width: 68px;
  height: 68px;
  border-radius: 15px;
}
.gw-ex__text {
  display: block;
  min-width: 0;
}
.gw-ex__name {
  display: -webkit-box;
  overflow: hidden;
  font: 600 1.03125rem/1.2 var(--gw-head);
  letter-spacing: -0.015em;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.gw-ex__dose {
  display: block;
  overflow: hidden;
  margin-top: 5px;
  color: var(--gw-muted);
  font: 400 0.6875rem/1.3 var(--gw-mono);
  letter-spacing: 0.05em;
  text-transform: uppercase;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gw-ex__dose b {
  color: #fff;
  font-weight: 600;
}
.gw-ex__open {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--gw-line-2);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  transition:
    background-color 0.15s,
    color 0.15s;
}
@media (hover: hover) {
  .gw-ex:hover {
    background: rgba(255, 255, 255, 0.035);
  }
  .gw-ex:hover .gw-ex__open {
    border-color: var(--gw-lime);
    background: var(--gw-lime);
    color: var(--gw-ink);
  }
}
</style>
