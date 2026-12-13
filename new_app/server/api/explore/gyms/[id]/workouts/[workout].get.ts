import type { GymWorkoutDetail } from '../../../../../../types/gymWorkouts'
import { discoveryRecord, routineNormalizer } from '../../../../../../utils/discoveryData'
import { distinctCovers, routineCard } from '../../../../../../utils/gymWorkouts'
import { discoveryParam, readDiscoveryApi } from '../../../../../utils/discoveryApi'
import { readGymWorkouts } from '../../../../../utils/gymWorkouts'

/**
 * A workout is served only in the context of a gym that features it: one of
 * the gym's own picks, or a public day of one of its plans.
 */
export default defineEventHandler(async (event): Promise<GymWorkoutDetail> => {
  const workoutId = discoveryParam(event, 'workout').toLowerCase()
  const { gym, locale, workouts, primaryMuscle } = await readGymWorkouts(event)

  const pick = workouts.find((workout) => workout.card.id === workoutId)
  if (pick?.card.kind === 'plan') return { gym, locale, kind: 'plan', plan: pick.card }
  if (pick && 'routine' in pick)
    return { gym, locale, kind: 'routine', summary: pick.card, routine: pick.routine, plan: null }

  const plan = workouts
    .flatMap((workout) => (workout.card.kind === 'plan' ? [workout.card] : []))
    .find((card) => card.days.some((day) => day.viewable && day.routineId === workoutId))
  if (!plan) throw createError({ statusCode: 404, statusMessage: 'Not found' })

  const record = discoveryRecord(
    discoveryRecord(await readDiscoveryApi(event, `/v1/routines/${workoutId}`, {}, locale)).data,
  )
  // The plan's copy of the routine can lag behind a change of visibility.
  if (record.visibility !== 'public') throw createError({ statusCode: 404, statusMessage: 'Not found' })
  const routine = routineNormalizer(primaryMuscle)(record)
  return {
    gym,
    locale,
    kind: 'routine',
    summary: distinctCovers([routineCard(routine)])[0]!,
    routine,
    plan: { id: plan.id, name: plan.name },
  }
})
