<script setup lang="ts">
import { setHistory } from '~/lib/training/setHistory'
import { en, sk } from '~/i18n/messages/trainingHero'

const weight = defineModel<number>('weight', { required: true })
const reps = defineModel<number>('reps', { required: true })
defineEmits<{ log: [] }>()
const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const volume = computed(() => weight.value * reps.value)
const change = computed(() => volume.value - 47.5 * 8)

// The graph glides to a new volume because its whole scale can move at once.
// The figures above it are exact straight away.
const drawn = shallowRef(volume.value)
let frame = 0
watch(volume, to => {
  cancelAnimationFrame(frame)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    drawn.value = to
    return
  }
  const from = drawn.value
  const start = performance.now()
  function glide(now: number) {
    const time = Math.min(1, Math.max(0, (now - start) / 380))
    drawn.value = from + (to - from) * (1 - (1 - time) ** 3)
    if (time < 1) frame = requestAnimationFrame(glide)
  }
  frame = requestAnimationFrame(glide)
})
onBeforeUnmount(() => cancelAnimationFrame(frame))

const points = computed(() => setHistory(drawn.value).map(([x, y]) => [5 + x * 240, 46 - 39 * y] as const))
const history = computed(() => points.value.slice(0, -1).join(' '))
const last = computed(() => points.value.at(-2)!)
const latest = computed(() => points.value.at(-1)!)
// Each log draws the check mark and rings the new point again.
const stamp = shallowRef(0)
</script>

<template>
  <div class="handset" role="group" :aria-label="t('training.demo')">
    <div class="screen">
      <div class="status" aria-hidden="true">
        <b>9:41</b>
        <span class="camera" />
        <svg viewBox="0 0 51 12" fill="currentColor">
          <path d="M0 11V8h2.5v3zM4 11V6h2.5v5zM8 11V4h2.5v7zM12 11V1h2.5v10zM17 4q6-6 13 0L28 6q-4.5-4-9 0zm3 3q3.5-3 7 0l-3.5 4z" />
          <rect x="33" y="1.5" width="16" height="9" rx="2" fill="none" stroke="currentColor" />
          <rect x="34.5" y="3" width="13" height="6" rx="1" />
          <path d="M50 4h1v4h-1z" />
        </svg>
      </div>
      <div class="brand" aria-hidden="true">
        <img src="/assets/logo.svg" alt="" width="24" height="24" draggable="false">
        LIFTAG
      </div>
      <div class="exercise">
        <slot />
        <strong>{{ t('training.liftName') }}</strong>
      </div>
      <div class="last">
        <span>{{ t('training.last') }}</span>
        <b>{{ n(47.5) }} kg × 8</b>
      </div>

      <div class="adjust">
        <HomeSetValue v-model="weight" field="weight" :step="2.5" :min="20" :max="300" />
        <HomeSetValue v-model="reps" field="reps" :step="1" :min="1" :max="30" />
      </div>

      <button type="button" class="log" @click="stamp++; $emit('log')">
        <svg :key="stamp" :class="{ stamp }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
          <path d="m3 12 6 6L21 6" pathLength="1" />
        </svg>
        {{ t('training.logSet') }}
      </button>

      <div class="volume">
        <div>
          {{ t('training.volume') }}
          <span class="sr-only">{{ change ? t('training.comparison', { change: n(change, { signDisplay: 'always' }) }) : t('training.matched') }}</span>
          <i v-if="change" :class="{ up: change > 0 }" aria-hidden="true">{{ n(change, { signDisplay: 'always' }) }}</i>
          <b :key="volume">{{ n(volume) }} kg</b>
        </div>
        <svg viewBox="0 0 250 53" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <defs>
            <linearGradient id="training-volume" x2="0" y2="1">
              <stop stop-color="currentColor" stop-opacity=".42" />
              <stop offset="1" stop-color="currentColor" stop-opacity="0" />
            </linearGradient>
          </defs>
          <!-- The dashes carry last time's volume across to the set being entered. -->
          <path class="mark" :d="`M5 ${last[1]}H245`" stroke-opacity=".5" stroke-dasharray="1 5" />
          <polyline class="mark" :points="history" stroke-opacity=".62" stroke-width="2.2" />
          <polygon :points="`${last[0]},53 ${last} ${latest} ${latest[0]},53`" fill="url(#training-volume)" />
          <path :d="`M${last}L${latest}`" stroke="currentColor" stroke-width="3.4" />
          <circle class="mark" :cx="last[0]" :cy="last[1]" r="3.4" fill="#101113" stroke-width="2" />
          <circle :cx="latest[0]" :cy="latest[1]" r="5" fill="currentColor" />
          <circle v-if="stamp" :key="stamp" class="ring" :cx="latest[0]" :cy="latest[1]" r="5" stroke="currentColor" stroke-width="2" />
        </svg>
      </div>
      <span class="home-line" aria-hidden="true" />
    </div>
  </div>
</template>

