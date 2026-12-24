<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()

// One chest day in the app, in the order a lifter meets the screens. `tap` is
// the control on that screen that leads to the next one: x, y, width, height
// and corner radius. `look` is the height a cropped phone centres on. Both are
// pixels of the 800 × 1739 captures. `finger` is where on the control the tap
// lands, in percent, clear of its label.
const WIDTH = 800
const HEIGHT = 1739
const SCREENS = [
  { name: 'exercises', tap: [407, 317, 365, 243, 16], finger: [50, 50], look: 300 },
  { name: 'active-session', tap: [33, 796, 734, 141, 30], finger: [60, 50], look: 850 },
  { name: 'log-set', tap: [28, 1046, 744, 111, 56], finger: [84, 50], look: 830 },
  { name: 'history', tap: [563, 821, 63, 63, 32], finger: [50, 50], look: 690 },
  { name: 'progression', tap: [56, 988, 716, 310, 24], finger: [80, 70], look: 1130 },
] as const
const equipment = ['shaker', 'pencil', 'timer', 'change', 'medal'] as const
const LAST = SCREENS.length - 1
const SIZES = '(min-width: 960px) min(27vw, 380px), min(82vw, 340px)'
const SWIPE = 40

const steps = computed(() =>
  (tm('marketing.lifters.steps') as Array<{ title: string, body: string, alt: string }>).map((step, i) => {
    const src = `/assets/screens/${SCREENS[i]!.name}`
    return {
      title: rt(step.title),
      body: rt(step.body),
      alt: rt(step.alt),
      src: `${src}.webp`,
      srcset: `${src}-360.webp 360w, ${src}-560.webp 560w, ${src}-640.webp 640w, ${src}.webp 800w`,
    }
  }),
)

const active = ref(0)
const previous = ref(-1)
/** Set when the phone itself was tapped, so the next screen opens from there. */
const tapped = ref(false)
const spot = useTemplateRef<HTMLElement>('spot')

const spotStyle = computed(() => {
  const { tap: [x, y, width, height, radius], finger } = SCREENS[active.value]!
  return {
    '--finger-x': `${finger[0]}%`,
    '--finger-y': `${finger[1]}%`,
    left: `${x / WIDTH * 100}%`,
    top: `${y / HEIGHT * 100}%`,
    width: `${width / WIDTH * 100}%`,
    height: `${height / HEIGHT * 100}%`,
    borderRadius: `calc(var(--device) * ${radius / WIDTH})`,
  }
})
const phoneStyle = computed(() => {
  const { tap: [x, y, width, height], finger } = SCREENS[Math.max(0, previous.value)]!
  return {
    '--look': SCREENS[active.value]!.look / WIDTH,
    '--from-x': `${(x + width * finger[0] / 100) / WIDTH * 100}%`,
    '--from-y': `${(y + height * finger[1] / 100) / HEIGHT * 100}%`,
  }
})

function show(index: number, fromPhone = false) {
  if (index === active.value || index < 0 || index > LAST) return
  previous.value = active.value
  active.value = index
  tapped.value = fromPhone
}

async function advance() {
  show(active.value + 1, true)
  if (active.value < LAST) return
  // The last screen's control is a link, so keyboard focus has to move to it.
  await nextTick()
  spot.value?.focus({ preventScroll: true })
}

let start: { x: number, y: number } | null = null
let swiped = false

function down(event: PointerEvent) {
  swiped = false
  start = event.pointerType === 'mouse' ? null : { x: event.clientX, y: event.clientY }
}

function up(event: PointerEvent) {
  if (!start) return
  const dx = event.clientX - start.x
  const dy = event.clientY - start.y
  start = null
  if (Math.abs(dx) < SWIPE || Math.abs(dx) < Math.abs(dy)) return
  swiped = true
  show(active.value + (dx < 0 ? 1 : -1))
}

/** A swipe that starts on the tap target must not count as a tap as well. */
function guard(event: MouseEvent) {
  if (!swiped) return
  swiped = false
  event.preventDefault()
  event.stopPropagation()
}
</script>

