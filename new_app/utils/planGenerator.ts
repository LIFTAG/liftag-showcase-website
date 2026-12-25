import type { PlanSlot } from '../content/workoutPlans/types.ts'
import type { TrainingExerciseSlug } from '../content/training/exercises.ts'
import { TRAINING_EXERCISES } from '../content/training/exercises.ts'
import type { MuscleKey } from '../types/training.ts'

/**
 * Rule-based workout plan generator. Same answers always give the same plan, so
 * a shared link opens the plan the sender saw. Evidence behind the numbers is
 * listed on the page (`content/tools/planGenerator.ts`).
 */
export const PLAN_GOALS = ['start', 'muscle', 'strength', 'fat-loss'] as const
export const PLAN_LEVELS = ['new', 'returning', 'experienced'] as const
export const PLAN_GEARS = ['machines', 'gym', 'dumbbells', 'bodyweight'] as const
export const PLAN_DAYS = [2, 3, 4, 5] as const
export const PLAN_MINUTES = [30, 45, 60] as const
export const PLAN_FOCUSES = ['balanced', 'glutes', 'upper'] as const

export type PlanGoal = (typeof PLAN_GOALS)[number]
export type PlanLevel = (typeof PLAN_LEVELS)[number]
export type PlanGear = (typeof PLAN_GEARS)[number]
export type PlanDayCount = (typeof PLAN_DAYS)[number]
export type PlanMinutes = (typeof PLAN_MINUTES)[number]
export type PlanFocus = (typeof PLAN_FOCUSES)[number]

export interface PlanAnswers {
  goal: PlanGoal
  level: PlanLevel
  gear: PlanGear
  days: PlanDayCount
  minutes: PlanMinutes
  focus: PlanFocus
}

export const DEFAULT_ANSWERS: PlanAnswers = {
  goal: 'start', level: 'new', gear: 'machines', days: 3, minutes: 45, focus: 'balanced',
}

export type PlanDayKey =
  | 'full-a' | 'full-b' | 'full-c'
  | 'upper-a' | 'lower-a' | 'upper-b' | 'lower-b'
  | 'push' | 'pull' | 'legs' | 'upper' | 'lower'

type Pattern =
  | 'squat' | 'hinge' | 'lunge' | 'quads' | 'hamstrings' | 'glutes' | 'abduction' | 'calves'
  | 'press' | 'incline' | 'chest' | 'overhead' | 'side-delt' | 'rear-delt'
  | 'pulldown' | 'row' | 'biceps' | 'triceps' | 'core'

/** Big lifts come first in a session and get more rest. */
const COMPOUNDS = new Set<Pattern>(['squat', 'hinge', 'lunge', 'press', 'incline', 'overhead', 'pulldown', 'row', 'glutes'])

/** Taught by a person or practised light first, so a first plan leaves them out. */
const NOT_FOR_NEW = new Set<TrainingExerciseSlug>([
  'barbell-back-squat', 'barbell-bench-press', 'barbell-bent-over-row', 'barbell-romanian-deadlift-rdl',
  'conventional-deadlift', 'standing-barbell-overhead-press', 'barbell-hip-thrust', 'barbell-curl',
  'machine-hack-squat', 'smith-machine-squat', 'dumbbell-bulgarian-split-squat', 'pull-up', 'pike-push-up',
  'hanging-knee-raise', 'bench-triceps-dip', 'push-up', 'hamstring-walkout',
])

