import type { SiteLocale } from '../../types/locale.ts'
import type { LocalizedList, LocalizedText } from '../../types/training.ts'
import type { GuideFaq, RepUnit } from '../machineGuide/types.ts'
import type { TrainingExerciseSlug } from '../training/exercises.ts'

export interface PlanSlot {
  exercise: TrainingExerciseSlug
  sets: number
  /** Lowest and highest target; equal numbers print as one. */
  reps: readonly [number, number]
  /** Defaults to `reps`. */
  unit?: RepUnit
  restSeconds: number
  /** What to do instead when the station is taken or missing. */
  swaps?: readonly TrainingExerciseSlug[]
}

export interface PlanDay {
  /** Stable anchor, for example `day-a`. */
  id: string
  name: LocalizedText
  /** What the day trains, a short phrase. */
  focus: LocalizedText
  slots: PlanSlot[]
  note?: LocalizedText
}

export interface PlanPhase {
  /** For example "Week 1" or "Weeks 5–8". */
  label: LocalizedText
  title: LocalizedText
  body: LocalizedText
}

export interface PlanSection {
  heading: LocalizedText
  /** Trusted HTML paragraphs, lists or `guide-table` tables. Internal links use unprefixed paths. */
  html: LocalizedText
}

export interface WorkoutPlan {
  slug: string
  datePublished: string
  dateModified: string
  level: 'beginner' | 'some-experience'
  /** Printed as is: "3" or "2–3". */
  daysPerWeek: string
  /** Length of the block; null when the plan has no fixed end. */
  weeks: number | null
  /** Session length in minutes, warm-up included. */
  minutes: readonly [number, number]
  equipment: LocalizedText
  /** Short name for cards and breadcrumbs. */
  name: LocalizedText
  /** One sentence for the plan index. */
  summary: LocalizedText
  seoTitle: LocalizedText
  description: LocalizedText
  h1: LocalizedText
  /** Two or three sentences that answer the query on their own. */
  answer: LocalizedText
  /** Who the plan is for and who should pick another one. */
  intro: LocalizedList
  /** Seven entries, Monday to Sunday: a day name or "Rest". */
  schedule: LocalizedList
  days: PlanDay[]
  phases: PlanPhase[]
  sections: PlanSection[]
  faqs: Record<SiteLocale, GuideFaq[]>
  sources: { label: string, url: string }[]
  /** Unprefixed paths of the most useful next pages. */
  related: string[]
}
