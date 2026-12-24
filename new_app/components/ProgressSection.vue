<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt, n } = useI18n({ useScope: 'local', messages: { en, sk } })
const load = useLoadFormatter()

// The 13 bench press workouts behind the app's own "Per-session progression"
// chart (public/assets/screens/progression.webp). `day` counts from 2 Feb 2026,
// `kg` is the heaviest set. The app rounds its axis labels, so its 81kg is the
// 80.5 kg set on the log screen.
const SESSIONS = [
  { day: 0, kg: 62.5 },
  { day: 7, kg: 64.5 },
  { day: 14, kg: 64.5 },
  { day: 21, kg: 67.5 },
  { day: 28, kg: 70 },
  { day: 35, kg: 70 },
  { day: 42, kg: 73 },
  { day: 49, kg: 75 },
  { day: 56, kg: 75 },
  { day: 63, kg: 78 },
  { day: 70, kg: 80.5 },
  { day: 77, kg: 80.5 },
  { day: 82, kg: 80.5 },
]
const START = SESSIONS[0]!.kg
const LAST = SESSIONS.length - 1
const DAYS = SESSIONS[LAST]!.day
const FLOOR = 60
const CEILING = 82
const RUN_STEP_MS = 120

const xOf = (day: number) => (day / DAYS) * 100
const yOf = (kg: number) => ((CEILING - kg) / (CEILING - FLOOR)) * 100

const line = SESSIONS.map(({ day, kg }) => `${day},${CEILING - kg}`).join(' ')
// Everything lifted above the first session's weight, filled in as you move.
const gained = `${line} ${DAYS},${CEILING - START} 0,${CEILING - START}`
const dots = SESSIONS.map(({ day, kg }, i) => {
  const best = Math.max(START, ...SESSIONS.slice(0, i).map((earlier) => earlier.kg))
  return { x: xOf(day), y: yOf(kg), up: kg - best }
})

// What is on the bar: a 20 kg barbell and the plates each side needs, heaviest
// first. No session here uses the same plate twice on one side.
const BAR = 20
const PLATES = [
  { kg: 25, height: 100, width: 27 },
  { kg: 20, height: 100, width: 23 },
  { kg: 5, height: 58, width: 17 },
  { kg: 2.5, height: 47, width: 13 },
  { kg: 1.25, height: 38, width: 10 },
  { kg: 1, height: 34, width: 9 },
  { kg: 0.25, height: 26, width: 6 },
]

// Each weight line starts where the lifter first reached it. The lowest one is
// the first session, which is what the lime area is measured from.
const levels = [START, 65, 70, 75, 80].map((kg) => {
  const i = SESSIONS.findIndex((session) => session.kg >= kg)
  if (i <= 0) return { kg, y: yOf(kg), x: 0 }
  const from = SESSIONS[i - 1]!
  const to = SESSIONS[i]!
  const day = from.day + ((kg - from.kg) / (to.kg - from.kg)) * (to.day - from.day)
  return { kg, y: yOf(kg), x: xOf(day) }
})

const MONTH_STARTS = [0, 27, 58]
const months = computed(() =>
  (tm('marketing.progress.monthsShort') as string[]).map((label, i) => ({ label: rt(label), x: xOf(MONTH_STARTS[i]!) })),
)

function dateOf(day: number) {
  const date = new Date(Date.UTC(2026, 1, 2 + day))
  const names = tm('marketing.progress.months') as string[]
  return t('marketing.progress.date', { day: date.getUTCDate(), month: rt(names[date.getUTCMonth() - 1]!) })
}

const selected = ref(LAST)
const session = computed(() => SESSIONS[selected.value]!)
const side = computed(() => (session.value.kg - BAR) / 2)
const plates = computed(() => {
  let left = side.value
  return PLATES.map((plate) => {
    const loaded = left >= plate.kg
    if (loaded) left -= plate.kg
    return { ...plate, loaded }
  })
})
const reading = computed(() => {
  const { day } = session.value
  const { up } = dots[selected.value]!
  const status = selected.value === 0
    ? t('marketing.progress.first')
    : up > 0
      ? t('marketing.progress.record', { change: load(up, 'kg') })
      : t('marketing.progress.matched')
  return t('marketing.progress.reading', { date: dateOf(day), status })
})
const gain = computed(() => selected.value === 0
  ? t('marketing.progress.start')
  : t('marketing.progress.since', {
      change: load(session.value.kg - START, 'kg'),
      date: dateOf(0),
    }))