/** Best choice first. The generator rotates through the list so days differ. */
const CANDIDATES: Record<PlanGear, Record<Pattern, readonly TrainingExerciseSlug[]>> = {
  machines: {
    'squat': ['standard-leg-press', 'seated-leg-press', 'machine-hack-squat'],
    'hinge': ['back-extension-hyperextension', 'cable-pull-through'],
    'lunge': ['machine-leg-extension', 'seated-leg-press'],
    'quads': ['machine-leg-extension'],
    'hamstrings': ['machine-seated-leg-curl', 'machine-lying-leg-curl'],
    'glutes': ['machine-hip-thrust', 'cable-glute-kickback'],
    'abduction': ['seated-machine-hip-abduction'],
    'calves': ['machine-standing-calf-raise', 'seated-calf-raise'],
    'press': ['machine-chest-press', 'pec-deck-flys'],
    'incline': ['machine-incline-chest-press', 'machine-chest-press'],
    'chest': ['pec-deck-flys'],
    'overhead': ['machine-shoulder-press'],
    'side-delt': ['machine-lateral-raise'],
    'rear-delt': ['machine-rear-delt-fly', 'shoulder-facepulls'],
    'pulldown': ['lat-pulldown', 'assisted-pull-up'],
    'row': ['machine-seated-row', 'seated-cable-row'],
    'biceps': ['machine-preacher-curl', 'standing-cable-bicep-curl'],
    'triceps': ['cable-triceps-pushdown', 'machine-dip'],
    'core': ['machine-ab-crunch', 'cable-pallof-press', 'kneeling-cable-crunch'],
  },
  gym: {
    'squat': ['barbell-back-squat', 'standard-leg-press', 'dumbbell-goblet-squat'],
    'hinge': ['barbell-romanian-deadlift-rdl', 'conventional-deadlift', 'dumbbell-romanian-deadlift', 'back-extension-hyperextension'],
    'lunge': ['dumbbell-reverse-lunge', 'dumbbell-step-up', 'dumbbell-bulgarian-split-squat'],
    'quads': ['machine-leg-extension'],
    'hamstrings': ['machine-seated-leg-curl', 'machine-lying-leg-curl'],
    'glutes': ['barbell-hip-thrust', 'machine-hip-thrust', 'cable-glute-kickback'],
    'abduction': ['seated-machine-hip-abduction'],
    'calves': ['machine-standing-calf-raise', 'seated-calf-raise'],
    'press': ['barbell-bench-press', 'flat-dumbbell-bench-press', 'machine-chest-press'],
    'incline': ['incline-dumbbell-press', 'machine-incline-chest-press'],
    'chest': ['pec-deck-flys'],
    'overhead': ['standing-barbell-overhead-press', 'seated-dumbbell-shoulder-press', 'machine-shoulder-press'],
    'side-delt': ['standing-dumbbell-lateral-raise', 'machine-lateral-raise'],
    'rear-delt': ['shoulder-facepulls', 'machine-rear-delt-fly'],
    'pulldown': ['lat-pulldown', 'pull-up', 'assisted-pull-up'],
    'row': ['barbell-bent-over-row', 'seated-cable-row', 'single-arm-dumbbell-row', 'machine-seated-row'],
    'biceps': ['standing-dumbbell-bicep-curl', 'barbell-curl', 'standing-cable-bicep-curl'],
    'triceps': ['cable-triceps-pushdown', 'seated-overhead-dumbbell-triceps-extension'],
    'core': ['plank', 'kneeling-cable-crunch', 'hanging-knee-raise', 'cable-pallof-press'],
  },
  dumbbells: {
    'squat': ['dumbbell-goblet-squat', 'dumbbell-step-up'],
    'hinge': ['dumbbell-romanian-deadlift', 'single-leg-glute-bridge'],
    'lunge': ['dumbbell-reverse-lunge', 'dumbbell-bulgarian-split-squat', 'dumbbell-step-up'],
    'quads': ['dumbbell-step-up', 'dumbbell-goblet-squat'],
    'hamstrings': ['hamstring-walkout', 'glute-bridge'],
    'glutes': ['single-leg-glute-bridge', 'glute-bridge'],
    'abduction': ['single-leg-glute-bridge'],
    'calves': ['standing-dumbbell-calf-raise'],
    'press': ['flat-dumbbell-bench-press', 'dumbbell-floor-press'],
    'incline': ['incline-dumbbell-press', 'dumbbell-floor-press'],
    'chest': ['dumbbell-floor-press', 'incline-push-up'],
    'overhead': ['seated-dumbbell-shoulder-press'],
    'side-delt': ['standing-dumbbell-lateral-raise'],
    'rear-delt': ['bent-over-dumbbell-reverse-fly'],
    'pulldown': ['single-arm-dumbbell-row'],
    'row': ['single-arm-dumbbell-row'],
    'biceps': ['standing-dumbbell-bicep-curl', 'hammer-curls'],
    'triceps': ['seated-overhead-dumbbell-triceps-extension'],
    'core': ['dead-bug', 'plank', 'side-plank'],
  },
  bodyweight: {
    'squat': ['bodyweight-squat'],
    'hinge': ['glute-bridge', 'single-leg-glute-bridge'],
    'lunge': ['bodyweight-reverse-lunge'],
    'quads': ['bodyweight-reverse-lunge'],
    'hamstrings': ['hamstring-walkout', 'glute-bridge'],
    'glutes': ['single-leg-glute-bridge', 'glute-bridge'],
    'abduction': ['single-leg-glute-bridge'],
    'calves': ['bodyweight-calf-raise'],
    'press': ['push-up', 'incline-push-up'],
    'incline': ['incline-push-up', 'push-up'],
    'chest': ['incline-push-up'],
    'overhead': ['pike-push-up'],
    'side-delt': ['pike-push-up'],
    'rear-delt': ['superman'],
    'pulldown': ['pull-up', 'inverted-row'],
    'row': ['inverted-row'],
    'biceps': ['inverted-row'],
    'triceps': ['bench-triceps-dip'],
    'core': ['plank', 'dead-bug', 'side-plank'],
  },
}

