type Translate = (key: string, named?: Record<string, unknown>) => string

interface PlanFacts {
  level: 'beginner' | 'some-experience'
  daysPerWeek: string
  weeks: number | null
  minutes: readonly [number, number]
  equipment: string
}

/** The four facts people compare plans by. Uses the `guides` messages. */
export function usePlanMeta(t: Translate) {
  const weeksLabel = (weeks: number | null) => weeks === null
    ? t('guides.plans.ongoing')
    : t(weeks < 5 ? 'guides.plans.weeksFew' : 'guides.plans.weeks', { weeks })
  const planMeta = (plan: PlanFacts) => [
    { label: t('guides.plans.frequency'), value: t('guides.plans.days', { days: plan.daysPerWeek }) },
    { label: t('guides.plans.length'), value: weeksLabel(plan.weeks) },
    { label: t('guides.plans.session'), value: t('guides.plans.minutes', { from: plan.minutes[0], to: plan.minutes[1] }) },
    { label: t('guides.plans.equipment'), value: plan.equipment },
  ]
  return { planMeta }
}
