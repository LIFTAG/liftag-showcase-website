<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'
import { useTrainingFilm } from './useTrainingFilm'

const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()
const emit = defineEmits<{ visible: [boolean] }>()
const names = ['lift', 'scan', 'log', 'progress'] as const
const weight = shallowRef(50)
const reps = shallowRef(8)
const logged = shallowRef(false)
const { scene, near, live, reduced, dragging, interactive, paused, pause, play, select, step, down, move, release } = useTrainingFilm(weight)
watch(near, visible => emit('visible', visible))

const chapter = computed(() => names[scene.value])
const result = computed(() => logged.value && scene.value === 3)
const difference = computed(() => weight.value * reps.value - 47.5 * 8)
const comparison = computed(() => difference.value === 0
  ? t('training.matched')
  : t('training.comparison', { change: n(difference.value, { signDisplay: 'always' }) }))
const title = computed(() => result.value ? t('training.logged') : t(`training.${chapter.value}.title`))
const accent = computed(() => result.value ? n(weight.value * reps.value) + ' kg' : t(`training.${chapter.value}.accent`))
const lead = computed(() => result.value
  ? t('training.result', { weight: n(weight.value), reps: reps.value }) + ' ' + comparison.value
  : t(`training.${chapter.value}.lead`))
const action = useTemplateRef<HTMLButtonElement>('action')

function trySet() {
  pause()
  if (interactive.value && !logged.value) return logSet()
  if (logged.value) {
    logged.value = false
    weight.value = 50
    reps.value = 8
  }
  select(2)
}

function logSet() {
  pause()
  logged.value = true
  action.value?.focus({ preventScroll: true })
  select(3)
}

useHead({ link: [{ rel: 'preload', as: 'image', href: '/assets/training/lift.webp', type: 'image/webp' }] })
</script>

