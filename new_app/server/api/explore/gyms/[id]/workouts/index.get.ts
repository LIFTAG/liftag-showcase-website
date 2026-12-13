import type { GymWorkoutsPage } from '../../../../../../types/gymWorkouts'
import { readGymWorkouts } from '../../../../../utils/gymWorkouts'

export default defineEventHandler(async (event): Promise<GymWorkoutsPage> => {
  const { gym, locale, workouts } = await readGymWorkouts(event)
  return { gym, locale, workouts: workouts.map((workout) => workout.card) }
})
