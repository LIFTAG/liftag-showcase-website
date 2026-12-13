import type { GymWorkoutDetail } from '../../../../../../types/gymWorkouts'
import { routineNormalizer } from '../../../../../../utils/discoveryData'
import { routineCard, withWorkoutCover } from '../../../../../../utils/gymWorkouts'
import { discoveryParam, readPublicRoutine } from '../../../../../utils/discoveryApi'
import { readGymWorkouts } from '../../../../../utils/gymWorkouts'

/**
 * A workout is served only in the context of a gym that features it: one of
 * the gym's own picks, or a public day of one of its plans.
 */
export default defineEventHandler(async (event): Promise<GymWorkoutDetail> => {
  const workoutId = discoveryParam(event, 'workout').toLowerCase()
  const { gym, locale, workouts, primaryMuscle } = await readGymWorkouts(event)

  const pick = workouts.find((card) => card.id === workoutId)
  if (pick?.kind === 'plan') return { gym, locale, kind: 'plan', plan: pick }

  const parents = workouts
    .filter((card) => card.kind === 'plan')
    .filter((plan) => plan.days.some((day) => day.viewable && day.routineId === workoutId))
  if (!pick && !parents.length) throw createError({ statusCode: 404, statusMessage: 'Not found' })

  // A plan link selects a parent only among verified days. A standalone pick stays standalone.
  const source = getQuery(event).plan
  const planId = typeof source === 'string' ? source.toLowerCase() : undefined
  const plan = parents.find((parent) => parent.id === planId) ?? (pick ? null : parents[0])

  // The selection can outlive a change of visibility. Always read the current public prescription.
  const routine = routineNormalizer(primaryMuscle)(await readPublicRoutine(event, workoutId, locale))
  for (const exercise of routine.exercises) {
    exercise.sets = exercise.sets.map(({ reps, durationSeconds, restSeconds }) => ({ reps, durationSeconds, restSeconds }))
  }
  return {
    gym,
    locale,
    kind: 'routine',
    summary: withWorkoutCover(routineCard(routine), pick?.images[0]),
    routine,
    plan: plan ? { id: plan.id, name: plan.name } : null,
  }
})
