import type { DiscoveryLocale, ExploreGym, PublicRoutine } from './discovery'

/** The body region a workout mostly trains. It drives the list filter. */
export type WorkoutFocus = 'full' | 'upper' | 'lower' | 'core'

export interface WorkoutAuthor {
  name: string | null
  avatar: string | null
  /** The author holds a LIFTAG trainer profile. */
  trainer: boolean
}

interface WorkoutCardBase {
  id: string
  name: string
  author: WorkoutAuthor
  difficulty: string | null
  /** Exercise photos, lead image first. Author uploads are never used as artwork. */
  images: string[]
}

export interface RoutineCard extends WorkoutCardBase {
  kind: 'routine'
  /** Muscle slugs in the author's order. */
  muscles: string[]
  focus: WorkoutFocus | null
  exerciseCount: number
  setCount: number
  /** Minutes: the author's figure, or an estimate from the prescribed sets and rest. */
  duration: number | null
  durationEstimated: boolean
}

export interface PlanDay {
  /** Monday-first weekday (0-6) in a weekly plan, otherwise the day's offset in the rotation. */
  slot: number
  routineId: string
  name: string
  exerciseCount: number | null
  muscles: string[]
  /** The page can show this day's exercises. Private plan workouts stay in the app. */
  viewable: boolean
}

/** How a plan repeats. `null` when its entries follow no single repeating pattern. */
export type PlanRhythm = { kind: 'weekly' } | { kind: 'cycle'; length: number } | null

export interface PlanCard extends WorkoutCardBase {
  kind: 'plan'
  goal: string | null
  rhythm: PlanRhythm
  days: PlanDay[]
  exerciseCount: number
}

export type WorkoutCard = RoutineCard | PlanCard

/** The gym as the workouts page presents it. */
export interface WorkoutsGym
  extends Pick<ExploreGym, 'id' | 'name' | 'address' | 'timezone' | 'hours' | 'temporarilyClosed' | 'supported'> {
  /** The brand when the gym belongs to one, otherwise the gym's own name. */
  shortName: string
  logo: string | null
  cover: string | null
}

export interface GymWorkoutsPage {
  gym: WorkoutsGym
  locale: DiscoveryLocale
  /** The gym's selection in staff order, routines and plans mixed. */
  workouts: WorkoutCard[]
}

export interface PlanDetail extends PlanCard {
  description: string | null
}

export type GymWorkoutDetail = { gym: WorkoutsGym; locale: DiscoveryLocale } & (
  | {
      kind: 'routine'
      summary: RoutineCard
      routine: PublicRoutine
      /** Set when the routine is reached as a day of one of the gym's plans. */
      plan: { id: string; name: string } | null
    }
  | { kind: 'plan'; plan: PlanDetail }
)
