import type { RepUnit } from '../content/machineGuide/types.ts'
import type { SiteLocale } from '../types/locale.ts'
import type { MuscleKey } from '../types/training.ts'
import { muscleDisplayName } from './catalogLocale.ts'

interface Target {
  reps: readonly [number, number]
  unit?: RepUnit
}

const UNIT_LABEL: Record<SiteLocale, Record<RepUnit, string>> = {
  en: { 'reps': '', 'reps-side': ' per side', 'seconds': ' s', 'seconds-side': ' s per side', 'minutes': ' min' },
  sk: { 'reps': '', 'reps-side': ' na stranu', 'seconds': ' s', 'seconds-side': ' s na stranu', 'minutes': ' min' },
}

/** "8–12", "30–45 s", "10 per side". */
export function formatTarget({ reps: [low, high], unit = 'reps' }: Target, locale: SiteLocale): string {
  return `${low === high ? low : `${low}–${high}`}${UNIT_LABEL[locale][unit]}`
}

/** "3 × 8–12"; a single cardio block prints as "10 min". */
export function formatSets(slot: Target & { sets: number }, locale: SiteLocale): string {
  const target = formatTarget(slot, locale)
  return slot.unit === 'minutes' && slot.sets === 1 ? target : `${slot.sets} × ${target}`
}

/** "90 s", "2 min", "2:30 min"; no rest prints as a dash. */
export function formatRest(seconds: number): string {
  if (!seconds) return '–'
  if (seconds < 120) return `${seconds} s`
  const rest = seconds % 60
  return rest ? `${Math.floor(seconds / 60)}:${String(rest).padStart(2, '0')} min` : `${seconds / 60} min`
}

const EN_MUSCLES: Record<MuscleKey, string> = {
  chest: 'Chest', back: 'Back', shoulders: 'Shoulders', biceps: 'Biceps', triceps: 'Triceps', forearms: 'Forearms',
  quadriceps: 'Quads', hamstrings: 'Hamstrings', adductors: 'Inner thighs', calves: 'Calves', glutes: 'Glutes', abs: 'Abs', cardio: 'Cardio',
}

export function muscleLabel(muscle: MuscleKey, locale: SiteLocale): string {
  return locale === 'en' ? EN_MUSCLES[muscle] : muscleDisplayName(muscle, muscle, locale)
}