<template>
  <section data-studio id="lifters" class="lifters">
    <div class="container">
      <div class="lifters__grid">
        <div class="lifters__intro">
          <h2 class="display lifters__title">{{ t('marketing.lifters.title') }}</h2>
          <p class="lifters__lead">{{ t('marketing.lifters.lead') }}</p>
        </div>

        <div
          class="lifters__stage"
          role="group"
          :aria-label="t('marketing.lifters.screens')"
          @pointerdown="down"
          @pointerup="up"
          @pointercancel="start = null"
          @click.capture="guard"
        >
          <div class="kit" aria-hidden="true">
            <div class="dial-face" :style="{ '--step': active }" />
            <div class="kit-item" data-travel="44">
              <img v-for="(prop, i) of equipment" :key="prop" :class="{ current: active === i }"
                :src="`/assets/training/props/${prop}.webp`" width="384" height="384" loading="lazy" alt="">
            </div>
            <div class="step-number" :key="active">0{{ active + 1 }}<small> / 0{{ equipment.length }}</small></div>
          </div>
          <div
            class="lifters__phone"
            :class="{ 'is-moving': previous >= 0, 'is-upward': previous > active, 'is-tapped': tapped }"
            :style="phoneStyle"
          >
            <img
              v-for="(step, i) in steps"
              :key="step.src"
              :class="{ 'is-active': active === i, 'is-previous': previous === i }"
              :src="step.src"
              :srcset="step.srcset"
              :sizes="SIZES"
              :alt="step.alt"
              :width="WIDTH"
              :height="HEIGHT"
              loading="lazy"
              decoding="async"
              draggable="false"
            >
            <button
              v-if="active < LAST"
              type="button"
              class="lifters__spot"
              :style="spotStyle"
              :aria-label="steps[active + 1]!.title"
              @click="advance"
            />
            <a
              v-else
              ref="spot"
              href="#progress"
              class="lifters__spot"
              :style="spotStyle"
              :aria-label="t('marketing.progress.title')"
            />
          </div>
          <span class="sr-only" role="status">{{ tapped ? `${steps[active]!.title}. ${steps[active]!.body}` : '' }}</span>
        </div>

        <ol class="lifters__steps">
          <li v-for="(step, i) in steps" :key="step.src" class="step" :class="{ 'is-active': active === i }">
            <h3 class="step__title">
              <button
                type="button"
                class="step__label"
                :aria-expanded="active === i"
                :aria-disabled="active === i || undefined"
                :aria-controls="`lifters-step-${i}`"
                @click="show(i)"
              >
                {{ step.title }}
                <span class="step__hole" aria-hidden="true" />
              </button>
            </h3>
            <div :id="`lifters-step-${i}`" class="step__fold">
              <div class="step__body">
                <p>
                  {{ step.body }}
                  <i18n-t v-if="i === 0" keypath="marketing.lifters.libraryPrompt" tag="span">
                    <template #pullUp>
                      <NuxtLink :to="href('/exercises/pull-up')">{{ t('marketing.lifters.libraryLinkPullUp') }}</NuxtLink>
                    </template>
                    <template #overheadPress>
                      <NuxtLink :to="href('/exercises/standing-barbell-overhead-press')">{{ t('marketing.lifters.libraryLinkOverheadPress') }}</NuxtLink>
                    </template>
                    <template #romanianDeadlift>
                      <NuxtLink :to="href('/exercises/barbell-romanian-deadlift-rdl')">{{ t('marketing.lifters.libraryLinkRomanianDeadlift') }}</NuxtLink>
                    </template>
                  </i18n-t>
                </p>
                <NuxtLink v-if="i === 0" :to="href('/exercises')" class="step__link">
                  {{ t('marketing.lifters.libraryLink') }}
                </NuxtLink>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lifters {
  overflow: clip;
  padding-block: 0;
  color: var(--liftag-chalk);
  background: var(--liftag-ink);
}

.lifters__grid {
  --device: min(82vw, 340px);
  --slab: clamp(50px, 13.6vw, 64px);
}

.lifters__intro {
  padding-block: clamp(64px, 18vw, 96px) 32px;
}

.lifters__title {
  font-size: clamp(38px, 13vw, 88px);
}

.lifters__lead {
  max-width: 36em;
  margin: 18px 0 0;
  font-size: clamp(17px, 1.3vw, 20px);
  line-height: 1.5;
  color: color-mix(in oklch, var(--liftag-chalk) 80%, var(--liftag-ink));
  text-wrap: pretty;
}

