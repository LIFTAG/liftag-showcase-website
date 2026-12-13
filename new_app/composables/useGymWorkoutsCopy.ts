import type { MaybeRefOrGetter } from 'vue'
import type { DiscoveryLocale } from '~/types/discovery'
import { gymWorkoutsText, type GymWorkoutsMessage } from '~/utils/gymWorkoutsCopy'

/** A reactive `t()` for the gym workouts page, bound to the page's resolved language. */
export function useGymWorkoutsCopy(locale: MaybeRefOrGetter<DiscoveryLocale>) {
  return (key: GymWorkoutsMessage, params?: Record<string, string | number>) =>
    gymWorkoutsText(toValue(locale), key, params)
}
