<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'

const weight = defineModel<number>('weight', { required: true })
const reps = defineModel<number>('reps', { required: true })
const props = defineProps<{ logged: boolean, machine: boolean, scanning: boolean }>()
defineEmits<{ toggle: [] }>()

const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })

// One sample session per point. Compare volume so an extra rep counts too.
const previousWeight = computed(() => props.machine ? 47.5 : 77.5)
const previousVolume = computed(() => previousWeight.value * 8)
const volume = computed(() => weight.value * reps.value)
const change = computed(() => volume.value - previousVolume.value)
const comparison = computed(() => change.value === 0
  ? t('training.matched')
  : t('training.comparison', { change: n(change.value, { signDisplay: 'always' }) }))

const points = computed(() => {
  const values = props.machine
    ? [280, 300, 290, 330, 355, 360, 355, previousVolume.value]
    : [480, 520, 510, 555, 560, 600, 590, previousVolume.value]
  if (props.logged) values.push(volume.value)
  const min = Math.min(...values)
  const range = Math.max(...values) - min
  return values.map((v, i) => [5 + i * 30, 50 - 44 * (v - min) / range])
})
const line = computed(() => points.value.map(p => p.join(',')).join(' '))
const latest = computed(() => points.value.at(-1)!)
</script>

<template>
  <div class="handset">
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
        <img src="/assets/logo.svg" alt="" width="24" height="24">
        LIFTAG
      </div>
      <div class="exercise">
        <img :src="machine ? '/assets/img/lat-pulldown.webp' : '/assets/img/bench-press.webp'" alt="" width="600" height="335">
        <strong>{{ t(machine ? 'training.pulldown' : 'training.bench') }}</strong>
      </div>
      <div class="last">
        <span>{{ t('training.last') }}</span>
        <b>{{ n(previousWeight) }} kg × 8</b>
      </div>

      <div v-if="!logged" class="adjust">
        <HomeSetValue v-model="weight" field="weight" :step="2.5" :min="20" :max="300" />
        <HomeSetValue v-model="reps" field="reps" :step="1" :min="1" :max="30" />
      </div>
      <div v-else class="summary">
        <span class="complete">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M7 12l3 3 7-7" />
          </svg>
          {{ t('training.logged') }}
        </span>
        <strong>{{ n(weight) }} kg × {{ reps }}</strong>
        <span>{{ comparison }}</span>
      </div>

      <button type="button" class="log" @click="$emit('toggle')">
        <svg v-if="logged" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
          <path d="M4 10a8 8 0 1 1 1 7M4 3v7h7" />
        </svg>
        <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
          <path d="m3 12 6 6L21 6" />
        </svg>
        {{ t(logged ? 'training.reset' : 'training.log') }}
      </button>

      <div class="volume" :key="String(logged)">
        <div>{{ t('training.volume') }} <b>{{ n(logged ? volume : previousVolume) }} kg</b></div>
        <svg viewBox="0 0 250 60" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="training-volume" x2="0" y2="1">
              <stop stop-color="currentColor" stop-opacity=".28" />
              <stop offset="1" stop-color="currentColor" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path d="M5 6H245M5 29H245M5 52H245" stroke="currentColor" stroke-opacity=".14" stroke-dasharray="3 4" />
          <polygon :points="`5,60 ${line} ${latest[0]},60`" fill="url(#training-volume)" />
          <polyline :points="line" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" />
          <circle :cx="latest[0]" :cy="latest[1]" r="4.4" fill="currentColor" />
        </svg>
      </div>
      <div v-if="scanning" class="viewfinder" aria-hidden="true">
        <img src="/assets/screens/qr-scan-560.webp" alt="">
        <span>{{ t('training.scanning') }}</span>
      </div>
      <span class="home-line" aria-hidden="true" />
      <span class="sr-only" role="status">{{ logged ? t('training.logged') + '. ' + comparison : '' }}</span>
    </div>
  </div>
</template>

