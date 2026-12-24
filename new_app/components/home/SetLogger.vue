<script setup lang="ts">
import { setHistory } from '~/lib/training/setHistory'
import { en, sk } from '~/i18n/messages/trainingHero'

const weight = defineModel<number>('weight', { required: true })
const reps = defineModel<number>('reps', { required: true })
defineEmits<{ log: [] }>()
const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const volume = computed(() => weight.value * reps.value)
const points = computed(() => setHistory(volume.value).map(([x, y]) => [5 + x * 240, 50 - 44 * y]))
const line = computed(() => points.value.map(p => p.join(',')).join(' '))
const latest = computed(() => points.value.at(-1)!)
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
        <img src="/assets/img/lat-pulldown.webp" alt="" width="600" height="335" draggable="false">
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

      <button type="button" class="log" @click="$emit('log')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
          <path d="m3 12 6 6L21 6" />
        </svg>
        {{ t('training.logSet') }}
      </button>

      <div class="volume">
        <div>{{ t('training.volume') }} <b :key="volume">{{ n(volume) }} kg</b></div>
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
.adjust { height: 55cqw; }
.adjust {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  margin-inline: 3%;
}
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
@media (prefers-reduced-motion: no-preference) {
  .volume b { animation: note-in .45s var(--ease); }
}
@keyframes note-in { from { opacity: 0; transform: translateY(10px); } }
.home-line {
  position: absolute;
  inset: auto 33% 1.6%;
  border-radius: 10px;
  height: 1.25cqw;
  background: var(--chalk);
}
</style>