/* Small screens: a close-up of the phone that pans to the part each step is
   about, so the app's own type stays readable and all five steps still fit
   under it. */
.lifters__stage {
  --window: clamp(300px, 41svh, 430px);
  position: relative;
  height: var(--window);
  margin-inline: calc(50% - 50vw);
  overflow: clip;
  touch-action: pan-y;
  background: var(--liftag-primary);
}

.lifters__phone {
  position: relative;
  width: var(--device);
  aspect-ratio: 800 / 1739;
  margin-inline: auto;
  border-radius: calc(var(--device) * 0.13);
  background: var(--liftag-ink);
  box-shadow:
    0 0 0 calc(var(--device) * 0.026) var(--liftag-ink),
    0 0 0 calc(var(--device) * 0.026 + 1.5px) oklch(42% 0.01 210);
  transform: translateY(clamp(
    var(--window) - var(--device) * 2.174 - 32px,
    var(--window) / 2 - var(--device) * var(--look),
    32px
  ));
  transition: transform 760ms var(--ease-out-expo);
}

.lifters__phone img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  visibility: hidden;
  user-select: none;
  -webkit-user-select: none;
}

.lifters__phone img.is-previous {
  z-index: 1;
  visibility: visible;
}

.lifters__phone img.is-active {
  z-index: 2;
  visibility: visible;
}

.is-moving img.is-active {
  animation: lifters-screen-rise 620ms var(--ease-out-expo);
}

.is-moving.is-upward img.is-active {
  animation-name: lifters-screen-drop;
}

/* Tapping the phone opens the next screen from under the finger. */
.is-moving.is-tapped img.is-active {
  animation: lifters-screen-open 720ms var(--ease-out-quart);
}

/* The app's own button is the control. It gets a chalk edge and a fingertip
   that presses it; on the next screen both glide to the next button. */
.lifters__spot {
  position: absolute;
  z-index: 3;
  display: block;
  box-sizing: border-box;
  padding: 0;
  border: 0;
  background: none;
  box-shadow: 0 0 0 2px var(--liftag-chalk);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    left 620ms var(--ease-out-expo),
    top 620ms var(--ease-out-expo),
    width 620ms var(--ease-out-expo),
    height 620ms var(--ease-out-expo),
    border-radius 620ms var(--ease-out-expo),
    background-color 160ms ease;
}

.lifters__spot::before,
.lifters__spot::after {
  content: '';
  position: absolute;
  left: var(--finger-x);
  top: var(--finger-y);
  width: 48px;
  height: 48px;
  margin: -24px 0 0 -24px;
  border-radius: 50%;
}

.lifters__spot::before {
  background: color-mix(in oklch, var(--liftag-chalk) 42%, transparent);
  box-shadow: inset 0 0 0 2px var(--liftag-chalk), 0 3px 12px #0008;
  animation: lifters-press 2.4s var(--ease-out-quart) infinite;
}

.lifters__spot::after {
  box-shadow: 0 0 0 2px var(--liftag-chalk);
  opacity: 0;
  animation: lifters-ripple 2.4s var(--ease-out-quart) infinite;
}

.lifters__spot:active {
  background: color-mix(in oklch, var(--liftag-chalk) 26%, transparent);
}

.lifters__spot:focus-visible {
  outline: 3px solid var(--liftag-primary);
  outline-offset: 3px;
}

/* The steps are plates on a weight stack: the chosen one is lime and pinned. */
.lifters__steps {
  margin: 0;
  padding: 0 0 28px;
  list-style: none;
}

.step {
  position: relative;
  isolation: isolate;
  transition: color 220ms ease;
}

.step::before,
.step::after {
  content: '';
  position: absolute;
  z-index: -1;
  inset-inline: calc(50% - 50vw);
  pointer-events: none;
}

.step::before {
  inset-block: 0;
  background: var(--liftag-primary);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform 460ms var(--ease-out-expo);
}

.step::after {
  top: 0;
  height: 1px;
  background: var(--liftag-rule);
}

/* Under an open first step this is the ledge the phone stands behind. */
.step:first-child::after {
  height: 3px;
  background: var(--liftag-ink);
}

