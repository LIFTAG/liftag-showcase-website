<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'

const props = defineProps<{ scene: 'bench' | 'scanning' | 'pulldown' }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const stage = useTemplateRef('stage')
const visible = useNearViewport(stage)
useLerpVars(stage, useSharedMouse().latest, 'stage', .09, () => visible.value)

const machine = computed(() => props.scene !== 'bench')
const initialWeight = computed(() => machine.value ? 50 : 80)
const weight = shallowRef(initialWeight.value)
const reps = shallowRef(8)
const logged = shallowRef(false)

function resetSet() {
  weight.value = initialWeight.value
  reps.value = 8
  logged.value = false
}

watch(machine, resetSet)

function toggleSet() {
  if (logged.value) resetSet()
  else logged.value = true
}
</script>

<template>
  <div
    ref="stage"
    class="training-stage"
    :class="{ 'has-set': logged, 'has-machine': machine, 'is-scanning': scene === 'scanning' }"
    :style="{ '--load': (weight - initialWeight) / 2.5 }"
    role="group"
    :aria-label="t('training.demo')"
  >
    <div class="chalk" aria-hidden="true" />
    <div class="plate plate--heavy" aria-hidden="true">
      <img src="/assets/training/bumper.webp" width="1100" height="1100" alt="" fetchpriority="high">
    </div>
    <div class="plate plate--light" aria-hidden="true">
      <img src="/assets/training/change.webp" width="650" height="650" alt="">
    </div>
    <img
      v-if="machine"
      class="machine"
      src="/assets/training/pulldown.webp"
      width="1040"
      height="1040"
      alt=""
    >
    <div class="training-device" :inert="scene === 'scanning'">
      <HomeSetLogger
        v-model:weight="weight"
        v-model:reps="reps"
        :logged="logged"
        :machine="machine"
        :scanning="scene === 'scanning'"
        @toggle="toggleSet"
      />
    </div>
    <div v-if="logged" class="impact" aria-hidden="true">
      <i v-for="i in 36" :key="i" :style="{ '--i': i }" />
    </div>
    <div v-if="scene !== 'scanning' && !logged" class="try-set" aria-hidden="true">
      <svg viewBox="0 0 64 42" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M62 40C57 20 34 8 4 11m13-9L3 11l14 7" />
      </svg>
      {{ t('training.demo') }}
    </div>
  </div>
</template>

<style scoped>
.training-stage {
  --stage-mx: 0;
  --stage-my: 0;
  position: relative;
  width: min(100%, 83svh, 810px);
  aspect-ratio: 1;
  justify-self: center;
  scroll-margin-bottom: 12px;
}

.chalk {
  position: absolute;
  width: 185%;
  left: -39%;
  top: -32%;
  aspect-ratio: 1.2;
  background: url('/assets/training/chalk.webp') center / contain no-repeat;
  mix-blend-mode: screen;
  opacity: .56;
  mask-image: radial-gradient(ellipse 52% 45% at 50% 54%, black 47%, transparent);
  pointer-events: none;
}
.plate {
  position: absolute;
  pointer-events: none;
  user-select: none;
}
.plate img { width: 100%; height: auto; }
.plate--heavy { width: 74%; top: -2%; left: 37%; }
.plate--light { width: 43%; left: -4%; top: 48%; }
.training-stage::before {
  content: '';
  position: absolute;
  inset: -18%;
  pointer-events: none;
  background: radial-gradient(closest-side, oklch(69% .15 115 / .18), transparent);
}
.training-stage::after {
  content: '';
  position: absolute;
  inset: 91% -4% -4%;
  z-index: -1;
  background: radial-gradient(closest-side, oklch(4% .004 106 / .93), transparent);
}

.training-device {
  position: absolute;
  width: 43.5%;
  left: 24%;
  top: 5.3%;
  transform: perspective(1300px) rotateZ(9deg) rotateY(-12deg) rotateX(5deg);
}

.try-set {
  position: absolute;
  top: 66%;
  left: 73%;
  width: 25%;
  display: grid;
  gap: 5px;
  color: var(--chalk);
  font: 700 clamp(14px, 1.24vw, 22px)/1.2 var(--liftag-font-nav);
  letter-spacing: .085em;
  text-transform: uppercase;
  pointer-events: none;
  transform: rotate(-6deg);
}
.try-set svg { width: 46%; margin-left: -35%; color: var(--liftag-primary); }

