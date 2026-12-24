<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'
const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const value = defineModel<number>({ required: true })
defineProps<{ field: 'weight' | 'reps', step: number, min: number, max: number }>()
</script>

<template>
  <div class="stepper">
    <span>{{ t(`training.${field}`) }}</span>
    <button
      type="button"
      :aria-label="t(field === 'weight' ? 'training.increaseWeight' : 'training.increaseReps')"
      :disabled="value >= max"
      @click="value += step"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 15 7-7 7 7" /></svg>
    </button>
    <output :class="{ fractional: value % 1 }"><b :key="value">{{ n(value) }}</b><small v-if="field === 'weight'"> kg</small></output>
    <button
      type="button"
      :aria-label="t(field === 'weight' ? 'training.decreaseWeight' : 'training.decreaseReps')"
      :disabled="value <= min"
      @click="value -= step"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
    </button>
  </div>
</template>

<style scoped>
.stepper { display: grid; justify-items: center; gap: .5cqw; }
span {
  font: 600 4.3cqw/1.2 var(--liftag-font-body);
  color: oklch(76% .005 110);
  text-transform: uppercase;
  letter-spacing: .05em;
}
button {
  background: transparent;
  color: inherit;
  border: 0;
  padding: 0;
  display: grid;
  place-items: center;
  width: 100%;
  height: max(26px, 14.5cqw);
  border-radius: 6cqw;
  touch-action: manipulation;
  position: relative;
}
/* The logger is projected onto the phone. Expand the tap area into the
   space around each arrow without changing the visible layout. */
button::after {
  content: '';
  position: absolute;
  width: 100%;
  min-height: var(--hit-size, 100%);
}
button:disabled { opacity: .35; }
button:focus-visible { outline: 2px solid var(--liftag-primary); }
svg {
  width: 17cqw;
  height: 10cqw;
  padding-block: 1cqw;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  border: 1px solid oklch(90% .004 110 / .15);
  border-radius: 9cqw;
  background: oklch(24% .004 110);
  transition: color .2s, background-color .2s;
}
@media (hover: hover) {
  button:enabled:hover svg { background: var(--liftag-primary); color: var(--ink); }
}
output {
  font-weight: 700;
  font-size: 14.5cqw;
  letter-spacing: -.06em;
  display: flex;
  gap: 1cqw;
  align-items: baseline;
  height: 15cqw;
  line-height: 15cqw;
}
output.fractional { font-size: 11cqw; }
@media (prefers-reduced-motion: no-preference) {
  output b { animation: rep-in .3s var(--ease); }
}
@keyframes rep-in { from { transform: translateY(60%); } }
small { font: 500 4.8cqw/1 var(--liftag-font-body); letter-spacing: -.025em; }
</style>
