<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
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
const LAST = SESSIONS.length - 1
const DAYS = SESSIONS[LAST].day
const FLOOR = 60
const CEILING = 82
const RUN_STEP_MS = 120

const xOf = (day: number) => (day / DAYS) * 100
const yOf = (kg: number) => ((CEILING - kg) / (CEILING - FLOOR)) * 100

const line = SESSIONS.map(({ day, kg }) => `${day},${CEILING - kg}`).join(' ')
const dots = SESSIONS.map(({ day, kg }) => ({ x: xOf(day), y: yOf(kg) }))

// Each weight line starts where the lifter first reached it.
const levels = [60, 65, 70, 75, 80].map((kg) => {
  const i = SESSIONS.findIndex((session) => session.kg >= kg)
  if (i <= 0) return { kg, y: yOf(kg), x: 0 }
  const from = SESSIONS[i - 1]
  const to = SESSIONS[i]
  const day = from.day + ((kg - from.kg) / (to.kg - from.kg)) * (to.day - from.day)
  return { kg, y: yOf(kg), x: xOf(day) }
})

const MONTH_STARTS = [0, 27, 58]
const months = computed(() =>
  (tm('marketing.progress.monthsShort') as string[]).map((label, i) => ({ label: rt(label), x: xOf(MONTH_STARTS[i]) })),
)

function dateOf(day: number) {
  const date = new Date(Date.UTC(2026, 1, 2 + day))
  const names = tm('marketing.progress.months') as string[]
  return t('marketing.progress.date', { day: date.getUTCDate(), month: rt(names[date.getUTCMonth() - 1]) })
}

const selected = ref(LAST)
const session = computed(() => SESSIONS[selected.value])
const reading = computed(() => {
  const { day, kg } = session.value
  const best = Math.max(0, ...SESSIONS.slice(0, selected.value).map((earlier) => earlier.kg))
  const status = selected.value === 0
    ? t('marketing.progress.first')
    : kg > best
      ? t('marketing.progress.record', { change: load(kg - best, 'kg') })
      : t('marketing.progress.matched')
  return t('marketing.progress.reading', { date: dateOf(day), status })
})
const gain = computed(() => selected.value === 0
  ? t('marketing.progress.start')
  : t('marketing.progress.since', {
      change: load(session.value.kg - SESSIONS[0].kg, 'kg'),
      date: dateOf(0),
    }))

