<script setup lang="ts">
import { NuxtLink } from '#components'
import type { DiscoveryLocale } from '~/types/discovery'
import type { GymWorkoutDetail, PlanDay } from '~/types/gymWorkouts'
import { discoveryCount } from '~/utils/discoveryCopy'
import { publicGymHref } from '~/utils/gymAddresses'
import { planTrainingSlots, type AppTarget } from '~/utils/gymWorkouts'
import { musclesText, weekdayInitials } from '~/utils/gymWorkoutsCopy'
/** A plan as the gym's page shows it: how its week or rotation runs, one workout a row. */
const props = defineProps<{
  detail: Extract<GymWorkoutDetail, { kind: 'plan' }>
  slug: string
  locale: DiscoveryLocale
  target: AppTarget
}>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
const plan = computed(() => props.detail.plan)
const weekly = computed(() => plan.value.rhythm?.kind === 'weekly')
const stats = computed(() => {
  const workouts = plan.value.days.length
  const rhythm = plan.value.rhythm
  const exercises = plan.value.exerciseCount
  return [
    weekly.value
      ? { value: `${workouts}×`, label: t('labelPerWeek') }
      : { value: String(workouts), label: t('labelWorkouts', { count: workouts }) },
    ...(exercises ? [{ value: String(exercises), label: t('labelExercises', { count: exercises }) }] : []),
    ...(rhythm?.kind === 'weekly'
      ? [7 - planTrainingSlots(plan.value).size].map((rest) => ({
          value: String(rest),
          label: t('labelRestDays', { count: rest }),
        }))
      : rhythm
        ? [{ value: String(rhythm.length), label: t('labelCycleDays', { count: rhythm.length }) }]
        : []),
  ]
})
const heading = computed(() =>
  t(weekly.value ? 'scheduleWeekly' : plan.value.rhythm ? 'scheduleCycle' : 'scheduleList'),
)
const weekdays = computed(() => weekdayInitials(props.locale))
/** The weekday in a weekly plan, otherwise the workout's place in the order. */
const slotLabel = (day: PlanDay, index: number) =>
  weekly.value ? weekdays.value[day.slot]! : String(index + 1)
const summary = (day: PlanDay) =>
  [
    day.exerciseCount ? discoveryCount(day.exerciseCount, 'exercises', props.locale) : null,
    musclesText(day.muscles, props.locale, 3) || null,
  ]
    .filter(Boolean)
    .join(' · ')
</script>
<template>
  <GymWorkoutsDetail
    :gym="detail.gym"
    :locale="locale"
    :title="plan.name"
    :author="plan.author"
    :description="plan.description"
    :stats="stats"
    :list-to="publicGymHref(slug, locale, 'workouts')"
    :cta="t('planCta')"
    :target="target"
    @install="$emit('install')"
  >
    <template #cover><GymWorkoutsMosaic :images="plan.images" eager /></template>
    <template v-if="plan.difficulty" #pills>
      <span class="gw-pill">
        <GymWorkoutsLevel :difficulty="plan.difficulty" :locale="locale" labelled />
      </span>
    </template>
    <section v-if="plan.days.length" class="gw-sched">
      <h2>{{ heading }}</h2>
      <GymWorkoutsWeek :plan="plan" :locale="locale" large class="gw-sched__week" />
      <ol>
        <li v-for="(day, index) in plan.days" :key="`${day.slot}:${day.routineId}`">
          <component
            :is="day.viewable ? NuxtLink : 'div'"
            :to="day.viewable ? publicGymHref(slug, locale, 'workouts', day.routineId) : undefined"
            class="gw-day"
            :class="{ 'gw-day--link': day.viewable }"
          >
            <span class="gw-day__slot" aria-hidden="true">{{ slotLabel(day, index) }}</span>
            <span class="gw-day__text">
              <b>{{ day.name }}</b>
              <span v-if="summary(day)">{{ summary(day) }}</span>
            </span>
            <GymWorkoutsIcon v-if="day.viewable" name="chevron" class="gw-day__go" />
            <!-- A private workout of a public plan: its name is part of the plan, its content is the author's. -->
            <span v-else class="gw-day__app">
              <GymWorkoutsIcon name="lock" :size="11" :stroke="2.4" />
              {{ t('dayInApp') }}
            </span>
          </component>
        </li>
      </ol>
    </section>
  </GymWorkoutsDetail>
</template>
<style scoped>
.gw-sched {
  margin-top: 30px;
}
.gw-sched h2 {
  font: 600 1.375rem/1.2 var(--gw-head);
  letter-spacing: -0.02em;
}
.gw-sched__week {
  margin-top: 14px;
}
.gw-sched ol {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}
.gw-day {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr) auto;
  align-items: center;
  gap: 14px;
  padding: 14px 0;
  border-top: 1px solid var(--gw-line);
}
.gw-day__slot {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--gw-lime);
  color: var(--gw-ink);
  font: 700 0.75rem/1 var(--gw-mono);
}
.gw-day__text {
  display: block;
  min-width: 0;
}
.gw-day__text b {
  display: block;
  font: 600 1.03125rem/1.2 var(--gw-head);
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.gw-day__text span {
  display: block;
  margin-top: 3px;
  color: var(--gw-muted);
  font-size: 0.8125rem;
  line-height: 1.35;
}
.gw-day__go {
  opacity: 0.35;
}
.gw-day__app {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 8px;
  border: 1px solid var(--gw-line-2);
  border-radius: 8px;
  color: var(--gw-dim);
  font: 600 0.59375rem/1.2 var(--gw-mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
  white-space: nowrap;
}
@media (hover: hover) {
  .gw-day--link:hover .gw-day__go {
    opacity: 0.85;
  }
  .gw-day--link:hover b {
    color: var(--gw-lime);
  }
}
</style>