<style scoped>
.handset {
  position: relative;
  container-type: inline-size;
  aspect-ratio: .487;
  border-radius: 17% / 8.3%;
  padding: 2.8%;
  background: linear-gradient(132deg, #a5a8aa, #3a3b3e 15%, #151618 32%, #434445 56%, #f6f7ee 74%, #2c302f 86%);
  box-shadow: inset 1px 1px 1px #e1e3dc, inset -1px -1px 2px #848383, 0 32px 55px #010501ab, -13px 10px 24px #02030393;
}
.handset::before, .handset::after {
  content: '';
  position: absolute;
  z-index: -1;
}
.handset::before {
  inset: .1% .4% -.25% -3.1%;
  border-radius: inherit;
  background: linear-gradient(#484a4a, #e1e4dc 3%, #686b6b 6%, #383c3e 11%, #808686 32%, #272a2a 81%, #111415 91%, #818683 97%, #1c1e1e);
  box-shadow: inset 1px 0 2px #e9eee2;
}
.handset::after {
  left: -3.6%;
  top: 23%;
  width: 1.5%;
  height: 7%;
  border-radius: 40%;
  background: linear-gradient(90deg, #202324, #959992 55%, #1d1e20);
  box-shadow: 0 1px 1px #161718, 0 18cqw 0 #343635, -1px 18cqw 2px #b1b1b1;
}
.screen {
  position: absolute;
  inset: 1.42% 2.9%;
  border-radius: 15.5% / 7.4%;
  overflow: hidden;
  color: var(--chalk);
  background: oklch(17.5% .003 114);
  box-shadow: 0 0 0 2.1cqw #060708;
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
.exercise img {
  width: 100%;
  height: 51cqw;
  object-fit: cover;
  mask-image: linear-gradient(transparent, black 15%, black 57%, transparent);
}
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
.last { margin: 3cqw 6% 0; }
.last b { color: var(--chalk); }
.adjust, .summary { height: 55cqw; }
.adjust {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  margin-inline: 3%;
}
.summary {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 3cqw;
  color: var(--liftag-primary);
}
.complete {
  display: flex;
  align-items: center;
  font-size: 6cqw;
  font-weight: 700;
  gap: 2cqw;
}
.complete svg { width: 7cqw; height: auto; }
.summary strong { font-size: 11cqw; color: var(--chalk); letter-spacing: -.04em; }
.log {
  width: 88%;
  margin: 0 6%;
  min-height: max(40px, 16cqw);
  border: none;
  background: var(--liftag-primary);
  color: var(--ink);
  font: 700 5.5cqw/1 var(--liftag-font-headline);
  letter-spacing: -.02em;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 2cqw;
  border-radius: 30cqw;
  transition: background .2s;
}
.log svg { width: 6cqw; }
.log:active { background: oklch(78% .19 113); }
.log:focus-visible { outline: 2px solid var(--chalk); outline-offset: 3px; }
@media (hover: hover) { .log:hover { background: var(--chalk); } }
.volume {
  margin: 6cqw 6% 0;
  font-size: 4.4cqw;
}
.volume svg { width: 100%; display: block; color: var(--liftag-primary); margin-top: 3cqw; }
.volume b { color: var(--liftag-primary); }
.viewfinder {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: var(--ink);
  color: var(--liftag-primary);
  text-transform: uppercase;
  letter-spacing: .12em;
  font: 600 4.3cqw var(--liftag-font-mono);
}
.viewfinder img { position: absolute; width: 100%; height: 100%; object-fit: cover; }
.viewfinder span {
  position: absolute;
  top: 30%;
  padding: 1.8cqw 6cqw;
  border-radius: 20cqw;
  background: var(--ink);
}
.viewfinder::after {
  content: '';
  position: absolute;
  top: 35%;
  width: 60%;
  height: 28%;
  background: linear-gradient(transparent 65%, oklch(90% .21 111 / .46));
  border-bottom: 2px solid var(--liftag-primary);
}
.home-line {
  position: absolute;
  inset: auto 33% 1.6%;
  border-radius: 10px;
  height: 1.25cqw;
  background: var(--chalk);
}
@media (prefers-reduced-motion: no-preference) {
  .viewfinder::after { animation: sweep .87s ease-in-out alternate 2; }
  .summary { animation: complete .5s var(--ease); }
  .volume polyline { animation: trace .8s var(--ease) backwards; stroke-dasharray: 400; }
}
@keyframes sweep { from { transform: translateY(-90%) scaleY(.5); } }
@keyframes complete { from { transform: translateY(10%); opacity: 0; } }
@keyframes trace { from { stroke-dashoffset: 400; } }
</style>