<template>
  <section class="training-hero" :data-scene="chapter" :aria-label="t('training.chapters')">
    <div class="training-layout">
      <div class="training-copy">
        <h1 id="training-title" :aria-label="t('training.lift.title') + ' ' + t('training.lift.accent')">
          <span><b :key="title">{{ title }}</b></span>
          <span class="training-accent"><b :key="accent">{{ accent }}</b></span>
        </h1>
        <div class="lead">
          <p :key="lead">{{ lead }}</p>
        </div>
        <span class="sr-only" role="status">{{ paused ? title + ' ' + accent + ' ' + lead : '' }}</span>
        <div class="hero-cta">
          <NuxtLink :to="href('/get')" class="install">
            {{ t('training.download') }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13" /></svg>
          </NuxtLink>
          <button ref="action" type="button" class="try" @click="trySet">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path v-if="logged" d="M4 10a8 8 0 1 1 1 7M4 3v7h7" />
              <path v-else-if="interactive" d="m3 12 6 6L21 6" />
              <path v-else d="M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4M2 12h20" />
            </svg>
            {{ t(logged ? 'training.reset' : interactive ? 'training.logSet' : 'training.try') }}
          </button>
        </div>
      </div>
      <div
        ref="panel"
        class="studio"
        :class="{ fallback: !live, dragging }"
        @pointerdown="down"
        @pointermove="move"
        @pointerup="release"
        @pointercancel="release"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
      >
        <canvas :style="{ visibility: live ? 'visible' : 'hidden' }" ref="canvas" aria-hidden="true" />
        <img v-if="!live" class="still" :src="`/assets/training/${chapter}.webp`" width="1440" height="1200" fetchpriority="high" alt="" draggable="false">
        <div
          ref="screen"
          class="logger-glass"
          :inert="!interactive"
          @pointerdown="pause"
          @focusin="pause"
        >
          <HomeSetLogger v-model:weight="weight" v-model:reps="reps" @log="logSet" />
        </div>
      </div>
      <div ref="timeline" class="console" :class="{ paused }" role="group" :aria-label="t('training.chapters')" @keydown.left.prevent="step(-1)" @keydown.right.prevent="step(1)">
        <button v-if="!reduced" type="button" class="round play" :aria-label="t(paused ? 'training.play' : 'training.pause')" @click="play">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="paused" d="M8 5v14l11-7z" />
            <path v-else d="M7 5h3v14H7zM14 5h3v14h-3z" />
          </svg>
        </button>
        <div class="chapters">
          <button
            v-for="(key, index) in names"
            :key="key"
            type="button"
            :aria-pressed="scene === index"
            @click="select(index)"
          >
            {{ t(`training.${key}.label`) }}
          </button>
        </div>
        <div class="directions">
          <span>{{ t('training.drag') }}</span>
          <button v-for="direction in [-1, 1]" :key="direction" type="button" class="round" :aria-label="t(direction < 0 ? 'training.prev' : 'training.next')" @click="step(direction)">
            <svg viewBox="0 0 24 24" aria-hidden="true" :style="{ transform: direction < 0 ? 'rotate(180deg)' : '' }">
              <path d="M3 12h18m-8-8 8 8-8 8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.training-hero {
  --chalk: #f5f6ef;
  --ink: #0c0e0e;
  --ease: cubic-bezier(.16, 1, .3, 1);
  --light: 170 204 64;
  padding-block: 0 !important;
  overflow: clip;
  isolation: isolate;
  position: relative;
  color: var(--chalk);
  background: #080a0b;
}
.training-hero[data-scene="scan"] { --light: 40 202 156; }
.training-hero[data-scene="log"] { --light: 91 127 195; }
.training-hero[data-scene="progress"] { --light: 255 157 33; }
.training-hero::before, .training-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -2;
}
.training-hero::before {
  background: radial-gradient(ellipse 75% 100% at 82% 30%, #364049, #14191d 52%, transparent 98%);
}
.training-hero::after {
  background-color: rgb(var(--light) / .34);
  mask-image: radial-gradient(ellipse 54% 60% at 78% 53%, black, transparent 93%);
  transition: background-color 1.35s;
}
.training-layout {
  width: min(100%, 1860px);
  margin: auto;
  min-height: 100svh;
  padding: calc(86px + var(--liftag-safe-top)) max(6.6vw, var(--liftag-safe-right)) max(4.6svh, var(--liftag-safe-bottom)) max(6.6vw, var(--liftag-safe-left));
  display: grid;
  grid-template-columns: 43% 57%;
  grid-template-rows: minmax(auto, 1fr) auto;
  align-items: center;
}
.training-copy { position: relative; z-index: 1; pointer-events: none; }
.training-copy > * { pointer-events: auto; width: fit-content; }
.training-copy .sr-only { width: 1px; }
#training-title {
  margin: 0 0 0 -.044em;
  font: 650 clamp(68px, min(7.7vw, 13.6svh), 146px)/.98 var(--liftag-font-headline);
  letter-spacing: -.069em;
  word-spacing: .04em;
}
#training-title span, #training-title b {
  display: block;
  width: fit-content;
  white-space: nowrap;
  font-weight: inherit;
}
.training-accent { color: var(--liftag-primary); }
.lead {
  font: 400 clamp(17px, 1.36vw, 23px)/1.5 var(--liftag-font-body);
  letter-spacing: -.027em;
  color: #d3d5d4;
  margin-top: clamp(24px, 3.65svh, 42px);
  max-width: min(24em, 99%);
  min-height: 4.5em;
}
.lead p { margin: 0; text-wrap: pretty; }
button, .hero-cta a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  color: inherit;
  background: transparent;
  cursor: pointer;
  transition: color .25s, background-color .25s, border-color .25s, transform .38s var(--ease);
}
.hero-cta { display: flex; align-items: center; gap: 14px; margin-top: clamp(16px, 2.6svh, 32px); }
.hero-cta :is(a, button) {
  font: 650 clamp(16px, 1.18vw, 21px)/1 var(--liftag-font-headline);
  letter-spacing: -.035em;
  text-decoration: none;
  height: clamp(55px, 4.26vw, 72px);
  padding: 0 clamp(22px, 1.82vw, 36px);
  border-radius: 100px;
  gap: 13px;
  white-space: nowrap;
}
.hero-cta .install { background: var(--liftag-primary); color: var(--ink); gap: 26px; }
.hero-cta .try, .round { border: 1px solid #ffffff50; }
svg { width: 1.24em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
:is(button, a):focus-visible { outline: 2px solid var(--chalk); outline-offset: 5px; }
.studio {
  position: relative;
  justify-self: center;
  width: min(136%, 108svh, 1180px);
  margin: -7% 0 -7% 8%;
  aspect-ratio: 1.2;
  cursor: grab;
  user-select: none;
  touch-action: pan-y pinch-zoom;
  container-type: inline-size;
}
.studio.dragging { cursor: grabbing; }
.studio::before, .studio::after {
  content: '';
  position: absolute;
  pointer-events: none;
  z-index: -1;
}
.studio::before {
  inset: 9% 8%;
  background-color: rgb(var(--light) / .36);
  mask-image: radial-gradient(closest-side, black, transparent);
  transition: background-color 1s;
}
.studio::after {
  inset: 82% 9% 1%;
  background: radial-gradient(closest-side, #02030299, transparent);
}
canvas, .still { display: block; position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.logger-glass {
  position: absolute;
  width: 310px;
  height: 653px;
  left: calc(50% - 155px);
  top: calc(50% - 326.5px);
  cursor: auto;
}
.logger-glass[inert] { pointer-events: none; }
.fallback .logger-glass { opacity: 0 !important; }
[data-scene="log"] .fallback .logger-glass {
  opacity: 1 !important;
  width: 30%;
  height: auto;
  aspect-ratio: 310/653;
  left: 35%;
  top: 50%;
  transform: translateY(-50%) rotate(.092rad) !important;
  border-radius: 15% / 7%;
  box-shadow: 0 0 0 2px #111;
}
.console {
  grid-column: 1/-1;
  display: flex;
  gap: 2vw;
  align-items: center;
  position: relative;
  z-index: 1;
}
.round { width: 48px; height: 48px; border-radius: 50%; }
.play { width: 44px; height: 44px; }
.play svg { width: 17px; fill: currentColor; stroke: none; }
.chapters { display: flex; gap: 6px; }
.chapters button {
  position: relative;
  padding-top: 5px;
  height: 46px;
  width: clamp(76px, 7.3vw, 130px);
  justify-content: flex-start;
  font: 550 clamp(14px, 1.06vw, 19px)/1 var(--liftag-font-headline);
  letter-spacing: -.025em;
  color: #b7baba;
}
.chapters button::before, .chapters button::after {
  position: absolute;
  content: '';
  inset: 3px 0 auto;
  height: 2px;
  background: #ffffff33;
}
.chapters button::after { transform: scaleX(0); transform-origin: left; background: var(--liftag-primary); }
.chapters button[aria-pressed=true] { color: var(--liftag-primary); }
.chapters button[aria-pressed=true]::after { transform: scaleX(var(--played, 0)); }
.chapters button[aria-pressed=true]::before { background: #d3ff0052; }
.paused .chapters button[aria-pressed=true]::after { transform: none; }
.directions { display: flex; align-items: center; margin-left: auto; gap: 10px; }
.directions span { margin-right: 14px; font: 500 14px/1 var(--liftag-font-body); letter-spacing: -.02em; color: #cbceca; }
@media (hover: hover) {
  .hero-cta :is(a, button):hover, .round:hover { background-color: var(--chalk); color: var(--ink); transform: translateY(-2px); }
  .chapters button:hover { color: white; }
}
@media (prefers-reduced-motion: no-preference) {
  #training-title b { animation: rise .82s var(--ease) backwards; }
  #training-title .training-accent b { animation-delay: .065s; }
  .lead p { animation: reveal .8s var(--ease) backwards; }
}
@keyframes rise {
  from { transform: translateY(.5em); clip-path: inset(0 -10% 100%); opacity: 0; }
  to { transform: none; clip-path: inset(-30% -10%); opacity: 1; }
}
@keyframes reveal { from { transform: translateY(14px); opacity: 0; } }
@media (min-width: 1860px) {
  .training-layout { padding-inline: 118px; }
}
@media (max-width: 1050px) {
  .training-layout { padding-inline: max(4vw, var(--liftag-safe-left)) max(4vw, var(--liftag-safe-right)); }
  .hero-cta { gap: 10px; }
  .hero-cta :is(a, button) { padding-inline: 16px; gap: 10px; font-size: 15px; }
}
@media (max-width: 760px), (max-aspect-ratio: 4/5) {
  .training-hero::after { mask-image: radial-gradient(ellipse 85% 43% at 50% 68%, black, transparent); }
  .training-layout {
    grid-template-columns: 100%;
    grid-template-rows: auto 1fr auto;
    justify-items: center;
    padding: calc(90px + var(--liftag-safe-top)) 5% max(36px, var(--liftag-safe-bottom));
  }
  .training-copy { text-align: center; width: 100%; }
  .training-copy > * { margin-inline: auto; }
  #training-title { margin: 0 auto; font-size: min(16vw, 8.15svh, 100px); }
  #training-title span { margin: auto; }
  .lead { font-size: clamp(15px, 3.97vw, 19px); max-width: min(26em, 100%); line-height: 1.39; min-height: 4.17em; margin-top: 16px; }
  .lead p { text-wrap: balance; }
  .hero-cta { margin-top: 18px; }
  .hero-cta :is(a,button) { height: 48px; padding-inline: 16px; }
  .studio { width: min(138%, 59svh, 735px); min-width: min(125%, 410px); margin: -5% 0; }
  .console { width: 100%; gap: 14px; }
  .directions { display: none; }
  .chapters { flex: 1; }
  .chapters button { width: auto; flex: 1; justify-content: center; font-size: 14px; }
  .play { width: 40px; height: 40px; }
}
@media (max-width: 760px) and (max-height: 780px) {
  .training-layout { padding-top: calc(80px + var(--liftag-safe-top)); }
  .lead, .hero-cta { margin-top: 12px; }
}
@media (max-width: 390px) {
  .hero-cta :is(a,button) { padding-inline: 11px; font-size: 14px; gap: 7px; height: 44px; }
  .chapters button { font-size: 13px; }
}
@media (max-width: 348px) {
  .hero-cta :is(a,button) { padding-inline: 10px; font-size: 13px; }
  .hero-cta .install svg { display: none; }
  .console { gap: 8px; }
  .chapters { gap: 4px; }
  .chapters button { font-size: 12px; }
}
</style>
