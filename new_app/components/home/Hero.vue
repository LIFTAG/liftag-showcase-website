<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'
import { fitStack } from '~/lib/training/fit'
import { useTrainingFilm } from './useTrainingFilm'
import { useTrainingDemo } from './trainingDemo'

const { t, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const artwork = (name: string) => {
  const suffix = locale.value === 'sk' && name !== 'progress' ? '-sk' : ''
  return `/assets/training/${name}${suffix}.${name === 'sticker' ? 'png' : 'webp'}`
}
const names = ['lift', 'scan', 'log', 'progress'] as const
const { weight, reps, logged, reset } = useTrainingDemo()
const {
  scene, live, reduced, dragging, interactive, instructionActive, instructionAuto,
  paused, pause, play, select, step, down, move, release,
} = useTrainingFilm(weight, reps, artwork('sticker'))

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
// The plate on the back wall turns a quarter per scene, the way the film moves.
const turn = shallowRef(0)
watch(scene, (next, last) => { turn.value += (next - last + 5) % 4 - 1 })

function trySet() {
  pause()
  if (interactive.value && !logged.value) return logSet()
  if (logged.value) reset()
  select(2)
}

function logSet() {
  pause()
  logged.value = true
  action.value?.focus({ preventScroll: true })
  select(3)
}

useHead({ link: [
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
            <svg viewBox="0 0 24 24" aria-hidden="true"><path class="drop" d="M12 3v13m-5-5 5 5 5-5" /><path d="M4 16v2q0 3 3 3h10q3 0 3-3v-2" /></svg>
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
        <div class="backplate" aria-hidden="true">
          <div class="casting" />
          <svg class="bevels" viewBox="0 0 1000 1000" fill="none">
            <defs>
              <linearGradient id="plate-raised" x1=".22" y1="0" x2=".7" y2="1">
                <stop stop-color="#fffbea" stop-opacity=".62" />
                <stop offset=".42" stop-color="#fffbea" stop-opacity=".07" />
                <stop offset=".58" stop-opacity=".2" />
                <stop offset="1" stop-opacity=".75" />
              </linearGradient>
              <linearGradient id="plate-sunk" x1=".22" y1="0" x2=".7" y2="1">
                <stop stop-opacity=".8" />
                <stop offset=".5" stop-opacity=".25" />
                <stop offset=".64" stop-color="#dfe8ee" stop-opacity=".05" />
                <stop offset="1" stop-color="#dfe8ee" stop-opacity=".34" />
              </linearGradient>
              <linearGradient id="plate-stripe" x1=".2" y1="0" x2=".74" y2="1">
                <stop stop-color="#cf0" />
                <stop offset=".5" stop-color="#cf0" stop-opacity=".62" />
                <stop offset="1" stop-color="#cf0" stop-opacity=".2" />
              </linearGradient>
            </defs>
            <circle cx="500" cy="500" r="496" stroke="url(#plate-raised)" stroke-width="7" />
            <circle cx="500" cy="500" r="449" stroke="url(#plate-stripe)" stroke-width="5" />
            <circle cx="500" cy="500" r="436" stroke="url(#plate-sunk)" stroke-width="9" />
            <circle cx="500" cy="500" r="322" stroke="url(#plate-raised)" stroke-width="5" />
            <circle cx="500" cy="500" r="314" stroke="url(#plate-sunk)" stroke-width="10" />
          </svg>
          <svg class="lettering" viewBox="0 0 1000 1000" :style="{ transform: `rotate(${turn * 90}deg)` }">
            <defs><path id="plate-arc" d="M500 851A351 351 0 0 1 500 149A351 351 0 0 1 500 851" /></defs>
            <text v-for="i in 4" :key="i" :transform="`rotate(${i * 90} 500 500)`">
              <textPath href="#plate-arc" startOffset="50%">{{ i % 2 ? '20 KG' : 'LIFTAG' }}</textPath>
            </text>
          </svg>
        </div>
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
        <button v-if="!reduced" type="button" class="cell play" :aria-label="t(paused ? 'training.play' : 'training.pause')" @click="play">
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
        <span class="hint">{{ t('training.drag') }}</span>
        <div class="directions">
          <button v-for="direction in [-1, 1]" :key="direction" type="button" class="cell" :aria-label="t(direction < 0 ? 'training.prev' : 'training.next')" @click="step(direction)">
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
  --chalk: var(--liftag-chalk);
  --ink: var(--liftag-ink);
  --ease: cubic-bezier(.16, 1, .3, 1);
  --ease-in: cubic-bezier(.6, 0, .8, .2);
  --gutter: 5.65vw;
  --soft: oklch(78% .009 110);
  --key: 185 214 245;
  --grain: url("data:image/svg+xml,%3Csvg viewBox='0 0 165 165' width='165' height='165' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='t'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23t)' d='M0 0H165V165H0z'/%3E%3C/svg%3E");
  /* Light rolling over a turned steel bar, then the cross-cut grip. */
  --turned: linear-gradient(#fff9 8%, #fff3 30%, #0000 48%, #000c);
  --knurl:
    repeating-linear-gradient(52deg, #0009 0 1px, #0000 1px 3.5px),
    repeating-linear-gradient(-52deg, #0009 0 1px, #0000 1px 3.5px);
  padding-block: 0 !important;
  overflow: clip;
  isolation: isolate;
  position: relative;
  color: var(--chalk);
  background: var(--ink);
}
.training-hero[data-scene="scan"] { --key: 238 255 196; }
.training-hero[data-scene="progress"] { --key: 255 217 150; }
.training-hero::before, .training-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -2;
}
/* One overhead softbox on a graphite wall. The copy sits in its falloff. */
.training-hero::before {
  background:
    radial-gradient(ellipse 56% 90% at 76% 34%, oklch(38% .036 240), oklch(26% .018 222) 46%, transparent),
    linear-gradient(oklch(20% .008 210), var(--ink) 62%);
}
.training-hero::after {
  background: var(--grain);
  opacity: .26;
  mix-blend-mode: soft-light;
}
.training-layout {
  min-height: 100svh;
  padding:
    calc(86px + var(--liftag-safe-top))
    max(var(--gutter), var(--liftag-safe-right))
    max(4.2svh, var(--liftag-safe-bottom))
    max(var(--gutter), var(--liftag-safe-left));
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
  font: 400 clamp(17px, 1.36vw, 25px)/1.5 var(--liftag-font-body);
  color: oklch(87% .008 105);
  margin-top: clamp(24px, 3.65svh, 42px);
  max-width: min(23.5em, 99%);
  min-height: 3em;
}
.lead p { margin: 0; text-wrap: pretty; }
.lead .copy-leave-active { position: absolute; inset: 0; pointer-events: none; }

/* Buttons and transport share one shape: plates pushed together on a bar,
   rounded only at the two ends. */
button, .hero-cta a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  color: inherit;
  background: transparent;
  cursor: pointer;
  transition: color .2s, background-color .2s, transform .38s var(--ease);
}
.hero-cta, .directions { display: flex; gap: 3px; }
.hero-cta { margin-top: clamp(22px, 3.65svh, 42px); }
.hero-cta :is(a, button) {
  font: 650 clamp(16px, 1.18vw, 22px)/1 var(--liftag-font-body);
  font-stretch: 112%;
  letter-spacing: -.012em;
  text-decoration: none;
  height: clamp(54px, 4.1vw, 74px);
  padding: 0 clamp(20px, 1.75vw, 36px);
  gap: .8em;
  white-space: nowrap;
}
:is(.hero-cta, .directions) > :first-child { border-radius: 13px 3px 3px 13px; }
:is(.hero-cta, .directions) > :last-child { border-radius: 3px 13px 13px 3px; }
.hero-cta .install { background: var(--liftag-primary); color: var(--ink); }
.hero-cta .try, .cell {
  background-color: oklch(31% .007 200);
  box-shadow: inset 0 1px #ffffff2e, inset 0 -1px #0007;
}
svg { width: 1.24em; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
:is(button, a):focus-visible { outline: 2px solid var(--chalk); outline-offset: 4px; z-index: 1; }
:is(.hero-cta a, .hero-cta button, .cell):active { transform: translateY(2px); }

.studio {
  position: relative;
  justify-self: center;
  width: min(131%, 104svh, 1380px);
  margin: -7% 0 -7% 2.4%;
  aspect-ratio: 1.2;
  cursor: grab;
  user-select: none;
  touch-action: pan-y pinch-zoom;
  container-type: inline-size;
}
.studio.dragging { cursor: grabbing; }

/* The set: a bumper plate wider than the stage, lit from the same side as the
   props. Its light is fixed to the room, so only the moulded lettering turns. */
.backplate {
  position: absolute;
  z-index: -1;
  left: 8.5%;
  top: 49%;
  width: 98%;
  aspect-ratio: 1;
  transform: translateY(-50%);
  pointer-events: none;
  opacity: .46;
  mask-image: linear-gradient(transparent 5%, black 31% 57%, transparent 94%);
}
.backplate > * { position: absolute; inset: 0; width: 100%; height: 100%; }
.casting {
  overflow: hidden;
  border-radius: 50%;
  background:
    radial-gradient(closest-side, #0000 61%, #0005 63.5%, #0000 68%, #0000 82%, #0007 87%, #0000 88.5%, #ffffff14 94%, #0000 98%, #0008),
    conic-gradient(from 322deg, #fffbea38, #fffbea00 13%, #0000 30%, #cfe0ea1c 38%, #0000 47%, #0004 66%, #fffbea00 88%, #fffbea38),
    radial-gradient(circle at 40% 28%, oklch(43% .023 230), oklch(34% .015 233) 34%, oklch(26% .012 215) 68%, oklch(18% .008 210));
}
/* The key light travels across the casting with each scene. */
.casting::before, .casting::after { content: ''; position: absolute; inset: 0; }
.casting::before {
  inset: -12%;
  background-color: rgb(var(--key) / .24);
  mask-image: radial-gradient(ellipse 41% 38%, black, transparent);
  transform: translate(-11%, -12%);
}
[data-scene="scan"] .casting::before { transform: translate(3%, -13%); }
[data-scene="log"] .casting::before { transform: translate(-14%, -2%); }
[data-scene="progress"] .casting::before { transform: translate(0, -9%); }
.casting::after { background: var(--grain); opacity: .13; mix-blend-mode: overlay; }
.lettering { transform-origin: 50%; }
.lettering text {
  font: 900 80px var(--liftag-font-display);
  font-variation-settings: 'wdth' 128;
  letter-spacing: .055em;
  text-anchor: middle;
  fill: #fffdf01a;
  stroke: #0002;
  stroke-width: 6px;
  paint-order: stroke;
}
/* Contact shade between the props and the plate. */
.studio::after {
  content: '';
  position: absolute;
  inset: 10% 6%;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(closest-side, #040503e0, #04050394 45%, transparent);
  transform: translate(3%, 9%) rotate(-27deg) scale(1, .55);
}
[data-scene="scan"] .studio::after { transform: translate(3%, 7%) rotate(8deg) scale(.68, .95); }
[data-scene="log"] .studio::after { transform: translate(4%, 6%) rotate(5deg) scale(.55, 1.12); }
[data-scene="progress"] .studio::after { transform: translate(0, 47%) rotate(0deg) scale(.62, .2); }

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

/* Playback is a knurled bar. Smooth ring marks split it into the four scenes
   and a lime collar slides along the one that is playing. */
.console {
  grid-column: 1/-1;
  display: flex;
  gap: clamp(18px, 1.9vw, 34px);
  align-items: center;
  position: relative;
  z-index: 1;
}
.cell { width: 50px; height: 50px; flex: none; }
.play { border-radius: 13px; }
.play svg { width: 18px; fill: currentColor; stroke: none; }
.chapters {
  position: relative;
  flex: 1;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}
.chapters::before, .chapters button::before {
  content: '';
  position: absolute;
  height: 12px;
  top: 5px;
  inset-inline: 0;
  border-radius: 2px;
  background: var(--turned), var(--knurl), #84867d;
}
.chapters::before {
  background:
    var(--turned),
    linear-gradient(90deg, #a9aba2 5px, #0000 5px calc(100% - 5px), #a9aba2 0) 0 0 / 25% 100%,
    var(--knurl),
    #6d6f67;
  box-shadow: 0 5px 9px #0009;
}
.chapters button {
  position: relative;
  height: 52px;
  padding: 24px 5px 0;
  justify-content: flex-start;
  font: 600 clamp(14px, 1.05vw, 19px)/1 var(--liftag-font-body);
  font-stretch: 108%;
  color: var(--soft);
}
.chapters button::before {
  inset-inline: 5px;
  border-radius: 0;
  background: var(--turned), var(--knurl), var(--liftag-primary);
  clip-path: inset(0 100% 0 0);
}
.chapters button::after {
  content: '';
  position: absolute;
  top: 0;
  inset-inline: 5px;
  height: 22px;
  background: linear-gradient(#f0ffa8, var(--liftag-primary) 24% 60%, #6f8b00) 0 0 / 9px 100% no-repeat;
  opacity: 0;
}
.chapters button[aria-pressed=true] { color: var(--chalk); }
.chapters button[aria-pressed=true]::before { clip-path: inset(0 calc((1 - var(--played, 0)) * 100%) 0 0); }
.chapters button[aria-pressed=true]::after { opacity: 1; transform: translateX(calc(var(--played, 0) * 100%)); }
.paused .chapters button[aria-pressed=true]::before { clip-path: none; }
.paused .chapters button::after { display: none; }
.hint { flex: none; font: 500 clamp(14px, 1vw, 17px)/1 var(--liftag-font-body); color: var(--soft); }

@media (hover: hover) {
  .hero-cta :is(a, button):hover, .cell:hover { background-color: var(--chalk); color: var(--ink); }
  .chapters button:hover { color: white; }
  .install:hover .drop { transform: translateY(2.5px); }
}
@media (prefers-reduced-motion: no-preference) {
  .drop { transition: transform .38s var(--ease); }
  .lettering { transition: transform 1.5s var(--ease); will-change: transform; }
  .casting::before { transition: transform 1.5s var(--ease), background-color 1.2s; }
  .studio::after { transition: transform 1.1s var(--ease); }
  .lead p { transition: opacity .6s .22s, transform .9s .22s var(--ease); }
  @starting-style {
    .lead p { opacity: 0; transform: translateY(22px); }
  }
  .lead .copy-enter-from, .lead .copy-leave-to { opacity: 0; transform: translateY(22px); }
  .lead .copy-leave-active { transition: opacity .25s, transform .4s var(--ease-in); }
}
@media (max-width: 1050px) {
  .studio { width: min(126%, 104svh); }
  .hero-cta :is(a, button) { padding-inline: 16px; font-size: 15px; }
  .hint { display: none; }
}
@media (min-width: 761px) and (max-width: 910px) and (orientation: landscape) {
  .hero-cta :is(a, button) { font-size: 14px; padding-inline: 12px; }
  .hero-cta .install svg { display: none; }
}
@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  .training-hero::before {
    background:
      radial-gradient(ellipse 120% 50% at 64% 54%, oklch(35% .006 170), oklch(24% .007 200) 55%, transparent),
      linear-gradient(oklch(19% .008 210), var(--ink) 80%);
  }
  .training-layout {
    grid-template-columns: 100%;
    grid-template-rows: auto 1fr auto;
    justify-items: center;
    padding-block: calc(99px + var(--liftag-safe-top)) max(22px, var(--liftag-safe-bottom));
  }
  .training-copy { width: 100%; }
  #training-title { width: min(100%, 44svh, 520px); }
  .lead { font-size: clamp(15px, 3.97vw, 20px); max-width: min(26em, 100%); line-height: 1.39; min-height: 2.78em; margin-top: 16px; }
  .logger-glass { --hit-size: 58px; }
  .fallback .logger-glass { --hit-size: 24px; }
  .hero-cta { margin-top: 18px; }
  .hero-cta :is(a, button) { height: 50px; padding-inline: 18px; font-stretch: 104%; gap: .6em; }
  .studio { width: min(126%, 52svh, 735px); min-width: min(116%, 370px); margin: -3% 0; }
  .backplate { left: 0; width: 112%; mask-image: linear-gradient(transparent 3%, black 24%, black 62%, transparent 94%); }
  .console { width: 100%; gap: 14px; }
  .directions, .hint { display: none; }
  .cell { width: 46px; height: 46px; }
}
@media (max-width: 760px) {
  .training-hero { --gutter: 20px; }
  .hero-cta { width: 100%; }
  .hero-cta > * { flex: 1 1 auto; }
  .chapters button { font-size: 14px; font-stretch: 100%; }
}
@media (max-width: 760px) and (max-height: 780px) {
  .training-layout { padding-block: calc(86px + var(--liftag-safe-top)) max(12px, var(--liftag-safe-bottom)); }
  .lead, .hero-cta { margin-top: 12px; }
}
@media (max-width: 390px) {
  .hero-cta :is(a, button) { padding-inline: 8px; font-size: 14px; height: 46px; }
  .chapters button { font-size: 13px; }
}
@media (max-width: 760px) and (max-height: 714px) {
  #training-title { width: min(100%, 41svh); }
  .studio { min-width: min(110%, 340px); margin: -5% 0; }
}
@media (max-width: 348px) {
  .hero-cta :is(a, button) { font-size: 13px; }
  .hero-cta .install svg { display: none; }
  .console { gap: 10px; }
  .chapters button { font-size: 12px; padding-inline: 3px 0; }
  .lead { font-size: 14px; }
}
</style>
