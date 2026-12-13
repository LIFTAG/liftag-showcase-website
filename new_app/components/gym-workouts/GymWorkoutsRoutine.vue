<script setup lang="ts">
import type { DiscoveryLocale, RoutineExercise } from '~/types/discovery'
import type { GymWorkoutDetail } from '~/types/gymWorkouts'
import { discoveryCopy, discoveryCount } from '~/utils/discoveryCopy'
import { discoveryMuscleName } from '~/utils/discoveryMuscles'
import { publicGymHref } from '~/utils/gymAddresses'
import { workoutMuscles, type AppTarget } from '~/utils/gymWorkouts'
/** A workout as the gym's page shows it: every exercise in order, with how much of each. */
const props = defineProps<{
  detail: Extract<GymWorkoutDetail, { kind: 'routine' }>
  slug: string
  locale: DiscoveryLocale
  target: AppTarget
}>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
const copy = computed(() => discoveryCopy(props.locale))
const routine = computed(() => props.detail.routine)
const summary = computed(() => props.detail.summary)
const stats = computed(() => {
  const { exerciseCount, setCount, duration, durationEstimated } = summary.value
  return [
    { value: String(exerciseCount), label: t('labelExercises', { count: exerciseCount }) },
    ...(setCount ? [{ value: String(setCount), label: t('labelSets', { count: setCount }) }] : []),
    ...(duration !== null
      ? [{ value: `${durationEstimated ? '~' : ''}${duration}`, label: t('labelMinutes', { count: duration }) }]
      : []),
  ]
})
type Block = {
  group: (typeof routine.value.groups)[number] | null
  items: { exercise: RoutineExercise; position: number }[]
}
/** Exercises in the author's order, with the members of a superset kept together. */
const blocks = computed(() => {
  const result: Block[] = []
  routine.value.exercises.forEach((exercise, index) => {
    const item = { exercise, position: index + 1 }
    const previous = result.at(-1)
    if (exercise.groupId && previous?.group?.id === exercise.groupId) previous.items.push(item)
    else
      result.push({
        group: routine.value.groups.find((group) => group.id === exercise.groupId) ?? null,
        items: [item],
      })
  })
  return result
})
const sheet = shallowRef(false)
const selected = shallowRef(0)
function show(position: number) {
  selected.value = position - 1
  sheet.value = true
}
</script>
<template>
  <GymWorkoutsDetail
    :gym="detail.gym"
    :locale="locale"
    :title="routine.name"
    :author="summary.author"
    :description="routine.description"
    :stats="stats"
    :list-to="publicGymHref(slug, locale, 'workouts')"
    :parent="detail.plan && { to: publicGymHref(slug, locale, 'workouts', detail.plan.id), name: detail.plan.name }"
    :cta="t('trainCta')"
    :target="target"
    @install="$emit('install')"
  >
    <template #cover>
      <img v-if="summary.images[0]" :src="summary.images[0]" alt="" fetchpriority="high" decoding="async" />
      <GymWorkoutsMosaic v-else :images="[]" />
    </template>
    <template #pills>
      <span v-if="summary.difficulty" class="gw-pill">
        <GymWorkoutsLevel :difficulty="summary.difficulty" :locale="locale" labelled />
      </span>
      <span v-for="muscle in workoutMuscles(routine.muscles)" :key="muscle" class="gw-pill">
        {{ discoveryMuscleName(muscle, locale) }}
      </span>
    </template>
    <section class="gw-exlist">
      <div class="gw-exlist__head">
        <h2>{{ copy.exercises }}</h2>
        <p v-if="routine.exercises.length">{{ t('exercisesHint') }}</p>
      </div>
      <p v-if="!routine.exercises.length" class="gw-exlist__none">{{ copy.noExercises }}</p>
      <ol v-else>
        <li v-for="block in blocks" :key="block.items[0]!.exercise.id" :class="{ 'gw-superset': block.group }">
          <template v-if="block.group">
            <p class="gw-superset__head">
              {{ block.group.name || copy.superset }}
              <span v-if="block.group.rounds">· {{ discoveryCount(block.group.rounds, 'rounds', locale) }}</span>
            </p>
            <ol>
              <li v-for="item in block.items" :key="item.exercise.id">
                <GymWorkoutsExerciseRow v-bind="item" :locale="locale" @select="show(item.position)" />
              </li>
            </ol>
          </template>
          <GymWorkoutsExerciseRow v-else v-bind="block.items[0]!" :locale="locale" @select="show(block.items[0]!.position)" />
        </li>
      </ol>
    </section>
    <GymWorkoutsExercise
      v-model:open="sheet"
      v-model:index="selected"
      :exercises="routine.exercises"
      :locale="locale"
      @install="$emit('install')"
    />
  </GymWorkoutsDetail>
</template>
<style scoped>
.gw-exlist {
  margin-top: 30px;
}
.gw-exlist__head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 4px 12px;
}
.gw-exlist h2 {
  font: 600 1.375rem/1.2 var(--gw-head);
  letter-spacing: -0.02em;
}
.gw-exlist__head p,
.gw-exlist__none {
  color: var(--gw-muted);
  font-size: 0.8125rem;
}
.gw-exlist__none {
  margin-top: 12px;
}
.gw-exlist ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
/* Rows run edge to edge on a phone so the whole width is the tap target. */
.gw-exlist > ol {
  margin: 12px calc(var(--gw-gutter) * -1) 0;
}
.gw-superset {
  margin: 8px 12px;
  border: 1px solid var(--gw-lime-line);
  border-radius: 20px;
  background: linear-gradient(180deg, rgba(204, 255, 0, 0.06), rgba(204, 255, 0, 0.015));
}
.gw-superset__head {
  padding: 12px 14px 2px;
  color: var(--gw-lime);
  font: 700 0.65625rem/1.3 var(--gw-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.gw-superset__head span {
  color: rgba(204, 255, 0, 0.7);
  font-weight: 500;
}
.gw-superset :deep(.gw-ex) {
  padding-inline: 8px;
  border-radius: 14px;
}
@media (min-width: 720px) {
  .gw-exlist > ol {
    margin-inline: -12px;
  }
  .gw-exlist :deep(.gw-ex) {
    padding-inline: 12px;
    border-radius: 18px;
  }
  .gw-superset {
    margin-inline: 0;
  }
  /* Inside the outline the rows keep the same text edge as the rows around it. */
  .gw-superset :deep(.gw-ex) {
    padding-inline: 11px;
  }
}
</style>
