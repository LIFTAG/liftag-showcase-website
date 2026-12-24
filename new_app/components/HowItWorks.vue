<script setup lang="ts">
import { useSetStepper } from './home/useSetStepper'
import { en, sk } from '~/i18n/messages/marketing'
import { en as heroEn, sk as heroSk } from '~/i18n/messages/trainingHero'
import { pulldownHistory as sets } from '~/lib/training/setHistory'
import { useDemoSummary, useTrainingDemo } from './home/trainingDemo'

// The hero already loads its messages, so the stepper labels cost nothing here.
const { t, tm, rt, n } = useI18n({
  useScope: 'local',
  messages: { en: { ...en, ...heroEn }, sk: { ...sk, ...heroSk } },
})

// Read through the summary so hydration matches the server, write to the source.
const demo = useTrainingDemo()
const { ready, weight, reps, logged, toggle } = useDemoSummary()

const dials = ([
  { field: 'weight', value: weight, step: 2.5, min: 20, max: 300, more: 'increaseWeight', less: 'decreaseWeight' },
  { field: 'reps', value: reps, step: 1, min: 1, max: 30, more: 'increaseReps', less: 'decreaseReps' },
] as const).map(dial => ({ ...dial, ...useSetStepper(demo[dial.field], dial) }))
const signed = (value: number) => n(value, { signDisplay: 'always' }).replace('-', '−')

const last = sets[sets.length - 1]!

// One plate is always 2.5 kg, so every tap adds or removes exactly one. The
// rack holds 60 kg; past that all seven stacks shrink together.
const plates = (kg: number) => kg / 2.5
const rackSize = computed(() => Math.max(24, plates(weight.value)))

const history = computed(() => {
  const dates = (tm('marketing.how.dates') as string[]).map(date => rt(date))
  const next = [weight.value, reps.value] as const
  return [...sets, next].map(([weight, reps], i) => ({
    weight,
    reps,
    away: sets.length - i,
    today: i === sets.length,
    date: dates[i] ?? t('marketing.how.today'),
  }))
})

const comparison = computed(() => {
  const change = weight.value * reps.value - last[0] * last[1]
  return change ? t('training.comparison', { change: signed(change) }) : t('training.matched')
})

// Copy a workout into the editable set. History itself is never mutated.
const copied = shallowRef('')
function repeatSet(set: (typeof history.value)[number]) {
  demo.weight.value = set.weight
  demo.reps.value = set.reps
  demo.logged.value = false
  copied.value = set.date
}
watch([demo.weight, demo.reps, demo.logged], () => { copied.value = '' }, { flush: 'sync' })

// How today's stack answers the last tap.
const move = shallowRef<'add' | 'drop' | 'rep'>()
watch([weight, reps], ([kg, count], [oldKg, oldCount]) => {
  move.value = kg > oldKg ? 'add' : kg < oldKg ? 'drop' : count > oldCount ? 'rep' : undefined
})