.step.is-active {
  color: var(--liftag-ink);
}

.step.is-active::before {
  transform: none;
}

.step__title {
  margin: 0;
}

.step__label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  height: var(--slab);
  padding: 0;
  border: 0;
  font-family: var(--liftag-font-display);
  font-size: clamp(25px, 8vw, 42px);
  font-weight: 900;
  font-stretch: 76%;
  line-height: 1;
  letter-spacing: -0.01em;
  text-align: left;
  text-transform: uppercase;
  white-space: nowrap;
  color: inherit;
  background: none;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

.step__label:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: -4px;
}

.step.is-active .step__label {
  cursor: default;
}

.step__hole {
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: radial-gradient(circle, var(--liftag-primary) 0 5px, transparent 5.5px) no-repeat center / 0 0, #030403;
  box-shadow:
    inset 0 2px 3px #000,
    0 0 0 2px color-mix(in oklch, var(--liftag-chalk) 52%, var(--liftag-ink));
  transition: box-shadow 220ms ease;
}

.step.is-active .step__hole {
  background-size: 100% 100%, auto;
  box-shadow: 0 0 0 2px var(--liftag-ink);
}

.step__fold {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition:
    grid-template-rows 460ms var(--ease-out-expo),
    visibility 0s 460ms;
}

.step.is-active .step__fold {
  grid-template-rows: 1fr;
  visibility: visible;
  transition-delay: 0s;
}

.step__body {
  min-height: 0;
  margin-left: -6px;
  padding-left: 6px;
  overflow: hidden;
}

.step__body p {
  max-width: 46ch;
  margin: 0;
  font-size: clamp(16px, 1.25vw, 18px);
  line-height: 1.5;
  text-wrap: pretty;
}

.step__body > :last-child {
  margin-bottom: 20px;
}

.step__body a {
  font-weight: 700;
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

.step__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 4px;
}

.step__body > .step__link {
  margin-bottom: 8px;
}

.step__body a:focus-visible {
  outline: 2px solid var(--liftag-ink);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .step__body a:hover {
    text-decoration-thickness: 3px;
  }

  .step:not(.is-active) .step__label:hover {
    color: var(--liftag-primary);
  }

  .step:not(.is-active) .step__label:hover .step__hole {
    box-shadow: inset 0 2px 3px #000, 0 0 0 2px var(--liftag-primary);
  }

  .lifters__spot:hover {
    background: color-mix(in oklch, var(--liftag-chalk) 14%, transparent);
  }
}

/* Wide screens: the open step runs into the lime panel that holds the phone,
   and the whole phone fits in the window next to it. */
@media (min-width: 960px) {
  .lifters__grid {
    --panel: clamp(358px, 42%, 560px);
    --device: clamp(280px, min(27vw, (100svh - 168px) / 2.174), 380px);
    --pad: clamp(42px, 5svh, 84px);
    --slab: clamp(55px, min(7.5svh, 5.2vw), 76px);
    position: relative;
    isolation: isolate;
    box-sizing: border-box;
    min-height: calc(var(--device) * 2.174 + var(--pad) * 2);
    padding-block: var(--pad);
  }

  .lifters__stage {
    position: static;
    height: auto;
    margin: 0;
    overflow: visible;
  }

  .lifters__stage::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: 0 -50vw 0 calc(100% - var(--panel));
    background: var(--liftag-primary);
  }

  /* Centred in the lime that is actually visible, which runs past the container. */
  .lifters__phone {
    position: absolute;
    top: 50%;
    right: calc((var(--panel) - var(--device) - (100vw - 100%) / 2) / 2);
    transform: translateY(-50%);
    transition: none;
  }

  .lifters__intro {
    width: calc(100% - var(--panel));
    box-sizing: border-box;
    padding: 0 40px 0 0;
  }

  .lifters__title {
    font-size: clamp(55px, min(9.25svh, 6.7vw), 100px);
  }

  .lifters__steps {
    width: calc(100% - var(--panel));
    min-height: calc(var(--slab) * 5 + 176px);
    margin-top: clamp(20px, 3.3svh, 42px);
    padding: 0;
  }

  .step::before,
  .step::after {
    inset-inline: -50vw 0;
  }

  .step::before {
    right: -1px;
    transform: scaleX(0);
    transform-origin: right;
  }

  .step:first-child::after {
    height: 1px;
    background: var(--liftag-rule);
  }

  .step__label {
    box-sizing: border-box;
    padding-right: 32px;
    font-size: clamp(36px, min(5.7svh, 4.05vw), 60px);
  }

  .step__body p {
    margin-top: 2px;
  }

  .step__body > :last-child {
    margin-bottom: 18px;
  }
}

