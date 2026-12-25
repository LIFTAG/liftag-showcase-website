import type { SiteLocale } from '../../types/locale.ts'
import type { LocalizedList, LocalizedText } from '../../types/training.ts'
import type { TrainingExerciseSlug } from '../training/exercises.ts'

/** Body-part pages under `/gym-machine-names/<part>`. */
export const MACHINE_PARTS = ['legs', 'glutes', 'back', 'chest', 'shoulders', 'arms', 'abs', 'cardio'] as const
export type MachinePart = (typeof MACHINE_PARTS)[number]
/** Which machine page answers a visitor on `/muscles/<slug>`. */
export const MUSCLE_MACHINE_PART: Readonly<Record<string, MachinePart>> = {
  chest: 'chest', back: 'back', shoulders: 'shoulders', biceps: 'arms', triceps: 'arms', forearms: 'arms',
  quadriceps: 'legs', hamstrings: 'legs', adductors: 'legs', calves: 'legs', glutes: 'glutes', abs: 'abs', cardio: 'cardio',
}
/** `multi` stations train the whole body, so they have no page of their own. */
export type MachineGroup = MachinePart | 'multi'

export type RepUnit = 'reps' | 'reps-side' | 'seconds' | 'seconds-side' | 'minutes'

export interface GuideFaq {
  question: string
  answer: string
}

export interface MachineGuideEntry {
  /** Catalog machine slug: links to `/machines/<slug>` and names the photo. */
  slug: string
  /** First group is where the full entry lives; the rest list it briefly. */
  groups: readonly [MachineGroup, ...MachineGroup[]]
  /** The everyday name people say in the gym, without brand names. */
  name: LocalizedText
  /** Other names people use for the same machine. */
  alsoCalled: LocalizedList
  /** Main muscles in plain words, a short comma-separated phrase. */
  muscles: LocalizedText
  /** How to recognise it on the floor before you read any label. */
  spot: LocalizedText
  /** Three or four short setup steps, in order. */
  setup: LocalizedList
  /** The most common mistake and how to fix it. */
  mistake: LocalizedText
  /** Whether it is a sensible choice in someone's first month. */
  firstMonth: boolean
  /** Catalog exercise slug with the full technique guide. */
  exercise: string
}

export interface MachinePartPage {
  part: MachinePart
  /** Card label, e.g. "Leg machines". */
  label: LocalizedText
  seoTitle: LocalizedText
  description: LocalizedText
  h1: LocalizedText
  /** Two or three sentences that answer the query on their own. */
  answer: LocalizedText
  intro: LocalizedText
  /** A short starter session built from the machines on the page. */
  starter: {
    title: LocalizedText
    lead: LocalizedText
    items: {
      exercise: TrainingExerciseSlug
      sets: number
      reps: readonly [number, number]
      unit?: RepUnit
    }[]
  }
  faqs: Record<SiteLocale, GuideFaq[]>
}

/** One file per body part exports this shape. */
export interface MachinePartGuide {
  page: MachinePartPage
  machines: MachineGuideEntry[]
}