// A set logged in the hero lands when the rack comes into view, not before.
const rack = useTemplateRef<HTMLElement>('rack')
const inView = shallowRef(false)
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    inView.value = entries.at(-1)!.isIntersecting
  }, { threshold: .4 })
  if (rack.value) observer.observe(rack.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="how" class="how" aria-labelledby="how-title">
    <div class="container">
      <div class="intro">
        <h2 class="display reveal" id="how-title">{{ t('marketing.how.title') }} <span>{{ t('marketing.how.goal') }}</span></h2>
        <p>{{ t('marketing.how.lead') }}</p>
      </div>

      <figure ref="rack" :class="{ logged, waiting: !inView }">
        <ol :style="{ '--most': rackSize, '--beat': plates(last[0]) }">
          <li
            v-for="set in history"
            :key="set.today ? `${set.weight}×${set.reps}` : set.date"
            :class="[set.today && ['today', move], { copied: copied === set.date }]"
            :style="{ '--plates': plates(set.weight), '--away': set.away }"
            :aria-hidden="set.today && !logged ? 'true' : undefined"
          >
            <div class="hoist" aria-hidden="true">
              <img src="/assets/training/props/pulley.webp" width="128" height="128" alt="" loading="lazy"
                :style="{ '--pull': set.weight * 4 + set.reps * 10 + 'deg' }">
            </div>
            <button
              v-if="!set.today"
              type="button"
              class="copy"
              :disabled="!ready"
              :aria-label="t('marketing.how.repeat', { date: set.date, weight: n(set.weight), reps: set.reps })"
              @click="repeatSet(set)"
            />
            <span class="load"><b>{{ n(set.weight) }}</b><span class="sr-only"> kg</span> × {{ set.reps }}</span>
            <span class="stack" aria-hidden="true"><i v-if="set.today" /></span>
            <span class="date">{{ set.date }}</span>
          </li>
        </ol>
        <figcaption>{{ t('marketing.how.history') }}</figcaption>
      </figure>

      <div class="set">
        <dl>
          <div>
            <dt>{{ t('marketing.how.last') }}</dt>
            <dd>{{ n(last[0]) }} <small>kg</small> × {{ last[1] }}</dd>
          </div>
          <div class="next">
            <dt>{{ t(logged ? 'marketing.how.today' : 'marketing.how.next') }}</dt>
            <dd>
              <div v-for="dial in dials" :key="dial.field" class="dial" role="group" :aria-label="t(`training.${dial.field}`)">
                <button
                  type="button"
                  :aria-label="t(`training.${dial.more}`)"
                  :disabled="!ready || dial.value.value >= dial.max"
                  v-on="dial.controls(1)"
                >
                  {{ signed(dial.step) }}
                </button>
                <span class="value"><b :key="dial.value.value">{{ n(dial.value.value) }}</b><small v-if="dial.field === 'weight'"> kg</small></span>
                <button
                  type="button"
                  :aria-label="t(`training.${dial.less}`)"
                  :disabled="!ready || dial.value.value <= dial.min"
                  v-on="dial.controls(-1)"
                >
                  {{ signed(-dial.step) }}
                </button>
              </div>
            </dd>
          </div>
        </dl>
        <div class="action">
          <button type="button" class="log" :class="{ done: logged }" :disabled="!ready" @click="toggle">
            {{ t(logged ? 'marketing.how.reset' : 'marketing.how.log') }}
          </button>
          <p role="status">
            <template v-if="logged">{{ t('marketing.how.saved', { volume: n(weight * reps) }) }}</template>
            <span v-else class="sr-only">{{ n(weight) }} kg × {{ reps }}.</span>
            {{ comparison }}
          </p>
        </div>
        <p class="note">{{ t('marketing.how.note') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.how {
  --soft: color-mix(in oklab, var(--liftag-chalk) 76%, transparent);
  overflow: clip;
  padding-block: clamp(48px, 6vw, 88px) clamp(56px, 6vw, 96px);
  color: var(--liftag-chalk);
  background: radial-gradient(ellipse at 74% 40%, #21292b, var(--liftag-ink) 56%);
}
/* The rack sits between the title and the controls in the markup, so on a
   phone every tap moves a stack that is on screen. */
.container {
  display: grid;
  grid-template: "intro rack" auto "set rack" 1fr / minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(24px, 2.8vw, 40px) clamp(40px, 6.4vw, 96px);
}
.intro { grid-area: intro; }
.set { grid-area: set; align-self: end; container-type: inline-size; }
figure { grid-area: rack; align-self: end; margin: 0; }
p, dt, figcaption {
  margin: 0;
  font: 400 clamp(16px, 1.25vw, 18px)/1.5 var(--liftag-font-body);
  color: var(--soft);
  text-wrap: pretty;
}
.intro p { margin-top: 20px; max-width: 30em; }

dl { margin: 0; }
dl > div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding-block: 10px;
  border-top: 1px solid var(--liftag-rule);
}
dd {
  margin: 0;
  font: 900 clamp(26px, 2.4vw, 34px)/1 var(--liftag-font-display);
  font-stretch: 76%;
  color: var(--soft);
  white-space: nowrap;
}
small { font-size: .5em; }
.next { padding-block: 16px 0; }
.next dt { color: var(--liftag-chalk); }

/* Each value sits between the two plates that change it. */
.next dd { display: grid; grid-template-columns: 1.7fr 1fr; gap: 34px; width: min(100%, 392px); color: var(--liftag-chalk); }
.dial { position: relative; display: grid; gap: 3px; }
.dial + .dial::before { content: '×'; content: '×' / ''; position: absolute; top: 50%; left: -17px; transform: translate(-50%, -50%); font: 600 32px/1 var(--liftag-font-body); }
.value {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: .1em;
  overflow: clip;
  padding-block: .1em;
  font-size: clamp(56px, 17cqi, 76px);
  line-height: 1;
}

button {
  border: 0;
  color: var(--liftag-chalk);
  background: #30322b;
  box-shadow: inset 0 1px #ffffff2e, inset 0 -1px #0007;
  font: 650 18px/1.1 var(--liftag-font-body);
  font-stretch: 112%;
  touch-action: manipulation;
  transition: color .2s, background-color .2s, transform .3s var(--ease-out-expo);
}
.dial button { min-height: 48px; padding: 0; font-variant-numeric: tabular-nums; }
.dial button:first-child { border-radius: 12px 12px 3px 3px; }
.dial button:last-child { border-radius: 3px 3px 12px 12px; }
button:disabled { opacity: .35; }
button:enabled:active { transform: translateY(2px); }
button:focus-visible { outline: 2px solid var(--liftag-chalk); outline-offset: 4px; }

.action { display: flex; align-items: center; gap: 14px 20px; margin-top: 20px; }
.action p { flex: 1; min-height: 3em; align-content: center; color: var(--liftag-chalk); }
.log { flex: none; min-height: 56px; padding: 0 28px; border-radius: 12px; }
.log:not(.done) { color: var(--liftag-ink); background: var(--liftag-primary); box-shadow: inset 0 1px #ffffff80, inset 0 -1px #0005; }
@media (hover: hover) {
  button:enabled:hover { color: var(--liftag-ink); background: var(--liftag-chalk); }
}
.note { margin-top: 18px; }

/* Each session is the weight stack that was pinned that day. */
ol {
  --headroom: clamp(50px, 6vw, 84px);
  --rack: clamp(272px, 25vw, 382px);
  --slab: calc(var(--rack) / var(--most));
  --rise: calc(var(--rack) * .125);
  --seams: repeating-linear-gradient(0deg, #050605 0 calc(var(--slab) * .1), #0000 calc(var(--slab) * .1) calc(var(--slab) * .92), #ffffff40 calc(var(--slab) * .92) var(--slab));
  --holes: radial-gradient(circle, #050605 0 21%, transparent 25%) center bottom / var(--slab) var(--slab) repeat-y;
  --round: linear-gradient(90deg, #0009, transparent 16% 42%, #fffbea1f 64%, transparent 82%, #000a);
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: clamp(5px, .9vw, 13px);
  align-items: end;
  /* Room for the tallest stack and its labels, so nothing below ever moves. */
  min-height: calc(var(--rack) + 100px + var(--headroom));
  margin: 0;
  padding: 0;
  list-style: none;
}
li { position: relative; display: grid; gap: 12px; text-align: center; }
.load, .date { font: 500 clamp(12px, 1.1vw, 16px)/1.2 var(--liftag-font-body); color: var(--soft); white-space: nowrap; }
.load b {
  display: block;
  font: 900 clamp(19px, 2.1vw, 31px)/1.1 var(--liftag-font-display);
  font-stretch: 76%;
  color: var(--liftag-chalk);
}
.stack { position: relative; height: calc(var(--plates) * var(--slab)); transform-origin: bottom; }
.stack::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 3px;
  background:
    var(--holes),
    var(--round),
    var(--seams),
    #31342d;
}
/* Today is an outline until the set is logged. Lime is what was added since
   last time, and always at least the top plate. */
.today .stack {
  border-radius: 3px;
  background:
    repeating-linear-gradient(0deg, transparent 0 calc(var(--slab) - 1px), var(--liftag-rule) calc(var(--slab) - 1px) var(--slab)),
    linear-gradient(rgb(204 255 0 / .16), rgb(204 255 0 / .16)) top / 100% calc(max(0, var(--plates) - var(--beat)) * var(--slab)) no-repeat;
  box-shadow: inset 0 0 0 1px var(--liftag-rule);
}
.today .stack::before {
  top: var(--slab);
  clip-path: inset(100% 0 0);
  background:
    var(--holes),
    var(--round),
    var(--seams),
    linear-gradient(var(--liftag-primary), var(--liftag-primary)) top / 100% calc(max(0, var(--plates) - 1 - var(--beat)) * var(--slab)) no-repeat,
    #31342d;
}
.today i {
  position: absolute;
  inset: 0 0 auto;
  height: calc(var(--slab) - 1px);
  border-radius: 3px;
  box-shadow: inset 0 0 0 1.5px var(--liftag-primary);
}
.logged .today .stack::before { clip-path: inset(0); }
.logged .today i { background: linear-gradient(#f1ffb0 0 1.5px, var(--liftag-primary) 1.5px); }
.logged .today .date { color: var(--liftag-chalk); }
figcaption { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--liftag-rule); }

@media (prefers-reduced-motion: no-preference) {
  .value b { animation: tick .3s var(--ease-out-expo); }

  /* The number rides on the top plate, so the two always move together. */
  .add :is(.load, i) { animation: fall .42s both; }
  .drop :is(.load, i) { animation: settle .26s var(--ease-out-expo) both; }
  .rep :is(.load, i) { animation: rep .56s both; --rise: calc(var(--rack) * .05); }

  /* Logging is one rep: the top plate goes up while the stack fills in, then
     drops, and the neighbours take the knock in turn. */
  .logged .today :is(.load, i) { animation: rep 1s both; --rise: calc(var(--rack) * .125); }
  .logged .today .stack::before { animation: fill .56s steps(var(--plates)) both; }
  .logged .today .stack { animation: give .2s .66s ease-out both; }
  .logged li:not(.today) :is(.load, .stack) { animation: knock .3s calc(.64s + var(--away) * 26ms) both; }
  /* The shorthands above reset the play state, hence the !important. */
  .waiting :is(.load, .stack, i), .waiting .stack::before { animation-play-state: paused !important; }
}
@keyframes tick { from { transform: translateY(45%); } }
@keyframes settle { from { transform: translateY(calc(var(--slab) * -1)); } }
@keyframes fill { from { clip-path: inset(100% 0 0); } to { clip-path: inset(0); } }
@keyframes give { 35% { transform: scaleY(.984); } }
@keyframes knock { 35% { transform: translateY(calc(-6px / var(--away))); } }
@keyframes fall {
  from { transform: translateY(calc(var(--rack) * -.09)); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  50% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  72% { transform: translateY(calc(var(--rack) * -.012)); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  to { transform: none; }
}
@keyframes rep {
  from { transform: none; animation-timing-function: cubic-bezier(.3, .4, .25, 1); }
  44% { transform: translateY(calc(var(--rise) * -1)); animation-timing-function: cubic-bezier(.65, 0, 1, .7); }
  66% { transform: none; animation-timing-function: cubic-bezier(.2, .8, .4, 1); }
  78% { transform: translateY(calc(var(--rise) * -.14)); animation-timing-function: cubic-bezier(.6, 0, 1, .7); }
  90%, to { transform: none; }
}

@media (max-width: 860px) {
  .container { grid-template: "intro" "rack" "set" / minmax(0, 1fr); row-gap: 24px; }
  ol { --rack: clamp(192px, 27svh, 264px); min-height: calc(var(--rack) + 82px + var(--headroom)); }
  li { gap: 8px; }
  figcaption { margin-top: 12px; padding-top: 10px; font-size: 14px; }
}
@media (max-width: 480px) {
  .next { flex-direction: column; align-items: stretch; gap: 10px; }
  .next dd { width: 100%; }
  .action { flex-direction: column; align-items: stretch; }
  .action p { flex: none; }
}
h2 { font-size: clamp(48px, 6.7vw, 105px); font-stretch: 68%; }
h2 span { display: block; color: var(--liftag-primary); }
ol { position: relative; }
ol::before, ol::after {
  content: '';
  position: absolute;
  inset: 5px -5px auto;
  height: 15px;
  background: linear-gradient(#767f80, #424a4b 15%, #1c2325 26%, #121617 84%, #060808);
  border-radius: 4px;
  box-shadow: 0 7px 12px #02030359;
}
ol::after { top: auto; bottom: clamp(24px, 2.15vw, 32px); height: 6px; }
li { align-self: stretch; grid-template-rows: 1fr auto auto auto; }
.hoist { position: relative; display: flex; justify-content: center; }
.hoist::before {
  content: '';
  position: absolute;
  top: 10px;
  bottom: -5px;
  width: 3px;
  background: linear-gradient(90deg, #303537, #a5b0b3, #111718);
  mask-image: linear-gradient(#111 60%, transparent);
}
.hoist img { width: min(74%, var(--headroom)); height: auto; align-self: start; rotate: var(--pull); filter: drop-shadow(0 6px 6px #0007); }
.copy { position: absolute; z-index: 1; inset: 0; width: 100%; padding: 0; background: none; box-shadow: none; }
.copied .load b, .copied .date, li:has(.copy:is(:hover, :focus-visible)) .load b { color: var(--liftag-primary); }
.copied .stack::after {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: var(--slab);
  background: var(--holes), var(--seams), var(--liftag-primary);
  border-radius: 2px;
}
@media (prefers-reduced-motion: no-preference) {
  .hoist img { transition: rotate .65s var(--ease-out-quint); }
  li:has(.copy:is(:hover,:focus-visible)) .hoist img, .copied .hoist img { rotate: calc(var(--pull) + 75deg); }
  .logged .today .hoist img { animation: hoist-rep 1s both; }
  .waiting .today .hoist img { animation-play-state: paused; }
}
@keyframes hoist-rep { 44% { rotate: calc(var(--pull) + 125deg); } }
@media (max-width: 860px) {
  ol::after { bottom: 20px; }
  ol::before { height: 9px; }
  h2 { font-size: clamp(51px, 12vw, 85px); }
  h2 span { display: inline; }
}
</style>