// The sentence reads as an equation: the sets you log, then what LIFTAG returns.
const worked = computed(() =>
  t('marketing.progress.worked').split(/(\d[\d.,]*\skg(?:\s×\s\d+)?)/).map((text, i) => ({
    text,
    kind: i % 2 === 0 ? null : text.includes('×') ? 'logged' : 'result',
  })),
)

const features = computed(() =>
  (tm('marketing.progressChips') as string[][]).map(([title, detail]) => ({ title: rt(title!), detail: rt(detail!) })),
)

const stage = ref<HTMLElement | null>(null)
const field = ref<HTMLElement | null>(null)
let observer: IntersectionObserver | null = null
let run: ReturnType<typeof setInterval> | undefined

/** Ends the opening run-through for good, including one that has not started. */
function takeOver() {
  observer?.disconnect()
  clearInterval(run)
}

function select(index: number) {
  takeOver()
  selected.value = index
}

/** Mouse and pen read the chart by hovering. A finger drags or taps, and a
 *  vertical scroll that starts on the chart leaves the reading alone. */
function pick(event: MouseEvent) {
  const box = field.value?.getBoundingClientRect()
  if (!box?.width) return
  const day = ((event.clientX - box.left) / box.width) * DAYS
  let nearest = 0
  SESSIONS.forEach((candidate, i) => {
    if (Math.abs(candidate.day - day) < Math.abs(SESSIONS[nearest]!.day - day)) nearest = i
  })
  select(nearest)
}

function grab(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  // Keep following a mouse drag that runs past the end of the bar.
  stage.value?.setPointerCapture(event.pointerId)
}

function choose(event: Event) {
  select(Number((event.target as HTMLInputElement).value))
}

// The first time the chart scrolls in, it runs through all 13 workouts and
// stops on the latest one. Without JS or with reduced motion it starts there.
onMounted(() => {
  const el = stage.value
  if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (el.getBoundingClientRect().top < window.innerHeight) return

  selected.value = 0
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    takeOver()
    run = setInterval(() => {
      selected.value += 1
      if (selected.value >= LAST) clearInterval(run)
    }, RUN_STEP_MS)
  }, { threshold: 0.35 })
  observer.observe(el)
})
onBeforeUnmount(takeOver)
</script>

