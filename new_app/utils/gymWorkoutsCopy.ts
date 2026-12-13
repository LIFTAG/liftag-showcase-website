import type { DiscoveryLocale } from '../types/discovery.ts'
import type { PlanCard, RoutineCard } from '../types/gymWorkouts.ts'
import { en, sk } from '../i18n/messages/gymWorkouts.ts'
import { discoveryCount } from './discoveryCopy.ts'
import { discoveryMuscleName } from './discoveryMuscles.ts'
import { splitSeconds, workoutMuscles, type ExerciseDose } from './gymWorkouts.ts'
import { createMessageTranslator } from './messageTranslator.ts'

export type GymWorkoutsMessage = keyof typeof en

// Discovery resolves its language per gym, so copy is addressed by an explicit
// locale instead of the route's. These translators never change language.
const translators = {
  en: createMessageTranslator('en', { en, sk }),
  sk: createMessageTranslator('sk', { en, sk }),
}

/** Pass `count` to pick a plural form. */
export function gymWorkoutsText(
  locale: DiscoveryLocale,
  key: GymWorkoutsMessage,
  params: Record<string, string | number> = {},
): string {
  return translators[locale].t(key, params)
}

/** "Chest · Back · Shoulders": the muscles a workout trains, in the author's order. */
export function musclesText(muscles: string[], locale: DiscoveryLocale, limit?: number): string {
  return workoutMuscles(muscles, limit)
    .map((muscle) => discoveryMuscleName(muscle, locale))
    .join(' · ')
}

/** "45 min", or "~45 min" with a spoken label when the figure is an estimate. */
export function workoutDuration(
  routine: Pick<RoutineCard, 'duration' | 'durationEstimated'>,
  locale: DiscoveryLocale,
): { text: string; label?: string } | null {
  if (routine.duration === null) return null
  const amount = routine.duration
  return routine.durationEstimated
    ? {
        text: gymWorkoutsText(locale, 'minutesAbout', { amount }),
        label: gymWorkoutsText(locale, 'minutesAboutLabel', { amount }),
      }
    : { text: gymWorkoutsText(locale, 'minutes', { amount }) }
}

function seconds(value: number, locale: DiscoveryLocale): string {
  const time = splitSeconds(value)
  return gymWorkoutsText(locale, time.unit === 'minutes' ? 'timeMinutes' : 'timeSeconds', { value: time.value })
}

/** "3 × 8–12" with "rest 2 min", "3 × 30 s", or just "3 sets" when nothing else is prescribed. */
export function doseText(dose: ExerciseDose, locale: DiscoveryLocale): { amount: string; rest: string | null } {
  const per = dose.duration !== null ? seconds(dose.duration, locale) : dose.reps
  return {
    amount: !per ? discoveryCount(dose.sets, 'sets', locale) : dose.sets > 1 ? `${dose.sets} × ${per}` : per,
    rest: dose.rest ? gymWorkoutsText(locale, 'restAfter', { time: seconds(dose.rest, locale) }) : null,
  }
}

/** How often a plan trains: "5× a week", "4 workouts · 5-day cycle", or just its workout count. */
export function planRhythmText(plan: Pick<PlanCard, 'rhythm' | 'days'>, locale: DiscoveryLocale): string {
  const count = plan.days.length
  if (plan.rhythm?.kind === 'weekly') return gymWorkoutsText(locale, 'perWeek', { count })
  if (plan.rhythm?.kind === 'cycle')
    return gymWorkoutsText(locale, 'cycle', { count, length: plan.rhythm.length })
  return gymWorkoutsText(locale, 'planWorkouts', { count })
}

/** Two-letter weekday labels, Monday first. */
export function weekdayInitials(locale: DiscoveryLocale): string[] {
  const format = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' })
  return Array.from({ length: 7 }, (_, day) => {
    const label = format.format(new Date(Date.UTC(2024, 0, day + 1))).slice(0, 2)
    return label.charAt(0).toLocaleUpperCase(locale) + label.slice(1)
  })
}
