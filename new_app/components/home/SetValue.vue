<script setup lang="ts">
import { useSetStepper } from './useSetStepper'
import { en, sk } from '~/i18n/messages/trainingHero'
const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const value = defineModel<number>({ required: true })
const props = defineProps<{ field: 'weight' | 'reps', step: number, min: number, max: number }>()

// The number rolls the way it was pushed, wherever the change came from.
const falling = shallowRef(false)
watch(value, (next, last) => { falling.value = next < last })

const { pressed, controls } = useSetStepper(value, props)
</script>

<template>
  <div class="stepper">
    <span>{{ t(`training.${field}`) }}</span>
    <button
      type="button"
      class="more"
      :class="{ pressed: pressed > 0 }"
      :aria-label="t(field === 'weight' ? 'training.increaseWeight' : 'training.increaseReps')"
      :disabled="value >= max"
      v-on="controls(1)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 15 7-7 7 7" /></svg>
    </button>
    <output :class="{ falling }"><b :key="value">{{ n(value) }}</b><small v-if="field === 'weight'"> kg</small></output>
    <button
      type="button"
      class="less"
      :class="{ pressed: pressed < 0 }"
      :aria-label="t(field === 'weight' ? 'training.decreaseWeight' : 'training.decreaseReps')"
      :disabled="value <= min"
      v-on="controls(-1)"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 9 7 7 7-7" /></svg>
    </button>
  </div>
</template>

<style scoped>
/* The logger is projected onto the phone at down to a third of its size, so
   each button fills its whole half of the column and the number sits on top. */
.stepper {
  display: grid;
  grid-template: auto 1fr 1fr / 100%;
  justify-items: center;
}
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
  padding: 1.6cqw 0;
  display: grid;
  justify-items: center;
  width: 100%;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
.more { grid-area: 2 / 1; align-items: start; }
.less { grid-area: 3 / 1; align-items: end; }
button:disabled { opacity: .35; }
button:focus-visible { outline: none; }
button:focus-visible svg { outline: .8cqw solid var(--chalk); outline-offset: .8cqw; }
svg {
  width: 20cqw;
  height: 11cqw;
  padding-block: 1.2cqw;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-linejoin: round;
  border-radius: 9cqw;
  background: oklch(27% .005 110);
  box-shadow: inset 0 .35cqw #ffffff24, inset 0 -.35cqw #0008;
}
@media (hover: hover) {
  button:enabled:hover svg { background: oklch(38% .008 110); }
}
button:enabled:is(.pressed, :active) svg { background: var(--liftag-primary); color: var(--ink); }
output {
  grid-area: 2 / 1 / 4;
  align-self: center;
  position: relative;
  z-index: 1;
  pointer-events: none;
  font-weight: 700;
  font-size: 14.5cqw;
  line-height: 1;
  letter-spacing: -.06em;
  font-variant-numeric: tabular-nums;
  display: flex;
  gap: 1.4cqw;
  align-items: baseline;
}
small { font: 500 4.8cqw/1 var(--liftag-font-body); letter-spacing: -.025em; color: oklch(76% .005 110); }
@media (prefers-reduced-motion: no-preference) {
  svg { transition: color .2s, background-color .2s, transform .3s var(--ease); }
  .pressed svg { transition-duration: .06s; }
  .more.pressed svg { transform: translateY(-.9cqw) scale(.95); }
  .less.pressed svg { transform: translateY(.9cqw) scale(.95); }
  output b { --from: 38%; animation: roll .26s var(--ease); }
  .falling b { --from: -38%; }
}
@keyframes roll { from { opacity: 0; transform: translateY(var(--from)); } }
@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  span { font-size: 6.2cqw; letter-spacing: 0; }
  svg { width: 27cqw; height: 13.5cqw; stroke-width: 2.8; }
  small { font-size: 6.2cqw; }
}
</style>
