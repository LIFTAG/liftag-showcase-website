import type { DiscoveryMedia, PublicRoutine, RoutineExercise } from '../types/discovery.ts'
import type { PlanCard, RoutineCard, WorkoutCard, WorkoutFocus } from '../types/gymWorkouts.ts'
import type { SiteLocale } from '../types/locale.ts'
import { withSiteLocaleQuery } from './siteLocale.ts'

/** A set of reps takes about this long when the author prescribed no duration. */
const SET_SECONDS = 40
/** Rest assumed after a set that prescribes none. */
const REST_SECONDS = 90
/** Photos kept per card: one lead plus two for the mosaic. */
const CARD_IMAGES = 3
/** Shorter lists are scanned faster than they are filtered. */
const MIN_FILTERABLE = 6
/** A leg day stays a leg day with an upper-body finisher: this share of its sets on the legs is enough. */
const LOWER_SHARE = 0.7
/**
 * An upper-body day is one that gives the legs next to nothing. Workouts their
 * authors call full body start near a fifth of the sets on the legs.
 */
const UPPER_SHARE = 0.15

const REGIONS: Record<string, 'upper' | 'lower' | 'core'> = {
  chest: 'upper',
  back: 'upper',
  shoulders: 'upper',
  biceps: 'upper',
  triceps: 'upper',
  forearms: 'upper',
  quadriceps: 'lower',
  hamstrings: 'lower',
  glutes: 'lower',
  calves: 'lower',
  adductors: 'lower',
  abs: 'core',
}

const WORKOUT_FOCUSES = ['full', 'upper', 'lower', 'core'] as const satisfies readonly WorkoutFocus[]

function routineSetCount(routine: Pick<PublicRoutine, 'exercises'>): number {
  return routine.exercises.reduce((total, exercise) => total + exercise.sets.length, 0)
}

/** Minutes, rounded to five. Null when nothing is prescribed to estimate from. */
export function estimateRoutineMinutes(routine: Pick<PublicRoutine, 'exercises'>): number | null {
  let seconds = 0
  for (const exercise of routine.exercises)
    for (const set of exercise.sets)
      seconds += (set.durationSeconds ?? SET_SECONDS) + (set.restSeconds ?? REST_SECONDS)
  return seconds ? Math.max(5, Math.round(seconds / 300) * 5) : null
}

/**
 * Weigh each exercise's primary muscle by its sets. A leg day with one shoulder
 * finisher stays a leg day, which a plain list of the muscles involved cannot tell.
 */
export function routineFocus(routine: Pick<PublicRoutine, 'exercises'>): WorkoutFocus | null {
  const sets = { upper: 0, lower: 0, core: 0 }
  for (const exercise of routine.exercises) {
    const region = REGIONS[exercise.muscles[0] ?? '']
    if (region) sets[region] += Math.max(1, exercise.sets.length)
  }
  const limbs = sets.upper + sets.lower
  if (!limbs) return sets.core ? 'core' : null
  if (sets.core > limbs * 1.5) return 'core'
  const lower = sets.lower / limbs
  return lower >= LOWER_SHARE ? 'lower' : lower <= UPPER_SHARE ? 'upper' : 'full'
}

export function routineCard(routine: PublicRoutine): RoutineCard {
  return {
    kind: 'routine',
    id: routine.id,
    name: routine.name,
    author: { name: routine.author, avatar: routine.authorAvatar, trainer: routine.authorTrainer },
    difficulty: routine.difficulty,
    images: [...new Set(routine.exercises.flatMap((exercise) => exercise.image ?? []))],
    muscles: routine.muscles,
    focus: routineFocus(routine),
    exerciseCount: routine.exercises.length,
    setCount: routineSetCount(routine),
    duration: routine.duration ?? estimateRoutineMinutes(routine),
    durationEstimated: routine.duration === null,
  }
}

/** Keep the list cover on the detail page only while the workout still includes that photo. */
export function withWorkoutCover<T extends WorkoutCard>(card: T, cover?: string): T {
  const images = cover && card.images.includes(cover)
    ? [cover, ...card.images.filter((image) => image !== cover)]
    : card.images
  return { ...card, images: images.slice(0, CARD_IMAGES) }
}

/**
 * Many workouts open with the same exercise. Lead each card with the first
 * photo no earlier card leads with, so a list does not repeat one picture.
 */
export function distinctCovers<T extends WorkoutCard>(cards: T[]): T[] {
  const used = new Set<string>()
  return cards.map((card) => {
    const lead = card.images.find((image) => !used.has(image)) ?? card.images[0]
    if (!lead) return card
    used.add(lead)
    return withWorkoutCover(card, lead)
  })
}

/** Focus filters worth offering: the list is long enough and splits into at least two groups. */
export function workoutFocusFilters(routines: RoutineCard[]): { focus: WorkoutFocus; count: number }[] {
  if (routines.length < MIN_FILTERABLE) return []
  const filters = WORKOUT_FOCUSES.map((focus) => ({
    focus,
    count: routines.filter((routine) => routine.focus === focus).length,
  })).filter((filter) => filter.count > 0)
  return filters.length > 1 ? filters : []
}

