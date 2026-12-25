import { TRAINING_EXERCISES, type TrainingExerciseSlug } from '../content/training/exercises.ts'
import type { PlanSlot } from '../content/workoutPlans/types.ts'
import type { SiteLocale } from '../types/locale.ts'
import { formatRest, formatSets, muscleLabel } from './trainingFormat.ts'

export function exercisePhoto(slug: string): string {
  return `/assets/exercises/${slug}-320.webp`
}

export function exerciseView(slug: TrainingExerciseSlug, locale: SiteLocale) {
  const exercise = TRAINING_EXERCISES[slug]
  return {
    slug,
    name: exercise.name[locale],
    cue: exercise.cue[locale],
    gear: exercise.gear,
    muscles: exercise.muscles.map(muscle => muscleLabel(muscle, locale)).join(', '),
    photo: exercisePhoto(slug),
    path: `/exercises/${slug}`,
  }
}

export function slotView(slot: Pick<PlanSlot, 'exercise' | 'sets' | 'reps' | 'unit' | 'swaps'> & { restSeconds?: number }, locale: SiteLocale) {
  return {
    ...exerciseView(slot.exercise, locale),
    dose: formatSets(slot, locale),
    rest: slot.restSeconds === undefined ? '' : formatRest(slot.restSeconds),
    swaps: (slot.swaps ?? []).map(swap => ({ name: TRAINING_EXERCISES[swap].name[locale], path: `/exercises/${swap}` })),
  }
}
export type SlotView = ReturnType<typeof slotView>
