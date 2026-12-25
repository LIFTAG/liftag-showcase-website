import { plan as threeDayFullBody } from '../content/workoutPlans/3-day-full-body-workout.ts'
import { plan as twelveWeek } from '../content/workoutPlans/12-week-gym-workout-plan.ts'
import { plan as beginner } from '../content/workoutPlans/beginner-gym-workout-plan.ts'
import { plan as dumbbell } from '../content/workoutPlans/dumbbell-full-body-workout.ts'
import { plan as machines } from '../content/workoutPlans/full-body-machine-workout.ts'
import { plan as weightLoss } from '../content/workoutPlans/gym-workout-plan-for-weight-loss.ts'
import { plan as women } from '../content/workoutPlans/gym-workout-plan-for-women.ts'
import { plan as pushPullLegs } from '../content/workoutPlans/push-pull-legs.ts'
import { plan as upperLower } from '../content/workoutPlans/upper-lower-split.ts'
import type { PlanDay, PlanSlot, WorkoutPlan } from '../content/workoutPlans/types.ts'

export type { PlanDay, PlanSlot, WorkoutPlan }

export const WORKOUT_PLANS_PATH = '/workout-plans'

/** Order on the index page: beginners first, then the splits. */
export const WORKOUT_PLANS: readonly WorkoutPlan[] = [
  beginner, machines, women, weightLoss, twelveWeek, threeDayFullBody, dumbbell, upperLower, pushPullLegs,
]

export function workoutPlan(slug: unknown): WorkoutPlan | undefined {
  return WORKOUT_PLANS.find(plan => plan.slug === slug)
}

export function workoutPlanPath(slug: string): string {
  return `${WORKOUT_PLANS_PATH}/${slug}`
}