const features = computed(() =>
  (tm('marketing.progressChips') as string[][]).map(([title, detail]) => ({ title: rt(title), detail: rt(detail) })),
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

function pick(event: PointerEvent) {
  const box = field.value?.getBoundingClientRect()
  if (!box?.width) return
  const day = ((event.clientX - box.left) / box.width) * DAYS
  let nearest = 0
  SESSIONS.forEach((candidate, i) => {
    if (Math.abs(candidate.day - day) < Math.abs(SESSIONS[nearest].day - day)) nearest = i
  })
  select(nearest)
}

function leave(event: PointerEvent) {
  if (event.pointerType === 'mouse') select(LAST)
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
        <h2 class="display progress__title">{{ t('marketing.progress.title') }}</h2>
        <p class="progress__lead">{{ t('marketing.progress.lead') }}</p>
      </div>

      <div class="plot" :style="{ '--x': dots[selected].x, '--y': dots[selected].y }">
        <div class="plot__readout">
          <p class="plot__exercise">{{ t('marketing.progress.exercise') }}</p>
          <p class="plot__load">{{ load(session.kg, 'kg') }} <span>kg</span></p>
          <p class="plot__reading">{{ reading }}</p>
          <p class="plot__gain">{{ gain }}</p>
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
          @pointerdown="pick"
          @pointermove="pick"
          @pointerleave="leave"
        >
          <div ref="field" class="plot__field">
            <div class="plot__band" />

            <div
              v-for="level in levels"
              :key="level.kg"
              class="plot__level"
              :style="{ top: `${level.y}%`, left: `${level.x}%` }"
            >
              <span>{{ level.kg }} kg</span>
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
              :class="{ 'is-done': i <= selected }"
              :style="{ left: `${dot.x}%`, top: `${dot.y}%` }"
            />
            <span class="plot__marker" />

            <span
              v-for="month in months"
              :key="month.label"
              class="plot__month"
              :style="{ left: `${month.x}%` }"
            >{{ month.label }}</span>
          </div>
        </div>
      </div>

      <div class="progress__detail">
        <div class="progress__facts">
          <p class="progress__worked">{{ t('marketing.progress.worked') }}</p>
          <dl class="progress__features">
            <div v-for="feature in features" :key="feature.title">
              <dt>{{ feature.title }}</dt>
              <dd>{{ feature.detail }}</dd>
            </div>
          </dl>
        </div>

        <figure class="progress__screen">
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
  padding-block: clamp(72px, 9vw, 136px) 0;
  color: var(--liftag-ink);
  background: var(--liftag-chalk);
}

.progress__title {
  font-size: clamp(38px, 13vw, 88px);
}

.progress__lead {
  max-width: 34em;
  margin: 24px 0 0;
  font-size: clamp(17px, 1.3vw, 20px);
  line-height: 1.5;
  color: var(--quiet);
  text-wrap: pretty;
}

/* Plot: ink line on chalk, with a lime column marking the chosen workout. */
.plot {
  --axis: 56px;
  position: relative;
  margin-top: clamp(48px, 5.6vw, 84px);
}

.plot__exercise {
  margin: 0;
  font-size: clamp(16px, 1.25vw, 18px);
  font-weight: 600;
}

.plot__load {
  margin: 14px 0 0;
  font-family: var(--liftag-font-display);
  font-size: clamp(104px, 33vw, 190px);
  font-weight: 900;
  font-stretch: 76%;
  line-height: 0.8;
  letter-spacing: -0.02em;
  white-space: nowrap;
}

.plot__load span {
  font-size: 0.3em;
  letter-spacing: 0;
}

.plot__reading {
  margin: 18px 0 0;
  font-size: clamp(16px, 1.25vw, 18px);
  line-height: 1.4;
}

.plot__gain {
  margin: 0;
  font-size: clamp(20px, 1.6vw, 24px);
  font-weight: 700;
  line-height: 1.35;
}

.plot__stage {
  position: relative;
  height: clamp(280px, 72vw, 420px);
  margin-top: 32px;
  cursor: crosshair;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
}

.plot__field {
  position: absolute;
  inset: 0 var(--axis) 40px 0;
  container-type: size;
}

/* The baseline runs the full width of the page. */
.plot__field::after {
  content: '';
  position: absolute;
  inset: 100% -50vw auto;
  height: 2px;
  background: var(--liftag-ink);
}

.plot__band {
  position: absolute;
  inset-block: 0;
  left: 0;
  width: 6.1%;
  background: var(--liftag-primary);
  transform: translateX(calc(var(--x) * 1cqw - 50%));
  transition: transform 320ms var(--ease-out-quart);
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

.plot__line--done {
  clip-path: inset(-12px calc(100% - var(--x) * 1%) -12px -12px);
  transition: clip-path 320ms var(--ease-out-quart);
}

.plot__line--done polyline {
  stroke: var(--liftag-ink);
  stroke-width: 6px;
}

.plot__dot {
  position: absolute;
  width: 8px;
  height: 8px;
  margin: -4px 0 0 -4px;
  border: 2px solid color-mix(in oklch, var(--liftag-ink) 45%, var(--liftag-chalk));
  border-radius: 50%;
  background: var(--liftag-chalk);
}

.plot__dot.is-done {
  border-color: var(--liftag-ink);
}

.plot__marker {
  position: absolute;
  top: 0;
  left: 0;
  width: 14px;
  height: 14px;
  border: 5px solid var(--liftag-ink);
  border-radius: 50%;
  background: var(--liftag-chalk);
  transform: translate(calc(var(--x) * 1cqw - 50%), calc(var(--y) * 1cqh - 50%));
  transition: transform 320ms var(--ease-out-quart);
}

.plot__range:focus-visible ~ .plot__stage .plot__marker {
  outline: 3px solid var(--liftag-ink);
  outline-offset: 4px;
}

.plot__month {
  position: absolute;
  top: calc(100% + 14px);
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

.progress__features {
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

.progress__screen img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: calc(var(--device) * 0.13);
  box-shadow: 0 0 0 calc(var(--device) * 0.026) var(--liftag-ink);
}

@media (min-width: 600px) {
  .progress__features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: clamp(24px, 3vw, 48px);
  }
}

@media (min-width: 960px) {
  .plot {
    --axis: 84px;
  }

  /* The climb leaves the top left corner empty, so the reading lives there. */
  .plot__readout {
    position: absolute;
    z-index: 1;
    top: 0;
    left: 0;
    pointer-events: none;
  }

  .plot__load {
    font-size: clamp(132px, 14.2vw, 220px);
  }

  .plot__stage {
    height: clamp(470px, 41vw, 620px);
    margin-top: 0;
  }

  .plot__field {
    bottom: 44px;
  }

  .plot__level span {
    font-size: 15px;
  }

  .plot__dot {
    width: 12px;
    height: 12px;
    margin: -6px 0 0 -6px;
  }

  .plot__marker {
    width: 18px;
    height: 18px;
    border-width: 7px;
  }

  .plot__month {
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

@media (min-width: 1100px) {
  .progress__head {
    display: grid;
    grid-template-columns: minmax(0, 1fr) clamp(300px, 27vw, 384px);
    column-gap: 48px;
    align-items: end;
  }

  .progress__title {
    font-size: clamp(60px, 6.2vw, 94px);
  }

  .progress__lead {
    margin: 0 0 0.4em;
  }
}

@media (prefers-reduced-motion: reduce) {
  .plot__band,
  .plot__line--done,
  .plot__marker {
    transition: none;
  }
}
</style>