@keyframes lifters-screen-rise {
  from { clip-path: inset(100% 0 0); }
  to { clip-path: inset(0); }
}

@keyframes lifters-screen-drop {
  from { clip-path: inset(0 0 100%); }
  to { clip-path: inset(0); }
}

@keyframes lifters-screen-open {
  from { clip-path: circle(0 at var(--from-x) var(--from-y)); }
  to { clip-path: circle(125% at var(--from-x) var(--from-y)); }
}

@keyframes lifters-press {
  0%, 24%, 100% { transform: scale(1); }
  12% { transform: scale(0.74); }
}

@keyframes lifters-ripple {
  0%, 10% { opacity: 0; transform: scale(0.74); }
  14% { opacity: 1; }
  46%, 100% { opacity: 0; transform: scale(1.7); }
}

@media (prefers-reduced-motion: reduce) {
  .lifters__phone,
  .lifters__spot,
  .step,
  .step::before,
  .step__hole,
  .step__fold {
    transition: none !important;
  }

  .lifters__phone img,
  .lifters__spot::before,
  .lifters__spot::after {
    animation: none !important;
  }
}
.kit { position: absolute; inset: 0; pointer-events: none; overflow: clip; }
.dial-face {
  position: absolute;
  inset: 50% auto auto 50%;
  width: 122%;
  aspect-ratio: 1;
  translate: -50% -50%;
  rotate: calc(var(--step) * -72deg);
  background:
    repeating-conic-gradient(#394b09 0deg .45deg, transparent .45deg 6deg),
    repeating-conic-gradient(#394b09 0deg .9deg, transparent .9deg 30deg);
  mask-image: radial-gradient(circle closest-side, transparent 72%, black 72.5% 78%, transparent 78.5% 92%, black 92% 93%, transparent 93.5%);
  opacity: .46;
}
.kit-item {
  position: absolute;
  top: 3%;
  right: -3%;
  width: min(26vw, 132px);
  aspect-ratio: 1;
  filter: drop-shadow(5px 16px 10px #23330050);
}
.kit-item img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: auto;
  opacity: 0;
  transform: translate(60%, -25%) rotate(54deg) scale(.8);
}
.kit-item .current { opacity: 1; transform: none; }
.step-number small { font-size: .35em; letter-spacing: 0; }
.step-number {
  font: 900 min(11vw, 72px)/.8 var(--liftag-font-display);
  color: #172011;
  font-stretch: 64%;
  position: absolute;
  bottom: 6%;
  left: 3%;
  letter-spacing: -.05em;
}
@media (min-width: 960px) {
  .kit { left: calc(100% - var(--panel)); right: calc((100% - 100vw) / 2); }
  .kit-item { top: 6%; width: min(38%, 272px); }
  .step-number { font-size: min(5.2vw, 80px); bottom: 4%; left: 5%; }
  .lifters__phone { box-shadow: 0 0 0 5px #131718, 0 0 0 7px #555d60, 2px 4px 0 8px #111415, 14px 28px 42px #20350066; }
}
@media (min-width: 960px) and (max-width: 1510px) {
  .step-number { left: 3%; font-size: min(4.5vw, 66px); }
  .step-number small { display: block; font-size: .5em; margin-top: .2em; }
}
@media (max-width: 620px) {
  .kit-item { z-index: 2; right: -2%; width: min(17vw, 88px); top: 0; }
  .step-number { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .dial-face { transition: rotate .85s var(--ease-out-expo); }
  .kit-item img { transition: transform .6s var(--ease-out-expo), opacity .25s; }
  .step-number { animation: count-in .45s var(--ease-out-quint); }
}
@keyframes count-in { from { opacity: 0; translate: 0 24%; } }
</style>