/** Ordered by priority: short sessions keep the top of the list. */
const DAY_PATTERNS: Record<PlanDayKey, readonly Pattern[]> = {
  'full-a': ['squat', 'press', 'pulldown', 'hamstrings', 'overhead', 'core', 'biceps', 'calves'],
  'full-b': ['hinge', 'row', 'incline', 'lunge', 'glutes', 'core', 'triceps', 'side-delt'],
  'full-c': ['squat', 'overhead', 'row', 'press', 'hamstrings', 'core', 'rear-delt', 'biceps'],
  'upper-a': ['press', 'row', 'overhead', 'pulldown', 'triceps', 'biceps', 'side-delt', 'core'],
  'lower-a': ['squat', 'hinge', 'lunge', 'hamstrings', 'calves', 'core', 'abduction'],
  'upper-b': ['pulldown', 'incline', 'row', 'side-delt', 'chest', 'biceps', 'triceps', 'rear-delt'],
  'lower-b': ['glutes', 'squat', 'hamstrings', 'quads', 'calves', 'core', 'abduction'],
  'push': ['press', 'overhead', 'incline', 'side-delt', 'triceps', 'chest', 'core'],
  'pull': ['pulldown', 'row', 'rear-delt', 'biceps', 'row', 'core', 'biceps'],
  'legs': ['squat', 'hinge', 'lunge', 'hamstrings', 'calves', 'core', 'abduction'],
  'upper': ['row', 'incline', 'pulldown', 'overhead', 'biceps', 'triceps', 'rear-delt'],
  'lower': ['glutes', 'squat', 'hamstrings', 'quads', 'calves', 'core', 'abduction'],
}

/** The machine version of a hinge trains mostly the lower back, so day B opens with a leg press instead. */
const MACHINE_FULL_B: readonly Pattern[] = ['squat', 'row', 'incline', 'hinge', 'glutes', 'core', 'triceps', 'side-delt']

const GLUTE_PATTERNS: readonly Pattern[] = ['glutes', 'abduction']
const UPPER_PATTERNS: readonly Pattern[] = ['side-delt', 'rear-delt', 'biceps', 'triceps']

const DAY_KEYS: Record<PlanDayCount, readonly PlanDayKey[]> = {
  2: ['full-a', 'full-b'],
  3: ['full-a', 'full-b', 'full-c'],
  4: ['upper-a', 'lower-a', 'upper-b', 'lower-b'],
  5: ['push', 'pull', 'legs', 'upper', 'lower'],
}

/** Someone new repeats two sessions, so there are fewer stations to learn. */
const ALTERNATING_KEYS: readonly PlanDayKey[] = ['full-a', 'full-b']
/** Five sessions a week can wait until training is a routine. */
const MAX_DAYS_FOR_NEW = 4

const MAX_EXERCISES: Record<PlanMinutes, number> = { 30: 5, 45: 7, 60: 8 }
const MAX_EXERCISES_FOR_NEW = 6

/** Monday to Sunday; numbers index into the plan's days, null is rest. */
const WEEKS: Record<PlanDayCount, readonly (number | null)[]> = {
  2: [0, null, null, 1, null, null, null],
  3: [0, null, 1, null, 2, null, null],
  4: [0, 1, null, 2, 3, null, null],
  5: [0, 1, 2, null, 3, 4, null],
}

export interface GeneratedDay {
  key: PlanDayKey
  slots: PlanSlot[]
  /** Warm-up, work, rest and moving between stations. */
  minutes: number
}

export interface GeneratedPlan {
  answers: PlanAnswers
  days: GeneratedDay[]
  /** Two sessions take turns across three days: A B A, then B A B. */
  alternating: boolean
  week: readonly (number | null)[]
  /** Hard sets a week, counted for each exercise's main muscle only. */
  weeklySets: { muscle: MuscleKey, sets: number }[]
  /** Reps to leave in the tank on every set. */
  repsInReserve: readonly [number, number]
}

