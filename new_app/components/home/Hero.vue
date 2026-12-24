<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'
import { fitStack } from '~/lib/training/fit'
import { useTrainingFilm } from './useTrainingFilm'

const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const artwork = (name: string) => {
  const suffix = locale.value === 'sk' && name !== 'progress' ? '-sk' : ''
  return `/assets/training/${name}${suffix}.${name === 'sticker' ? 'png' : 'webp'}`
}
const emit = defineEmits<{ visible: [boolean] }>()
const names = ['lift', 'scan', 'log', 'progress'] as const
const weight = shallowRef(50)
const reps = shallowRef(8)
const logged = shallowRef(false)
const {
  scene, near, live, reduced, dragging, interactive, instructionActive, instructionAuto,
  paused, pause, play, select, step, down, move, release,
} = useTrainingFilm(weight, reps, artwork('sticker'))
watch(near, visible => emit('visible', visible))

const chapter = computed(() => names[scene.value])
const result = computed(() => logged.value && scene.value === 3)
const difference = computed(() => weight.value * reps.value - 47.5 * 8)
const comparison = computed(() => difference.value === 0
  ? t('training.matched')
  : t('training.comparison', { change: n(difference.value, { signDisplay: 'always' }) }))
// Fit the headings together so a shorter line expands along the width
// axis without moving the buttons or the phone between scenes.
const headings = computed(() => {
  const lines = names.flatMap(key => [t(`training.${key}.title`), t(`training.${key}.accent`)])
  if (result.value) lines.push(t('training.logged'), n(weight.value * reps.value) + ' kg')
  return fitStack(lines, { floor: 62, maxSize: .34, tracking: .004 })
})
const headline = computed(() => {
  const start = 2 * (result.value ? names.length : scene.value)
  return headings.value.slice(start, start + 2)
})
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

useHead({ link: [
  { rel: 'preload', as: 'font', href: '/assets/fonts/anybody.woff2', type: 'font/woff2', crossorigin: '' },
  { rel: 'preload', as: 'image', href: artwork('lift'), type: 'image/webp' },
] })
</script>

