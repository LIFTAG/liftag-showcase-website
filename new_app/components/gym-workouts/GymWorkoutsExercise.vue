<script setup lang="ts">
import type { DiscoveryLocale, RoutineExercise } from '~/types/discovery'
import { preferredCatalogVideoUrl } from '~/utils/catalogVideo'
import { discoveryCopy } from '~/utils/discoveryCopy'
import { exerciseDose } from '~/utils/gymWorkouts'
import { doseText } from '~/utils/gymWorkoutsCopy'
/**
 * One exercise of a workout: its video, what to do and how much. The visitor
 * steps through the whole workout without leaving the sheet.
 */
const open = defineModel<boolean>('open', { required: true })
const index = defineModel<number>('index', { required: true })
const props = defineProps<{ exercises: RoutineExercise[]; locale: DiscoveryLocale }>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
const sheet = useTemplateRef<{ scrollToTop: () => void }>('sheet')
const exercise = computed(() => props.exercises[index.value])
const last = computed(() => index.value >= props.exercises.length - 1)
const video = computed(() =>
  exercise.value ? preferredCatalogVideoUrl(exercise.value.videos, props.locale) : null,
)
const dose = computed(() => (exercise.value ? doseText(exerciseDose(exercise.value), props.locale) : null))
const howTo = computed(() => exercise.value?.instructions ?? exercise.value?.description ?? null)
const name = computed(() => exercise.value?.name || discoveryCopy(props.locale).exerciseDetails)
const pad = (value: number) => String(value).padStart(2, '0')
// The poster stays until the visitor asks for the video, so opening a sheet loads no player.
const playing = shallowRef(false)
watch([index, open], () => {
  playing.value = false
  sheet.value?.scrollToTop()
})
function next() {
  if (last.value) open.value = false
  else index.value += 1
}
</script>
<template>
  <GymWorkoutsSheet ref="sheet" v-model:open="open" :label="name" :locale="locale">
    <template #top>
      <p class="gw-exs__count" :aria-label="t('exerciseOf', { current: index + 1, total: exercises.length })">
        <b>{{ pad(index + 1) }}</b> / {{ pad(exercises.length) }}
      </p>
    </template>
    <div v-if="exercise" :key="exercise.id" class="gw-exs">
      <div class="gw-exs__media">
        <DiscoveryVideo
          v-if="playing && video"
          :src="video"
          :poster="exercise.image"
          :title="name"
          :locale="locale"
          autoplay
        />
        <template v-else>
          <img v-if="exercise.image" :src="exercise.image" alt="" decoding="async" />
          <button v-if="video" type="button" class="gw-exs__play" :aria-label="t('playVideo')" @click="playing = true">
            <span><GymWorkoutsIcon name="play" :size="26" solid /></span>
          </button>
          <span v-else class="gw-exs__soon">{{ t('noVideo') }}</span>
        </template>
      </div>
      <h2>{{ name }}</h2>
      <div v-if="dose" class="gw-exs__dose">
        <span class="gw-pill">{{ dose.amount }}</span>
        <span v-if="dose.rest" class="gw-pill">{{ dose.rest }}</span>
      </div>
      <p v-if="exercise.notes" class="gw-exs__notes">{{ exercise.notes }}</p>
      <template v-if="howTo">
        <h3>{{ t('howTo') }}</h3>
        <p class="gw-exs__how">{{ howTo }}</p>
      </template>
      <button type="button" class="gw-exs__app" @click="$emit('install')">
        {{ t('logInApp') }}
        <GymWorkoutsIcon name="external" :size="12" :stroke="2.4" />
      </button>
    </div>
    <template #foot>
      <div class="gw-exs__nav">
        <button
          type="button"
          class="gw-exs__prev"
          :disabled="index === 0"
          :aria-label="t('previousExercise')"
          @click="index -= 1"
        >
          <GymWorkoutsIcon name="back" :size="20" :stroke="2.3" />
        </button>
        <button type="button" class="gw-exs__next" @click="next">
          {{ last ? t('backToWorkout') : t('nextExercise') }}
          <GymWorkoutsIcon v-if="!last" name="arrow" :stroke="2.4" />
        </button>
      </div>
    </template>
  </GymWorkoutsSheet>
</template>
<style scoped>
.gw-exs__count {
  color: var(--gw-muted);
  font: 500 0.71875rem/1 var(--gw-mono);
  letter-spacing: 0.1em;
}
.gw-exs__count b {
  color: #fff;
  font-weight: 600;
}
.gw-exs {
  animation: gw-rise 0.35s var(--gw-ease) backwards;
}
.gw-exs__media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 9;
  border: 1px solid var(--gw-line);
  border-radius: 20px;
  background: #000;
}
.gw-exs__media > img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
/* The shared player sets its own frame; inside the sheet it fills this one. */
.gw-exs__media :deep(.d-video) {
  width: 100%;
  height: 100%;
  max-height: none;
  aspect-ratio: auto;
  border-radius: 0;
  background: #000;
}
.gw-exs__media :deep(.d-empty) {
  min-height: 100%;
  padding: 16px;
  font-size: 0.875rem;
}
.gw-exs__play {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  width: 100%;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.25), transparent);
  cursor: pointer;
}
.gw-exs__play span {
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  border-radius: 50%;
  background: var(--gw-lime);
  color: var(--gw-ink);
  box-shadow:
    0 0 0 10px rgba(204, 255, 0, 0.16),
    0 14px 40px rgba(0, 0, 0, 0.6);
  transition: transform 0.2s var(--gw-ease);
}
.gw-exs__play:active span {
  transform: scale(0.94);
}
.gw-exs__soon {
  position: absolute;
  bottom: 12px;
  left: 12px;
  padding: 5px 8px;
  border-radius: 7px;
  background: rgba(0, 0, 0, 0.6);
  color: rgba(255, 255, 255, 0.8);
  font: 500 0.625rem/1.2 var(--gw-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.gw-exs h2 {
  margin-top: 18px;
  font: 600 1.5625rem/1.1 var(--gw-head);
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.gw-exs__dose {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 14px;
}
.gw-exs__dose .gw-pill {
  font: 500 0.75rem/1.2 var(--gw-mono);
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.gw-exs__notes {
  margin-top: 16px;
  padding-left: 12px;
  border-left: 2px solid var(--gw-lime-line);
  color: var(--gw-text-2);
  font-size: 0.90625rem;
  line-height: 1.5;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.gw-exs h3 {
  margin: 20px 0 6px;
  color: var(--gw-muted);
  font: 600 0.65625rem/1.3 var(--gw-mono);
  letter-spacing: 0.11em;
  text-transform: uppercase;
}
.gw-exs__how {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9375rem;
  line-height: 1.55;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.gw-exs__app {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  margin-top: 10px;
  color: var(--gw-lime);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
}
.gw-exs__nav {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 10px;
}
.gw-exs__prev,
.gw-exs__next {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 52px;
  border: 1px solid var(--gw-line-2);
  border-radius: 16px;
  font-size: 0.9375rem;
  font-weight: 600;
  cursor: pointer;
}
.gw-exs__next {
  border-color: #fff;
  background: #fff;
  color: var(--gw-ink);
}
.gw-exs__prev:disabled {
  opacity: 0.3;
}
.gw-exs__next:active {
  filter: brightness(0.92);
}
@media (hover: hover) {
  .gw-exs__play:hover span {
    transform: scale(1.06);
  }
  .gw-exs__prev:not(:disabled):hover {
    background: rgba(255, 255, 255, 0.07);
  }
}
</style>