<template>
  <section id="progress" class="progress">
    <div class="container">
      <div class="progress__head">
        <h2 class="display progress__title reveal">{{ t('marketing.progress.title') }}</h2>
        <p class="progress__lead">{{ t('marketing.progress.lead') }}</p>
      </div>

      <div class="plot" :style="{ '--x': dots[selected]!.x, '--y': dots[selected]!.y }">
        <div class="plot__readout">
          <p class="plot__exercise">{{ t('marketing.progress.exercise') }}</p>
          <p class="plot__load">{{ load(session.kg, 'kg') }} <span>kg</span></p>
          <div class="plot__status">
            <p class="plot__reading">{{ reading }}</p>
            <p class="plot__gain">{{ gain }}</p>
          </div>
          <div class="barbell" aria-hidden="true">
            <div v-for="end in ['left', 'right']" :key="end" class="barbell__end" :class="`barbell__end--${end}`">
              <span
                v-for="plate in plates"
                :key="plate.kg"
                class="barbell__plate"
                :class="{ 'is-loaded': plate.loaded }"
                :style="{ '--w': `${plate.width}px`, '--h': `${plate.height}%` }"
              ><b v-if="plate.width > 12">{{ n(plate.kg) }}</b></span>
            </div>
            <p class="barbell__sum">
              <span>{{ n(side) }}</span><span>+ {{ n(BAR) }} +</span><span>{{ n(side) }}</span>
            </p>
          </div>
        </div>

        <input
          class="sr-only plot__range"
          type="range"
          min="0"
          :max="LAST"
          step="1"
          :value="selected"
          :aria-label="t('marketing.progress.choose')"
          :aria-valuetext="`${load(session.kg, 'kg')} kg, ${reading}`"
          @input="choose"
        >

        <div
          ref="stage"
          class="plot__stage"
          aria-hidden="true"
          @pointerdown="grab"
          @pointermove="pick"
          @click="pick"
        >
          <div ref="field" class="plot__field">
            <svg
              class="plot__line plot__line--gained"
              :viewBox="`0 0 ${DAYS} ${CEILING - FLOOR}`"
              preserveAspectRatio="none"
            >
              <polygon :points="gained" />
            </svg>

            <div
              v-for="level in levels"
              :key="level.kg"
              class="plot__level"
              :style="{ top: `${level.y}%`, left: `${level.x}%` }"
            >
              <span>{{ load(level.kg, 'kg') }} kg</span>
            </div>

            <svg class="plot__line" :viewBox="`0 0 ${DAYS} ${CEILING - FLOOR}`" preserveAspectRatio="none">
              <polyline :points="line" />
            </svg>
            <svg
              class="plot__line plot__line--done"
              :viewBox="`0 0 ${DAYS} ${CEILING - FLOOR}`"
              preserveAspectRatio="none"
            >
              <polyline :points="line" />
            </svg>

            <span
              v-for="(dot, i) in dots"
              :key="i"
              class="plot__dot"
              :class="{ 'is-done': i <= selected, 'is-record': dot.up > 0 }"
              :style="{ left: `${dot.x}%`, top: `${dot.y}%` }"
            ><b v-if="dot.up > 0">+{{ load(dot.up, 'kg') }}</b></span>
            <span class="plot__guide" />
            <span class="plot__marker" />

            <span
              v-for="month in months"
              :key="month.label"
              class="plot__month"
              :style="{ left: `${month.x}%` }"
            >{{ month.label }}</span>

            <span class="plot__collar">
              <b class="plot__when">{{ dateOf(session.day) }}</b>
              <svg viewBox="0 0 32 20"><path d="m9 4-6 6 6 6M23 4l6 6-6 6" /></svg>
            </span>
          </div>
        </div>
      </div>

      <div class="progress__detail" data-studio>
        <div class="progress__facts">
          <p class="progress__worked">
            <template v-for="(part, i) in worked" :key="i">
              <strong v-if="part.kind" :class="`is-${part.kind}`">{{ part.text }}</strong>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
          <dl class="progress__features">
            <div v-for="feature in features" :key="feature.title">
              <dt>{{ feature.title }}</dt>
              <dd>{{ feature.detail }}</dd>
            </div>
          </dl>
        </div>

        <figure class="progress__screen">
          <div class="record-medal reveal equipment-entry" aria-hidden="true">
            <img src="/assets/training/props/medal.webp" data-travel="25" alt="" width="448" height="448" loading="lazy">
          </div>
          <img
            src="/assets/screens/chest-progression.webp"
            srcset="/assets/screens/chest-progression-360.webp 360w, /assets/screens/chest-progression-560.webp 560w, /assets/screens/chest-progression-640.webp 640w, /assets/screens/chest-progression.webp 800w"
            sizes="(min-width: 960px) clamp(290px, 27vw, 380px), min(74vw, 320px)"
            :alt="t('marketing.progress.screenAlt')"
            width="800"
            height="1739"
            loading="lazy"
            decoding="async"
          >
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.progress {
  --quiet: color-mix(in oklch, var(--liftag-ink) 72%, var(--liftag-chalk));
  --hairline: color-mix(in oklch, var(--liftag-ink) 20%, var(--liftag-chalk));
  overflow: clip;
  padding-block: clamp(44px, 6svh, 84px) 0;
  color: var(--liftag-ink);
  background: var(--liftag-chalk);
}

.progress__title {
  font-size: clamp(36px, 11vw, 80px);
}

.progress__lead {
  max-width: 34em;
  margin: 24px 0 0;
  font-size: clamp(17px, 1.3vw, 20px);
  line-height: 1.5;
  color: var(--quiet);
  text-wrap: pretty;
}

/* Plot: ink line on chalk. Lime is the weight gained since the first workout. */
.plot {
  --axis: 52px;
  --bar: 14px;
  position: relative;
  margin-top: clamp(32px, 4.5svh, 62px);
}

.plot__exercise {
  margin: 0;
  font-size: clamp(16px, 1.25vw, 18px);
  font-weight: 600;
}

