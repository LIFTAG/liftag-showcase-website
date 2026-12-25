import type { TrainingExerciseSlug } from '../content/training/exercises.ts'
import { kgToLb, type WeightUnit } from './oneRepMax.ts'
import { STRENGTH_STANDARDS, type ComparisonSex } from './strengthStandards.ts'

/**
 * A first working weight for sets of 8–12, from two published inputs:
 *
 * 1. Strength Level's "beginner" one-rep-max ratio for the lift (the level
 *    stronger than 5% of its users), times body weight.
 * 2. A share of that one-rep max. ACSM's novice range is 60–70%; most people
 *    who open this page have never done the lift, so the first session uses 50%
 *    and someone returning uses 65%.
 *
 * The result is a place to start testing, not a target.
 */
export const START_EXPERIENCES = ['never', 'returning'] as const
export type StartExperience = (typeof START_EXPERIENCES)[number]

const SHARE: Record<StartExperience, number> = { never: 0.5, returning: 0.65 }

type StandardId = keyof typeof STRENGTH_STANDARDS
export type LoadKind = 'stack' | 'plates' | 'dumbbell' | 'barbell'

export interface StartLift {
  exercise: TrainingExerciseSlug
  standard: StandardId
  /** Dumbbell loads are per dumbbell, plate-loaded machines exclude the sled. */
  kind: LoadKind
}

export const START_LIFTS: readonly StartLift[] = [
  { exercise: 'standard-leg-press', standard: 'sled-leg-press', kind: 'plates' },
  { exercise: 'machine-chest-press', standard: 'chest-press', kind: 'stack' },
  { exercise: 'lat-pulldown', standard: 'lat-pulldown', kind: 'stack' },
  { exercise: 'machine-seated-row', standard: 'machine-row', kind: 'stack' },
  { exercise: 'machine-shoulder-press', standard: 'machine-shoulder-press', kind: 'stack' },
  { exercise: 'machine-leg-extension', standard: 'leg-extension', kind: 'stack' },
  { exercise: 'machine-seated-leg-curl', standard: 'seated-leg-curl', kind: 'stack' },
  { exercise: 'seated-machine-hip-abduction', standard: 'hip-abduction', kind: 'stack' },
  { exercise: 'cable-triceps-pushdown', standard: 'tricep-rope-pushdown', kind: 'stack' },
  { exercise: 'standing-cable-bicep-curl', standard: 'cable-bicep-curl', kind: 'stack' },
  { exercise: 'dumbbell-goblet-squat', standard: 'goblet-squat', kind: 'dumbbell' },
  { exercise: 'dumbbell-romanian-deadlift', standard: 'dumbbell-romanian-deadlift', kind: 'dumbbell' },
  { exercise: 'flat-dumbbell-bench-press', standard: 'dumbbell-bench-press', kind: 'dumbbell' },
  { exercise: 'single-arm-dumbbell-row', standard: 'dumbbell-row', kind: 'dumbbell' },
  { exercise: 'seated-dumbbell-shoulder-press', standard: 'seated-dumbbell-shoulder-press', kind: 'dumbbell' },
  { exercise: 'standing-dumbbell-bicep-curl', standard: 'dumbbell-curl', kind: 'dumbbell' },
  { exercise: 'standing-dumbbell-lateral-raise', standard: 'dumbbell-lateral-raise', kind: 'dumbbell' },
  { exercise: 'barbell-back-squat', standard: 'squat', kind: 'barbell' },
  { exercise: 'barbell-bench-press', standard: 'bench', kind: 'barbell' },
  { exercise: 'barbell-romanian-deadlift-rdl', standard: 'romanian-deadlift', kind: 'barbell' },
]

/** Smallest load and step someone will actually find on the floor. */
const STEPS: Record<WeightUnit, Record<LoadKind, { min: number, step: number }>> = {
  kg: { stack: { min: 5, step: 5 }, plates: { min: 0, step: 5 }, dumbbell: { min: 2, step: 1 }, barbell: { min: 20, step: 2.5 } },
  lb: { stack: { min: 10, step: 10 }, plates: { min: 0, step: 10 }, dumbbell: { min: 5, step: 2.5 }, barbell: { min: 45, step: 5 } },
}

export const BODYWEIGHT_LIMITS_KG = [35, 200] as const

export interface StartWeight {
  lift: StartLift
  /** In the chosen unit, already rounded down to a load that exists. */
  weight: number
  /** The estimate is below the empty bar, so the bar itself is the wrong start. */
  belowBar: boolean
}

export function startWeight(
  lift: StartLift,
  input: { bodyweightKg: number, sex: ComparisonSex, experience: StartExperience, unit: WeightUnit },
): StartWeight {
  const ratio = STRENGTH_STANDARDS[lift.standard][input.sex][0]
  const kg = input.bodyweightKg * ratio * SHARE[input.experience]
  const value = input.unit === 'kg' ? kg : kgToLb(kg)
  const { min, step } = STEPS[input.unit][lift.kind]
  // Rounding down: a first set that is too light costs one set, too heavy costs form.
  const rounded = Math.floor(value / step + 1e-9) * step
  return {
    lift,
    weight: Math.max(min, Math.round(rounded * 100) / 100),
    belowBar: lift.kind === 'barbell' && value < min,
  }
}

export function startWeights(input: Parameters<typeof startWeight>[1]): StartWeight[] {
  return START_LIFTS.map(lift => startWeight(lift, input))
}

export function validBodyweightKg(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value)
    && value >= BODYWEIGHT_LIMITS_KG[0] && value <= BODYWEIGHT_LIMITS_KG[1]
}