<style scoped>
.handset {
  position: absolute;
  inset: 0;
  container-type: inline-size;
}
.screen {
  position: absolute;
  inset: 0;
  border-radius: 14% / 6.8%;
  overflow: hidden;
  color: var(--chalk);
  background: #101113;
  font: 500 4.7cqw/1.1 var(--liftag-font-headline);
}
.screen::after {
  content: '';
  pointer-events: none;
  position: absolute;
  inset: 0;
  background: linear-gradient(125deg, #eff4f815, transparent 26%, transparent 62%, #ecf1f507 76%, transparent 90%);
}
.status {
  position: absolute;
  top: 2%;
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  padding-inline: 8%;
  font: 600 4.2cqw/1 var(--liftag-font-body);
}
.status svg { width: 19%; }
.camera {
  position: absolute;
  background: #020303;
  width: 29%;
  height: 8cqw;
  border-radius: 10cqw;
  left: 35.5%;
  top: -1.6cqw;
}
.brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5cqw;
  margin-block: 13cqw 2cqw;
  color: var(--liftag-primary);
  font-size: 6cqw;
  font-weight: 700;
  letter-spacing: -.05em;
}
.brand img { width: 8.3cqw; height: auto; }
.exercise { position: relative; }
.exercise strong {
  position: absolute;
  left: 6%;
  bottom: .4cqw;
  font-size: 8.7cqw;
  letter-spacing: -.045em;
}
.exercise strong:lang(sk) { font-size: 7.7cqw; }
.last, .volume div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: oklch(76% .005 105);
}
.last { margin: 3.6cqw 6% 0; }
.last b { color: var(--chalk); }
.adjust {
  display: grid;
  grid-template-columns: 1fr 1fr;
  height: 62cqw;
  margin: 4.5cqw 3% 3cqw;
}
.log {
  position: relative;
  width: 88%;
  margin: 0 6%;
  height: 17cqw;
  padding: 0 0 .6cqw;
  border: none;
  background: var(--liftag-primary);
  box-shadow: inset 0 .4cqw #ffffff8c, inset 0 -1.1cqw #59700080;
  color: var(--ink);
  font: 700 5.5cqw/1 var(--liftag-font-headline);
  letter-spacing: -.02em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2cqw;
  border-radius: 30cqw;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
/* The gaps around the button count as the button. */
.log::before { content: ''; position: absolute; inset: -3cqw 0 -4cqw; }
.log svg { width: 6cqw; }
.log:focus-visible { outline: .8cqw solid var(--chalk); outline-offset: .8cqw; }
@media (hover: hover) { .log:hover { background: oklch(94% .19 118); } }
.log:active { background: oklch(82% .2 122); box-shadow: inset 0 .8cqw #59700080; }
.volume { margin: 5.6cqw 6% 0; }
.volume div { gap: 2.4cqw; white-space: nowrap; }
.volume i { margin-left: auto; font-style: normal; }
.volume .up { color: var(--liftag-primary); }
.volume b { color: var(--chalk); }
.volume svg { width: 100%; display: block; overflow: visible; color: var(--liftag-primary); margin-top: 2.4cqw; }
.mark { stroke: var(--chalk); }
.ring { opacity: 0; transform-box: fill-box; transform-origin: center; }
@media (prefers-reduced-motion: no-preference) {
  .log { transition: background-color .2s, box-shadow .2s, transform .3s var(--ease); }
  .log:active { transform: translateY(.7cqw) scale(.985); transition-duration: .05s; }
  .volume b { animation: settle .26s var(--ease); }
  .stamp path { stroke-dasharray: 1; animation: draw .3s ease-out; }
  .ring { animation: ring .6s ease-out; }
}
@keyframes settle { from { opacity: .3; } }
@keyframes draw { from { stroke-dashoffset: 1; } }
@keyframes ring { from { opacity: 1; } to { opacity: 0; transform: scale(4); } }
.home-line {
  position: absolute;
  inset: auto 33% 1.6%;
  border-radius: 10px;
  height: 1.25cqw;
  background: var(--chalk);
}
/* Here the phone is about 130px wide. The controls take the room of the logo,
   which the page header already shows, and the text grows to stay readable. */
@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  .brand { display: none; }
  .exercise { margin-top: 12.5cqw; }
  .exercise strong { font-size: 10.6cqw; }
  .exercise strong:lang(sk) { font-size: 9.4cqw; }
  .last, .volume div { font-size: 6.4cqw; }
  .volume div { gap: 1.8cqw; letter-spacing: -.02em; }
  .last { margin-top: 2.4cqw; }
  .adjust { height: 69cqw; margin-block: 3.4cqw 2.4cqw; }
  .log { height: 26cqw; font-size: 7.8cqw; }
  .log::before { inset-block: -2.4cqw -5cqw; }
  .log svg { width: 8.4cqw; }
  .volume { margin-top: 5cqw; }
  .volume svg { margin-top: 1.6cqw; }
}
</style>