const WARM_UP_MINUTES = 6
const CHANGEOVER_SECONDS = 60
const TIMED = new Set<TrainingExerciseSlug>(['plank', 'side-plank'])
const PER_SIDE = new Set<TrainingExerciseSlug>([
  'dumbbell-reverse-lunge', 'dumbbell-step-up', 'dumbbell-bulgarian-split-squat', 'bodyweight-reverse-lunge',
  'single-leg-glute-bridge', 'single-arm-dumbbell-row', 'cable-glute-kickback', 'cable-pallof-press', 'dead-bug', 'side-plank',
])

function patternsFor(key: PlanDayKey, answers: PlanAnswers): Pattern[] {
  const base = [...(key === 'full-b' && answers.gear === 'machines' ? MACHINE_FULL_B : DAY_PATTERNS[key])]
  const upperOnly = key.startsWith('upper') || key === 'push' || key === 'pull'
  if (answers.focus === 'glutes' && !upperOnly) {
    // Full-body days keep their legs, push and pull first, so a short session still trains everything.
    const lead = base.slice(0, key.startsWith('full') ? 3 : 1)
    const rest = base.slice(lead.length).filter(pattern => !GLUTE_PATTERNS.includes(pattern))
    return [...lead, ...GLUTE_PATTERNS.filter(pattern => !lead.includes(pattern)), ...rest]
  }
  if (answers.focus === 'upper' && !upperOnly) {
    const extra = UPPER_PATTERNS.filter(pattern => !base.includes(pattern)).slice(0, 1)
    // Half an hour has room for three or four exercises, so the extra one follows the big lifts.
    const position = answers.minutes === 30 ? 3 : 5
    return [...base.slice(0, position), ...extra, ...base.slice(position)]
  }
  return base
}

export function candidatesFor(pattern: string, answers: Pick<PlanAnswers, 'gear' | 'level'>): TrainingExerciseSlug[] {
  const all = CANDIDATES[answers.gear][pattern as Pattern]
  if (answers.level !== 'new') return [...all]
  const suited = all.filter(slug => !NOT_FOR_NEW.has(slug))
  return suited.length ? suited : []
}

function prescription(pattern: Pattern, exercise: TrainingExerciseSlug, answers: PlanAnswers): Omit<PlanSlot, 'exercise' | 'swaps'> {
  const compound = COMPOUNDS.has(pattern)
  const isNew = answers.level === 'new'
  const sets = compound ? 3 : 2
  if (TIMED.has(exercise)) {
    return { sets, reps: isNew ? [20, 30] : [30, 45], unit: PER_SIDE.has(exercise) ? 'seconds-side' : 'seconds', restSeconds: 60 }
  }
  const unit = PER_SIDE.has(exercise) ? 'reps-side' as const : 'reps' as const
  if (answers.gear === 'bodyweight') return { sets: 3, reps: exercise === 'pull-up' ? [4, 10] : [8, 15], unit, restSeconds: 60 }
  if (exercise === 'pull-up') return { sets, reps: [5, 10], unit, restSeconds: 120 }
  if (answers.goal === 'strength' && compound && !isNew) {
    const barbell = TRAINING_EXERCISES[exercise].gear === 'barbell'
    return barbell
      ? { sets: 3, reps: [4, 6], unit, restSeconds: 180 }
      : { sets: 3, reps: [6, 8], unit, restSeconds: 120 }
  }
  if (answers.goal === 'strength' && compound) return { sets, reps: [6, 10], unit, restSeconds: 120 }
  if (answers.goal === 'fat-loss') return { sets, reps: compound ? [8, 12] : [10, 15], unit, restSeconds: compound ? 75 : 60 }
  return { sets, reps: compound ? [8, 12] : [10, 15], unit, restSeconds: compound ? 90 : 60 }
}

export function slotSeconds(slot: PlanSlot): number {
  const top = slot.reps[1]
  const perSet = slot.unit === 'minutes'
    ? top * 60
    : slot.unit === 'seconds' ? top : slot.unit === 'seconds-side' ? top * 2 : top * 3.5 * (slot.unit === 'reps-side' ? 2 : 1)
  return slot.sets * perSet + (slot.sets - 1) * slot.restSeconds + CHANGEOVER_SECONDS
}

/** Machines and gyms have cardio kit; at home the page suggests a walk instead. */
function finisher(answers: PlanAnswers): PlanSlot | null {
  if (answers.goal !== 'fat-loss' || (answers.gear !== 'machines' && answers.gear !== 'gym')) return null
  const minutes = answers.minutes === 60 ? 15 : answers.minutes === 45 ? 10 : 6
  return {
    exercise: 'treadmill-running-incline-walking', sets: 1, reps: [minutes, minutes], unit: 'minutes', restSeconds: 0,
    swaps: ['stationary-bike-cycling', 'elliptical-trainer', 'rowing-machine-cardio'],
  }
}

