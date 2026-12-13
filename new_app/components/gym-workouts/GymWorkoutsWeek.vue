<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { PlanCard } from '~/types/gymWorkouts'
import { weekdayInitials } from '~/utils/gymWorkoutsCopy'
import { planSpan, planTrainingSlots } from '~/utils/gymWorkouts'
/**
 * One repetition of a plan at a glance: the week with its training days lit,
 * or a rotation with its workouts numbered. The text beside it says the same,
 * so the strip stays out of the accessibility tree.
 */
const props = defineProps<{ plan: Pick<PlanCard, 'rhythm' | 'days'>; locale: DiscoveryLocale; large?: boolean }>()
const cells = computed(() => {
  const span = planSpan(props.plan)
  if (!span) return []
  const training = planTrainingSlots(props.plan)
  const weekdays = props.plan.rhythm?.kind === 'weekly' ? weekdayInitials(props.locale) : null
  let workout = 0
  return Array.from({ length: span }, (_, slot) => {
    const on = training.has(slot)
    return { on, label: weekdays ? weekdays[slot]! : on ? String(++workout) : '–' }
  })
})
</script>
<template>
  <div
    v-if="cells.length"
    class="gw-week"
    :class="{ 'gw-week--large': large }"
    :style="{ '--gw-week': Math.min(cells.length, 7) }"
    aria-hidden="true"
  >
    <span v-for="(cell, index) in cells" :key="index" :class="{ 'is-on': cell.on }">{{ cell.label }}</span>
  </div>
</template>
<style scoped>
.gw-week {
  display: grid;
  grid-template-columns: repeat(var(--gw-week), minmax(0, 1fr));
  gap: 5px;
}
.gw-week span {
  display: grid;
  place-items: center;
  height: 30px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.4);
  font: 600 0.65625rem/1 var(--gw-mono);
  letter-spacing: 0.02em;
}
.gw-week span.is-on {
  background: var(--gw-lime);
  color: var(--gw-ink);
}
.gw-week--large {
  gap: 6px;
}
.gw-week--large span {
  height: 46px;
  border-radius: 12px;
  font-size: 0.75rem;
}
</style>