/** Cardio is a category, not a muscle. Name it only when nothing else is trained. */
export function workoutMuscles(muscles: string[], limit = muscles.length): string[] {
  const trained = muscles.filter((muscle) => muscle !== 'cardio')
  return (trained.length ? trained : muscles).slice(0, limit)
}

/** Bars lit on the three-step level meter. Null for levels the meter cannot place. */
export function workoutLevel(difficulty: string | null): 1 | 2 | 3 | null {
  return difficulty === 'beginner' ? 1 : difficulty === 'intermediate' ? 2 : difficulty === 'advanced' ? 3 : null
}

export interface ExerciseDose {
  sets: number
  /** One value, or a range when the sets differ: "12" or "8–12". */
  reps: string | null
  /** Seconds per set for timed work. */
  duration: number | null
  /** Seconds of rest after a set. */
  rest: number | null
}

/** Combine numeric set targets, keeping the author's wording for free-form prescriptions. */
function repRange(sets: RoutineExercise['sets']): string | null {
  const reps = sets.flatMap((set) => set.reps?.trim() || [])
  if (!reps.length) return null
  if (!reps.every((value) => /^\d+(?:\s*[-–]\s*\d+)?$/.test(value))) return reps[0]!

  const counts = reps.flatMap((value) => value.split(/[-–]/).map(Number))
  const min = Math.min(...counts)
  const max = Math.max(...counts)
  return min === max ? String(min) : `${min}–${max}`
}

/**
 * What a newcomer needs from a prescription: how many sets of how much.
 * Weights are left out on purpose; they are the author's own, not a target.
 */
export function exerciseDose(exercise: Pick<RoutineExercise, 'sets'>): ExerciseDose {
  return {
    sets: exercise.sets.length,
    reps: repRange(exercise.sets),
    duration: exercise.sets.find((set) => set.durationSeconds !== undefined)?.durationSeconds ?? null,
    rest: exercise.sets.find((set) => set.restSeconds)?.restSeconds ?? null,
  }
}

/** Whole minutes read better than "180 s"; anything else stays in seconds. */
export function splitSeconds(seconds: number): { value: number; unit: 'minutes' | 'seconds' } {
  return seconds >= 120 && seconds % 60 === 0
    ? { value: seconds / 60, unit: 'minutes' }
    : { value: seconds, unit: 'seconds' }
}

/** Slots of a plan's repeating pattern that hold a workout. */
export function planTrainingSlots(plan: Pick<PlanCard, 'days'>): Set<number> {
  return new Set(plan.days.map((day) => day.slot))
}

/** Length of one repetition of the plan: a week, its cycle, or nothing repeating. */
export function planSpan(plan: Pick<PlanCard, 'rhythm'>): number | null {
  return plan.rhythm?.kind === 'weekly' ? 7 : (plan.rhythm?.length ?? null)
}

/**
 * The logo and cover of a gym's workouts page: what its staff chose in the
 * dashboard, and for a gym that has chosen nothing, what its gallery offers.
 *
 * Before gyms had these two fields, some put their logo first in the gallery,
 * as a graphic rather than a photograph. That graphic still stands in for a
 * missing logo, and is never taken as the cover while a photograph exists.
 *
 * The dashboard previews the page with the same rules (`gymBranding.ts` there).
 * Change the two together.
 */
export function gymBranding(
  media: DiscoveryMedia[],
  chosen: { logo?: string | null; cover?: string | null } = {},
): { logo: string | null; cover: string | null } {
  const images = media.filter((item) => item.type === 'image').map((item) => item.url)
  const logo = chosen.logo ?? (images[0] && isGraphic(images[0]) ? images[0] : null)
  return {
    logo,
    cover: chosen.cover ?? images.find((url) => !isGraphic(url)) ?? images.find((url) => url !== logo) ?? null,
  }
}
function isGraphic(url: string): boolean {
  try {
    return /\.(?:png|svg)$/i.test(new URL(url).pathname)
  } catch {
    return false
  }
}

/** Up to two initials for a gym or person without a picture. */
export function nameInitials(name: string): string {
  return name
    .split(/[\s&·,.-]+/)
    .filter((word) => /^[\p{L}\p{N}]/u.test(word))
    .slice(0, 2)
    .map((word) => [...word][0]!.toLocaleUpperCase())
    .join('')
}

/** A workout or plan as the app addresses it. */
export interface AppTarget {
  kind: 'routine' | 'plan'
  id: string
  name: string
}

/**
 * The site's handoff route for a workout or plan. It opens the app where the
 * app is installed and leads to the store where it is not, on every platform.
 */
export function appTargetPath(target: Pick<AppTarget, 'kind' | 'id'>): string {
  return `/${target.kind === 'plan' ? 'plans' : 'routines'}/${target.id}`
}

/** The handoff route in the visitor's language, as the page links to it. */
export function appTargetHref(target: Pick<AppTarget, 'kind' | 'id'>, locale: SiteLocale): string {
  return withSiteLocaleQuery(appTargetPath(target), locale)
}