.plot__load {
  margin: 12px 0 0;
  font-family: var(--liftag-font-display);
  font-size: clamp(92px, 30vw, 190px);
  font-weight: 900;
  font-stretch: 76%;
  font-variant-numeric: tabular-nums;
  line-height: 0.8;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.plot__load span {
  margin-left: -0.25em;
  font-size: 0.3em;
  letter-spacing: 0;
}

.plot__status {
  margin-top: 16px;
}

.plot__reading {
  margin: 0;
  font-size: clamp(16px, 1.25vw, 18px);
  line-height: 1.4;
}

.plot__gain {
  margin: 0;
  font-size: clamp(20px, 1.6vw, 24px);
  font-weight: 700;
  line-height: 1.35;
}

/* The same weight as it sits on the bar: plates, a 20 kg barbell, plates. */
.barbell {
  --plate: 72px;
  position: relative;
  display: grid;
  grid-template-columns: 1fr minmax(58px, 0.7fr) 1fr;
  max-width: 420px;
  margin-top: 22px;
}

.barbell::before,
.barbell::after {
  content: '';
  position: absolute;
  border-radius: 2px;
}

/* Sleeves, then the thinner knurled shaft with its two collars. */
.barbell::before {
  inset: calc(var(--plate) / 2 - 5px) 0 auto;
  height: 10px;
  background: linear-gradient(#fff9 8%, #fff3 30%, #0000 48%, #000a), #84867d;
}

.barbell::after {
  grid-area: 1 / 2;
  position: relative;
  align-self: center;
  height: 18px;
  background:
    linear-gradient(90deg, #3b3d38 7px, #0000 7px calc(100% - 7px), #3b3d38 0),
    linear-gradient(var(--liftag-chalk) 5px, #0000 5px calc(100% - 5px), var(--liftag-chalk) 0),
    linear-gradient(#fff9 28%, #0000 50%, #000a 74%),
    repeating-linear-gradient(52deg, #0008 0 1px, #0000 1px 3.5px),
    repeating-linear-gradient(-52deg, #0008 0 1px, #0000 1px 3.5px),
    #84867d;
}

.barbell__end {
  position: relative;
  z-index: 1;
  grid-row: 1;
  display: flex;
  align-items: center;
  height: var(--plate);
}

.barbell__end--left {
  grid-column: 1;
  flex-direction: row-reverse;
}

.barbell__end--right {
  grid-column: 3;
}

.barbell__plate {
  position: relative;
  flex: none;
  display: grid;
  place-items: center;
  width: 0;
  height: var(--h);
  overflow: hidden;
  border-radius: 4px;
  color: var(--liftag-chalk);
  background:
    linear-gradient(#ffffff40, #0000 22% 70%, #0008),
    linear-gradient(90deg, #0008, #0000 22% 78%, #0008),
    #262a28;
  opacity: 0;
  transform: translateX(26px);
  transition:
    width 260ms var(--ease-out-quart),
    opacity 160ms ease,
    transform 320ms var(--ease-out-quart);
}

.barbell__end--left .barbell__plate {
  transform: translateX(-26px);
}

.barbell__plate.is-loaded {
  width: var(--w);
  margin-inline: 0.5px;
  opacity: 1;
  transform: none;
}

/* The two big plates carry the lime ring of the hero dumbbell. */
.barbell__plate:nth-child(-n + 2) {
  box-shadow: inset 0 7px #262a28, inset 0 10px var(--liftag-primary), inset 0 -7px #262a28, inset 0 -10px var(--liftag-primary);
}

.barbell__plate b {
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  transform: rotate(-90deg);
}

.barbell__plate:nth-child(n + 3) b {
  font-size: 10px;
}

.barbell__sum {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  margin: 8px 0 0;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  text-align: center;
  color: var(--quiet);
}

.barbell__sum span:first-child {
  text-align: right;
}

.barbell__sum span:last-child {
  text-align: left;
}

.plot__stage {
  position: relative;
  height: clamp(300px, 78vw, 420px);
  margin-top: 20px;
  cursor: ew-resize;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}

.plot__field {
  position: absolute;
  inset: 0 var(--axis) 60px 0;
  container-type: size;
}

/* The time axis is a knurled bar across the page, as on the hero's player. */
.plot__field::after {
  content: '';
  position: absolute;
  inset: 100% -50vw auto;
  height: var(--bar);
  background:
    linear-gradient(#fff9 8%, #fff3 30%, #0000 48%, #000a),
    repeating-linear-gradient(52deg, #0009 0 1px, #0000 1px 3.5px),
    repeating-linear-gradient(-52deg, #0009 0 1px, #0000 1px 3.5px),
    #84867d;
}

.plot__level {
  position: absolute;
  right: calc(var(--axis) * -1);
  height: 1px;
  background: color-mix(in oklch, var(--liftag-ink) 24%, transparent);
}

.plot__level span {
  position: absolute;
  right: 0;
  bottom: 5px;
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
}

.plot__line {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.plot__line polyline {
  fill: none;
  stroke: color-mix(in oklch, var(--liftag-ink) 28%, var(--liftag-chalk));
  stroke-width: 3px;
  stroke-linecap: round;
  stroke-linejoin: round;
  vector-effect: non-scaling-stroke;
}

.plot__line--gained {
  clip-path: inset(0 calc(100% - var(--x) * 1%) 0 0);
  transition: clip-path 240ms var(--ease-out-quart);
}

.plot__line--gained polygon {
  fill: var(--liftag-primary);
}

.plot__line--done {
  clip-path: inset(-12px calc(100% - var(--x) * 1%) -12px -12px);
  transition: clip-path 240ms var(--ease-out-quart);
}

.plot__line--done polyline {
  stroke: var(--liftag-ink);
  stroke-width: 5px;
}

/* A new record is a solid dot with its gain, a matched best stays open. */
.plot__dot {
  position: absolute;
  box-sizing: border-box;
  width: 11px;
  height: 11px;
  margin: -5.5px 0 0 -5.5px;
  border: 2px solid color-mix(in oklch, var(--liftag-ink) 45%, var(--liftag-chalk));
  border-radius: 50%;
  background: var(--liftag-chalk);
}

.plot__dot.is-done {
  border-color: var(--liftag-ink);
}

.plot__dot.is-done.is-record {
  background: var(--liftag-ink);
}

.plot__dot b {
  position: absolute;
  right: 5px;
  bottom: 12px;
  display: none;
  font-size: 14px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  line-height: 1;
  white-space: nowrap;
}

/* From the chosen workout down to the collar that moves it. */
.plot__guide {
  position: absolute;
  top: calc(var(--y) * 1%);
  bottom: 0;
  left: -1px;
  width: 2px;
  background: var(--liftag-ink);
  transform: translateX(calc(var(--x) * 1cqw));
  transition: transform 240ms var(--ease-out-quart), top 240ms var(--ease-out-quart);
}

.plot__marker {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 24px;
  height: 24px;
  border: 6px solid var(--liftag-ink);
  border-radius: 50%;
  background: var(--liftag-primary);
  transform: translate(calc(var(--x) * 1cqw - 50%), calc(var(--y) * 1cqh - 50%));
  transition: transform 240ms var(--ease-out-quart);
}

.plot__collar {
  position: absolute;
  z-index: 1;
  top: calc(100% + var(--bar) / 2);
  left: 0;
  display: grid;
  place-items: center;
  width: 52px;
  height: 40px;
  border-radius: 9px;
  color: var(--liftag-primary);
  background: linear-gradient(#ffffff2e, #0000 18% 82%, #0007), var(--liftag-ink);
  box-shadow: inset 0 1px #ffffff59, 0 5px 12px #0005;
  transform: translate(calc(var(--x) * 1cqw - 50%), -50%);
  transition: transform 240ms var(--ease-out-quart);
}

.plot__collar svg {
  width: 32px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.plot__range:focus-visible ~ .plot__stage .plot__collar {
  outline: 3px solid var(--liftag-ink);
  outline-offset: 4px;
}

.plot__month {
  position: absolute;
  top: calc(100% + 40px);
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
}

/* What the app makes of those sets, beside the screen that shows it. */
.progress__detail {
  --device: min(74vw, 320px);
  margin-top: clamp(56px, 7vw, 104px);
}

.progress__worked {
  max-width: 28em;
  margin: 0;
  font-size: clamp(23px, 2.35vw, 34px);
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.015em;
  text-wrap: pretty;
}

.progress__worked strong {
  font-weight: 800;
  white-space: nowrap;
}

.progress__worked .is-result {
  padding: 0 0.18em 0.04em;
  background: var(--liftag-primary);
}

.progress__features {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: clamp(20px, 3vw, 48px);
  margin: clamp(32px, 3.6vw, 52px) 0 0;
}

.progress__features > div {
  padding-block: 14px 18px;
  border-top: 1px solid var(--hairline);
}

.progress__features dt {
  font-size: clamp(17px, 1.3vw, 19px);
  font-weight: 700;
  line-height: 1.35;
}

.progress__features dd {
  margin: 2px 0 0;
  font-size: 16px;
  line-height: 1.4;
  color: var(--quiet);
}

/* The phone stands behind the edge of the next section, which crops it. */
.progress__screen {
  width: var(--device);
  height: calc(var(--device) * 1.5);
  margin: 56px auto 0;
}

.progress__screen > img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: calc(var(--device) * 0.13);
  box-shadow: 0 0 0 calc(var(--device) * 0.026) var(--liftag-ink);
}

@media (min-width: 960px) {
  .progress__head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(300px, 27vw, 384px);
    column-gap: clamp(24px, 3.2vw, 48px);
    align-items: end;
  }

  .progress__title {
    font-size: clamp(52px, min(8.7svh, 6.2vw), 94px);
  }

  .progress__lead {
    margin: 0 0 0.4em;
  }

  .plot {
    --axis: 84px;
  }

  /* The climb leaves the top left corner empty, so the reading lives there. */
  .plot__readout {
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    display: grid;
    grid-template-columns: auto auto;
    column-gap: clamp(12px, 2.6vw, 40px);
    pointer-events: none;
  }

  .plot__status {
    grid-column: 1 / -1;
  }

  .plot__load {
    min-width: 2.2em;
    font-size: clamp(110px, min(18svh, 12.4vw), 196px);
  }

  .barbell {
    --plate: clamp(60px, min(10.5svh, 7.2vw), 104px);
    grid-area: 1 / 2 / 3 / 3;
    align-self: start;
    width: clamp(168px, 17.4vw, 250px);
    margin: 4px 0 0;
  }

  .plot__stage {
    height: clamp(466px, min(58svh, 48vw), 620px);
    margin-top: 0;
  }

  .plot__field {
    bottom: 64px;
  }

  .plot__level span {
    font-size: 15px;
  }

  .plot__line--done polyline {
    stroke-width: 6px;
  }

  .plot__dot {
    width: 14px;
    height: 14px;
    margin: -7px 0 0 -7px;
  }

  .plot__dot.is-done b {
    display: block;
  }

  .plot__marker {
    width: 30px;
    height: 30px;
    border-width: 8px;
  }

  .plot__month {
    top: calc(100% + 42px);
    font-size: 16px;
  }

  .progress__detail {
    --device: clamp(290px, 27vw, 380px);
    display: grid;
    grid-template-columns: var(--device) minmax(0, 1fr);
    column-gap: clamp(48px, 7vw, 112px);
  }

  .progress__facts {
    grid-area: 1 / 2;
    padding-bottom: clamp(72px, 7vw, 112px);
  }

  /* Out of flow height-wise, so the list sets the row and the page crops the phone. */
  .progress__screen {
    grid-area: 1 / 1;
    height: 0;
    min-height: 100%;
    margin: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plot__line--gained,
  .plot__line--done,
  .plot__guide,
  .plot__marker,
  .plot__collar,
  .barbell__plate {
    transition: none;
  }
}
.plot__when {
  opacity: 0;
  position: absolute;
  bottom: calc(100% + 6px);
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  font-size: 14px;
  line-height: 1.15;
  padding: 6px 12px;
  border-radius: 5px;
  white-space: nowrap;
  /* Let the date follow the collar until one edge reaches the plot. */
  translate: clamp(calc(50% - var(--x) * 1cqw), 0px, calc((100 - var(--x)) * 1cqw - 50%)) 0;
  pointer-events: none;
}
.plot__stage:active .plot__when,
.plot__range:focus-visible ~ .plot__stage .plot__when { opacity: 1; }
@media (hover: hover) {
  .plot__stage:hover .plot__when { opacity: 1; }
}
@media (max-width: 959px) {
  /* Clear the bottom weight and keep the first collar's focus ring on screen. */
  .plot__field { left: 20px; }
  .plot__when { top: calc(100% + 10px); bottom: auto; }
  .plot__stage:active .plot__month,
  .plot__range:focus-visible ~ .plot__stage .plot__month { opacity: 0; }
}
@media (max-width: 959px) and (hover: hover) {
  .plot__stage:hover .plot__month { opacity: 0; }
}
.progress__screen { position: relative; }
.record-medal {
  position: absolute;
  right: -15%;
  top: 54%;
  width: 42%;
  filter: drop-shadow(0 14px 13px #13160d72);
  pointer-events: none;
}
.record-medal img { width: 100%; height: auto; }
@media (min-width: 960px) {
  .record-medal { right: auto; left: -18%; top: 45%; width: 49%; }
}
</style>
