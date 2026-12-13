import type { MaybeRefOrGetter } from 'vue'

type GymWorkoutsEvent = 'gym_workouts_install_open' | 'gym_workouts_store_click' | 'gym_workouts_app_open'

/**
 * The page's funnel: someone asks for the app, leaves for the store, and opens
 * a workout in the app once they have it.
 * Every event carries the gym, so a gym's poster can be judged on its own.
 */
export function useGymWorkoutsTracking(gymId: MaybeRefOrGetter<string>) {
  const { gtag } = useGtag()
  return (event: GymWorkoutsEvent, data: Record<string, string | number | undefined> = {}) =>
    gtag('event', event, { gym_id: toValue(gymId), ...data })
}