<template>
  <section class="training-hero" :data-scene="chapter" :aria-label="t('training.chapters')">
    <div class="training-layout">
      <div class="training-copy">
        <HomeStackText id="training-title" :lines="headline" :aria-label="t('training.lift.title') + ' ' + t('training.lift.accent')" />
        <div class="lead">
          <Transition name="copy">
            <p :key="lead">{{ lead }}</p>
          </Transition>
        </div>
        <span class="sr-only" role="status">{{ paused ? headline.map(line => line.text).join(' ') + ' ' + lead : '' }}</span>
        <div class="hero-cta">
          <NuxtLink :to="href('/get')" class="install">
            {{ t('training.download') }}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v13m-5-5 5 5 5-5M4 16v2q0 3 3 3h10q3 0 3-3v-2" /></svg>
          </NuxtLink>
          <button ref="action" type="button" class="try" @click="trySet">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path v-if="logged" d="M4 10a8 8 0 1 1 1 7M4 3v7h7" />
              <path v-else-if="interactive" d="m3 12 6 6L21 6" />
              <path v-else d="m6 4 13 8-13 8z" fill="currentColor" />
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
        @lostpointercapture="release"
        @keydown.left.prevent="step(-1)"
        @keydown.right.prevent="step(1)"
      >
        <canvas :style="{ visibility: live ? 'visible' : 'hidden' }" ref="canvas" aria-hidden="true" />
        <img v-if="!live" class="still" :src="artwork(chapter)" width="1440" height="1200" fetchpriority="high" alt="" draggable="false">
        <div
          ref="screen"
          class="logger-glass"
          :inert="!interactive"
          @pointerdown="pause"
          @focusin="pause"
        >
          <HomeSetLogger v-model:weight="weight" v-model:reps="reps" @log="logSet">
            <HomeInstructionPreview :active="instructionActive" :autoplay="instructionAuto" />
          </HomeSetLogger>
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
@font-face {
  font-family: Archivo;
  font-weight: 400 700;
  font-stretch: 100% 125%;
  font-display: swap;
  src: url('/assets/fonts/archivo.woff2') format('woff2');
}
.training-hero {
  --chalk: #fffdf6;
  --ink: #0c0e0e;
  --ease: cubic-bezier(.16, 1, .3, 1);
  --ease-in: cubic-bezier(.6, 0, .8, .2);
  --light: 119 165 214;
  padding-block: 0 !important;
  overflow: clip;
  isolation: isolate;
  position: relative;
  color: var(--chalk);
  background: #0c111a;
}
.training-hero[data-scene="scan"] { --light: 73 183 174; }
.training-hero[data-scene="log"] { --light: 116 126 222; }
.training-hero[data-scene="progress"] { --light: 243 161 86; }
.training-hero::before, .training-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -2;
}
.training-hero::before {
  background:
    radial-gradient(ellipse 75% 100% at 75% 15%, #304361, transparent 90%),
    linear-gradient(165deg, #0d1117 18%, #131e31 53%, #101620 79%, #0c1016 95%);
}
.training-hero::after {
  background: url("data:image/svg+xml,%3Csvg viewBox='0 0 165 165' width='165' height='165' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='t'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23t)' d='M0 0H165V165H0z'/%3E%3C/svg%3E") repeat;
  opacity: .31;
  mix-blend-mode: soft-light;
}
.training-layout {
  width: min(100%, 1860px);
  margin: auto;
  min-height: 100svh;
  padding: calc(86px + var(--liftag-safe-top)) max(5.65vw, var(--liftag-safe-right)) max(4.6svh, var(--liftag-safe-bottom)) max(5.65vw, var(--liftag-safe-left));
  display: grid;
  grid-template-columns: 43% 57%;
  grid-template-rows: minmax(auto, 1fr) auto;
  align-items: center;
}
.training-copy { position: relative; z-index: 1; pointer-events: none; }
.training-copy > * { pointer-events: auto; width: fit-content; }
.training-copy .sr-only { width: 1px; }
#training-title { width: min(91%, 65svh); }
.lead {
  position: relative;
  font: 400 clamp(17px, 1.36vw, 23px)/1.5 Archivo, var(--liftag-font-body);
  color: #d4d9e3;
  margin-top: clamp(24px, 3.65svh, 42px);
  max-width: min(23.5em, 99%);
  min-height: 3em;
}
.lead p { margin: 0; text-wrap: pretty; }
.lead .copy-leave-active { position: absolute; inset: 0; pointer-events: none; }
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
.hero-cta { display: flex; align-items: center; gap: 14px; margin-top: clamp(22px, 3.65svh, 42px); }
.hero-cta :is(a, button) {
  font: 650 clamp(16px, 1.18vw, 21px)/1 var(--liftag-font-headline);
  letter-spacing: -.035em;
  text-decoration: none;
  height: clamp(52px, 3.95vw, 67px);
  padding: 0 clamp(22px, 1.82vw, 36px);
  border-radius: 100px;
  gap: 13px;
  white-space: nowrap;
}
.hero-cta .install { background: var(--liftag-primary); color: var(--ink); gap: 20px; }
.hero-cta .try, .round { border: 1px solid #ffffff50; }
svg { width: 1.24em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
:is(button, a):focus-visible { outline: 2px solid var(--chalk); outline-offset: 5px; }
.studio {
  position: relative;
  justify-self: center;
  width: min(131%, 104svh, 1180px);
  margin: -7% 0 -7% 2.4%;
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
  inset: 4% 1%;
  background-color: rgb(var(--light) / .51);
  mask-image: radial-gradient(closest-side, black, transparent);
  transition: background-color 1s;
}
.studio::after {
  inset: 82% 16% 1%;
  background: radial-gradient(closest-side, #02060dc7, transparent);
  transition: inset 1s;
}
[data-scene="progress"] .studio::after { inset: 87% 22% 0; }
canvas, .still {
  display: block;
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mask-image: linear-gradient(transparent, black 7%, black 95%, transparent);
}
.logger-glass {
  position: absolute;
  width: 310px;
  height: 653px;
  left: calc(50% - 155px);
  top: calc(50% - 326.5px);
}
.logger-glass :deep(button:enabled) { cursor: pointer; }
.logger-glass[inert] { pointer-events: none; }
.fallback .logger-glass { opacity: 0 !important; }
[data-scene="log"] .fallback .logger-glass {
  opacity: 1 !important;
  clip-path: none !important;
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
.chapters { display: flex; gap: 10px; }
.chapters button {
  position: relative;
  padding-top: 16px;
  height: 46px;
  width: clamp(72px, 6.7vw, 126px);
  justify-content: flex-start;
  font: 550 clamp(13px, 1.015vw, 18px)/1 var(--liftag-font-headline);
  letter-spacing: -.015em;
  color: #b7bfcc;
}
.chapters button::before, .chapters button::after {
  position: absolute;
  content: '';
  inset: 1px 0 auto;
  height: 10px;
  color: #e0eeff50;
  background:
    linear-gradient(currentColor, currentColor) 0 center / 2px 100% no-repeat,
    repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 6.25%) 0 center / 100% 50% no-repeat;
}
.chapters button::after { clip-path: inset(0 100% 0 0); color: var(--liftag-primary); }
.chapters button[aria-pressed=true] { color: var(--liftag-primary); }
.chapters button[aria-pressed=true]::after { clip-path: inset(0 calc((1 - var(--played, 0)) * 100%) 0 0); }
.chapters button[aria-pressed=true]::before { color: #d3ff0075; }
.paused .chapters button[aria-pressed=true]::after { clip-path: none; }
.directions { display: flex; align-items: center; margin-left: auto; gap: 10px; }
.directions span { margin-right: 14px; font: 500 14px/1 var(--liftag-font-body); letter-spacing: -.02em; color: #cbceca; }
@media (hover: hover) {
  .hero-cta :is(a, button):hover, .round:hover { background-color: var(--chalk); color: var(--ink); transform: translateY(-2px); }
  .chapters button:hover { color: white; }
}
@media (prefers-reduced-motion: no-preference) {
  .lead p { transition: opacity .6s .22s, transform .9s .22s var(--ease); }
  @starting-style {
    .lead p { opacity: 0; transform: translateY(22px); }
  }
  .lead .copy-enter-from, .lead .copy-leave-to { opacity: 0; transform: translateY(22px); }
  .lead .copy-leave-active { transition: opacity .25s, transform .4s var(--ease-in); }
}
@media (min-width: 1860px) {
  .training-layout { padding-inline: 118px; }
}
@media (max-width: 1050px) {
  .training-layout { padding-inline: max(4vw, var(--liftag-safe-left)) max(4vw, var(--liftag-safe-right)); }
  .hero-cta { gap: 10px; }
  .studio { width: min(126%, 104svh); }
  .hero-cta :is(a, button) { padding-inline: 16px; gap: 10px; font-size: 15px; }
}
@media (min-width: 761px) and (max-width: 910px) {
  .hero-cta :is(a, button) { font-size: 14px; padding-inline: 12px; }
  .hero-cta .install svg { display: none; }
}
@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  .training-hero::before { background: radial-gradient(ellipse 105% 65% at 60% 65%, #314462, transparent); }
  .training-layout {
    grid-template-columns: 100%;
    grid-template-rows: auto 1fr auto;
    justify-items: center;
    padding: calc(99px + var(--liftag-safe-top)) 5% max(26px, var(--liftag-safe-bottom));
  }
  .training-copy { text-align: center; width: 100%; }
  .training-copy > * { margin-inline: auto; }
  #training-title { margin: 0 auto; width: min(100%, 44svh, 520px); }
  .lead { font-size: clamp(15px, 3.97vw, 19px); max-width: min(26em, 100%); line-height: 1.39; min-height: 2.78em; margin-top: 16px; }
  .lead p { text-wrap: balance; }
  .logger-glass { --hit-size: 58px; }
  .fallback .logger-glass { --hit-size: 24px; }
  .hero-cta { margin-top: 18px; }
  .hero-cta :is(a,button) { height: 48px; padding-inline: 16px; }
  .studio { width: min(126%, 52svh, 735px); min-width: min(116%, 370px); margin: -3% 0; }
  .console { width: 100%; gap: 14px; }
  .directions { display: none; }
  .chapters { flex: 1; gap: 6px; }
  .chapters button { width: auto; flex: 1; justify-content: center; font-size: 14px; }
  .play { width: 40px; height: 40px; }
}
@media (max-width: 760px) and (max-height: 780px) {
  .training-layout { padding-block: calc(86px + var(--liftag-safe-top)) max(12px, var(--liftag-safe-bottom)); }
  .lead, .hero-cta { margin-top: 12px; }
}
@media (max-width: 390px) {
  .hero-cta :is(a,button) { padding-inline: 11px; font-size: 14px; gap: 7px; height: 44px; }
  .chapters button { font-size: 13px; }
}
@media (max-width: 760px) and (max-height: 714px) {
  #training-title { width: min(100%, 41svh); }
  .studio { min-width: min(110%, 340px); margin: -5% 0; }
}
@media (max-width: 348px) {
  .hero-cta :is(a,button) { padding-inline: 10px; font-size: 13px; }
  .hero-cta .install svg { display: none; }
  .console { gap: 8px; }
  .chapters { gap: 4px; }
  .chapters button { font-size: 12px; }
  .lead { font-size: 14px; }
}
</style>