const MIN_EXERCISES = 3

/** Answers that do not belong together are corrected instead of refused. */
export function normalizeAnswers(answers: PlanAnswers): PlanAnswers {
  return answers.level === 'new' && answers.days > MAX_DAYS_FOR_NEW ? { ...answers, days: MAX_DAYS_FOR_NEW } : answers
}

export function generatePlan(input: PlanAnswers): GeneratedPlan {
  const answers = normalizeAnswers(input)
  const alternating = answers.level === 'new' && answers.days === 3
  const maxExercises = answers.level === 'new'
    ? Math.min(MAX_EXERCISES_FOR_NEW, MAX_EXERCISES[answers.minutes])
    : MAX_EXERCISES[answers.minutes]
  const used = new Map<TrainingExerciseSlug, number>()
  const days = (alternating ? ALTERNATING_KEYS : DAY_KEYS[answers.days]).map((key) => {
    const slots: PlanSlot[] = []
    const inDay = new Set<TrainingExerciseSlug>()
    const cardio = finisher(answers)
    let seconds = WARM_UP_MINUTES * 60 + (cardio ? slotSeconds(cardio) : 0)
    for (const pattern of patternsFor(key, answers)) {
      if (slots.length >= maxExercises) break
      const candidates = candidatesFor(pattern, answers).filter(slug => !inDay.has(slug))
      if (!candidates.length) continue
      // Least used so far this week wins; ties keep the preferred order.
      const exercise = candidates.reduce((best, slug) => (used.get(slug) ?? 0) < (used.get(best) ?? 0) ? slug : best)
      const slot: PlanSlot = {
        exercise,
        ...prescription(pattern, exercise, answers),
        swaps: candidates.filter(slug => slug !== exercise).slice(0, 2),
      }
      const cost = slotSeconds(slot)
      if (slots.length >= MIN_EXERCISES && seconds + cost > answers.minutes * 60) continue
      seconds += cost
      inDay.add(exercise)
      used.set(exercise, (used.get(exercise) ?? 0) + 1)
      slots.push(slot)
    }
    if (cardio) slots.push(cardio)
    return { key, slots, minutes: Math.round(seconds / 60) }
  })

  // Each alternating session comes up three times in two weeks.
  const perWeek = answers.days / days.length
  const totals = new Map<MuscleKey, number>()
  for (const slot of days.flatMap(day => day.slots)) {
    const [muscle] = TRAINING_EXERCISES[slot.exercise].muscles
    if (muscle !== 'cardio') totals.set(muscle, (totals.get(muscle) ?? 0) + slot.sets * perWeek)
  }

  return {
    answers,
    days,
    alternating,
    week: alternating ? [0, null, 1, null, 0, null, null] : WEEKS[answers.days],
    weeklySets: [...totals].map(([muscle, sets]) => ({ muscle, sets: Math.round(sets) })).sort((a, b) => b.sets - a.sets),
    repsInReserve: answers.level === 'experienced' ? [1, 2] : [2, 3],
  }
}

/** Short sessions and little equipment can leave no room for the extra focus. */
export function focusChangesPlan(answers: PlanAnswers): boolean {
  const lifts = (focus: PlanAnswers['focus']) => JSON.stringify(generatePlan({ ...answers, focus }).days)
  return lifts(answers.focus) !== lifts('balanced')
}

const QUERY_KEYS = { goal: PLAN_GOALS, level: PLAN_LEVELS, gear: PLAN_GEARS, days: PLAN_DAYS, minutes: PLAN_MINUTES, focus: PLAN_FOCUSES } as const

/** Unknown or missing values fall back to the defaults. */
export function answersFromQuery(query: Record<string, unknown>): PlanAnswers {
  const answers: Record<string, unknown> = { ...DEFAULT_ANSWERS }
  for (const [key, allowed] of Object.entries(QUERY_KEYS)) {
    const match = (allowed as readonly (string | number)[]).find(option => String(option) === query[key])
    if (match !== undefined) answers[key] = match
  }
  return normalizeAnswers(answers as unknown as PlanAnswers)
}

export function answersToQuery(answers: PlanAnswers): string {
  return new URLSearchParams(Object.keys(QUERY_KEYS).map(key => [key, String(answers[key as keyof PlanAnswers])])).toString()
}
