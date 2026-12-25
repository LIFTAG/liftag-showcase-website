import type { SiteLocale } from './locale.ts'

export type LocalizedText = Record<SiteLocale, string>
export type LocalizedList = Record<SiteLocale, string[]>

/** Catalog muscle slugs, plus cardio. Labels come from `muscleLabel`. */
export type MuscleKey =
  | 'chest' | 'back' | 'shoulders' | 'biceps' | 'triceps' | 'forearms'
  | 'quadriceps' | 'hamstrings' | 'adductors' | 'calves' | 'glutes' | 'abs' | 'cardio'

export type TrainingGear = 'machine' | 'cable' | 'smith' | 'dumbbell' | 'barbell' | 'bodyweight' | 'cardio'

/** An exercise as the plan pages and the plan generator use it. The key is its catalog slug. */
export interface TrainingExercise {
  name: LocalizedText
  /** One sentence a beginner can act on mid-set. */
  cue: LocalizedText
  gear: TrainingGear
  /** First entry is the main muscle. */
  muscles: readonly [MuscleKey, ...MuscleKey[]]
}