.machine {
  position: absolute;
  height: auto;
  width: 97%;
  top: -.5%;
  left: 26%;
  pointer-events: none;
}
.has-machine .plate { opacity: 0; }
.has-machine .training-device { translate: -42% 0; }
.has-machine .try-set { top: 76%; left: 56%; }
.has-machine .try-set svg { transform: rotate(34deg); transform-origin: right bottom; }
.impact {
  position: absolute;
  pointer-events: none;
  inset: 0;
}
.impact i {
  position: absolute;
  top: 50%;
  left: 47%;
  width: 55%;
  height: 2px;
  transform-origin: 0 0;
  transform: rotate(calc(137.5deg * var(--i)));
}
.impact i::after {
  content: '';
  position: absolute;
  height: 100%;
  width: 1.4%;
  opacity: 0;
  border-radius: 100%;
  color: var(--liftag-primary);
  background: currentColor;
  box-shadow: .9em 0 5px currentColor;
}
.impact i:nth-child(3n) { width: 40%; }
.impact i:nth-child(odd)::after { color: var(--chalk); width: .9%; }

.is-scanning .training-device { translate: -12% 0; }

@media (prefers-reduced-motion: no-preference) {
  .chalk { transform: translate(calc(var(--stage-mx) * -2%), calc(var(--stage-my) * -2%)); }
  .plate { transition: opacity .34s, translate .65s var(--ease); }
  .has-machine .plate--heavy { translate: 48% -15%; }
  .has-machine .plate--light { translate: -38% 30%; }
  .machine { animation: station .85s .1s var(--ease) backwards; }
  .is-scanning .training-device { transform: perspective(1300px) rotateY(12deg) scale(1.05); }
  .has-set .chalk { animation: dust .88s var(--ease); }
  .impact i::after { animation: scatter .73s calc(var(--i) * 4ms) cubic-bezier(.08,.54,.28,1); }
  .has-set .training-device { animation: lock .98s var(--ease) backwards, punch .53s var(--ease); }
  .plate--heavy {
    transform: translate(calc(var(--stage-mx) * -3%), calc(var(--stage-my) * -3%)) rotate(calc(var(--stage-mx) * 4deg));
  }
  .plate--light {
    transform: translate(calc(var(--stage-mx) * 5%), calc(var(--stage-my) * 5%)) rotate(calc(var(--stage-my) * -5deg));
  }
  .plate img {
    transform: rotate(clamp(-34deg, calc(var(--load) * 4deg), 34deg));
    transition: transform .68s var(--ease);
    animation: load-plate 1.1s .1s var(--ease) backwards;
  }
  .plate--light img {
    --from: -55%;
    --spin: -42deg;
    transform: rotate(clamp(-42deg, calc(var(--load) * -8deg), 42deg));
  }
  .has-set .plate--heavy img { transform: translate(3%, -2%) rotate(9deg); }
  .has-set .plate--light img { transform: translate(-5%, -2%) rotate(-12deg); }
  .training-device {
    transform: perspective(1300px) rotateZ(9deg) rotateY(calc(-12deg + var(--stage-mx) * 6deg)) rotateX(calc(5deg - var(--stage-my) * 5deg));
    transition: translate .78s var(--ease), transform .38s var(--ease);
    animation: lock .98s var(--ease) backwards;
  }
  .try-set { animation: hint .65s .6s var(--ease) backwards; }
}
@keyframes station {
  from { opacity: 0; transform: translateX(40%) scale(.75); }
}
@keyframes scatter {
  0% { opacity: 0; transform: translateX(2500%) scaleX(4); }
  20% { opacity: 1; }
  100% { opacity: 0; transform: translateX(7400%); }
}
@keyframes punch {
  from { scale: .94; }
}
@keyframes dust {
  from { opacity: 1; scale: .8; }
  to { opacity: .56; scale: 1; }
}
@keyframes lock {
  from { transform: perspective(1300px) translate(0, 20%) rotateZ(17deg) rotateY(-42deg) rotateX(-20deg); opacity: 0; }
}
@keyframes load-plate {
  from { transform: translate(var(--from, 45%), -18%) rotate(var(--spin, 34deg)); opacity: 0; }
}
@keyframes hint { from { opacity: 0; transform: translateX(16px); } }

@media (min-width: 761px) and (max-width: 1000px) {
  .training-stage { width: 108%; }
  .try-set { left: 72%; max-width: 22%; }
}
@media (max-width: 760px), (max-aspect-ratio: 4/5) {
  .training-stage { width: clamp(400px, min(107vw, 48svh), 565px); }
  .plate--heavy { width: 68%; left: 39%; }
  .plate--light { left: -3%; }
  .training-device { left: 25.5%; }
  .has-machine .training-device { translate: -20% 0; }
  .machine { left: 24%; width: 92%; }
  .try-set { top: 68%; left: 70%; max-width: 19%; font-size: 13px; text-wrap: balance; }
  .has-machine .try-set { top: 81%; left: 64%; }
  .has-machine .try-set svg { display: none; }
  .try-set svg { width: 34px; margin-left: -35%; }
}
@media (max-width: 359px) {
  .try-set { left: 68%; max-width: 16%; font-size: 12px; }
  .try-set svg { margin-left: -15%; }
  .has-machine .training-device { translate: -12% 0; }
}
</style>
