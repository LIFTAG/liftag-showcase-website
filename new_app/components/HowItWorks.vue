<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'
import { useDemoSummary } from './home/trainingDemo'

const { t, tm, rt, n } = useI18n({ useScope: 'local', messages: { en, sk } })

const { weight, reps, logged, toggle } = useDemoSummary()

// Scale all seven stacks together when someone tries a heavier set.
const plateWeight = computed(() => Math.max(50, weight.value) / 20)
const sets = [[40, 8], [40, 9], [42.5, 8], [45, 7], [45, 8], [47.5, 8]] as const
const last = sets[sets.length - 1]!

const history = computed(() => {
  const dates = (tm('marketing.how.dates') as string[]).map(date => rt(date))
  const next = [weight.value, reps.value] as const
  return [...sets, next].map(([weight, reps], i) => ({
    weight,
    reps,
    today: i === sets.length,
    date: dates[i] ?? t('marketing.how.today'),
  }))
})
</script>

<template>
  <section id="how" class="how" aria-labelledby="how-title">
    <div class="container">
      <div class="sets">
        <SectionTitle id="how-title">{{ t('marketing.how.title') }}</SectionTitle>
        <p>{{ t('marketing.how.lead') }}</p>
        <dl>
          <div>
            <dt>{{ t('marketing.how.last') }}</dt>
            <dd>{{ n(last[0]) }} <small>kg</small> × {{ last[1] }}</dd>
          </div>
          <div class="next">
            <dt>{{ t(logged ? 'marketing.how.today' : 'marketing.how.next') }}</dt>
            <dd>{{ n(weight) }} <small>kg</small> × {{ reps }}</dd>
          </div>
        </dl>
        <div class="action">
          <button type="button" :class="{ done: logged }" @click="toggle">
            {{ t(logged ? 'marketing.how.reset' : 'marketing.how.log') }}
          </button>
          <p role="status">{{ logged ? t('marketing.how.saved', { volume: n(weight * reps) }) : '' }}</p>
        </div>
        <p class="note">{{ t('marketing.how.note') }}</p>
      </div>

      <figure :class="{ logged }">
        <ol>
          <li
            v-for="set in history"
            :key="set.date"
            :class="{ today: set.today }"
            :aria-hidden="set.today && !logged ? 'true' : undefined"
          >
            <span class="load"><b>{{ n(set.weight) }}</b><span class="sr-only"> kg</span> × {{ set.reps }}</span>
            <span class="stack" :style="{ '--plates': set.weight / plateWeight }" aria-hidden="true" />
            <span class="date">{{ set.date }}</span>
          </li>
        </ol>
        <figcaption>{{ t('marketing.how.history') }}</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.how {
  --soft: color-mix(in oklab, var(--liftag-chalk) 76%, transparent);
  overflow: clip;
  padding-block: clamp(64px, 7.4vw, 112px) clamp(80px, 9vw, 136px);
  color: var(--liftag-chalk);
  background: var(--liftag-ink);
}
.container {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(40px, 6.4vw, 96px);
  align-items: end;
}
p, dt, figcaption {
  margin: 0;
  font: 400 clamp(16px, 1.25vw, 18px)/1.5 var(--liftag-font-body);
  color: var(--soft);
  text-wrap: pretty;
}
.sets { container-type: inline-size; }
.sets > p { margin-top: 20px; max-width: 30em; }

dl { margin: clamp(24px, 2.8vw, 40px) 0 0; }
dl div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
  padding-block: 12px;
  border-top: 1px solid var(--liftag-rule);
}
dd {
  margin: 0;
  font: 900 clamp(28px, 2.9vw, 42px)/1 var(--liftag-font-display);
  font-stretch: 76%;
  color: var(--soft);
  white-space: nowrap;
}
.next { flex-wrap: wrap; border-bottom: 1px solid var(--liftag-rule); }
.next dt { color: var(--liftag-chalk); }
.next dd { margin-left: auto; font-size: min(16cqi, 84px); color: var(--liftag-chalk); }
small { font-size: .5em; }

.action { display: flex; align-items: center; gap: 12px 20px; margin-top: 24px; }
.action p { flex: 1; min-height: 3em; align-content: center; color: var(--liftag-chalk); }
button {
  flex: none;
  min-height: 56px;
  padding: 0 28px;
  border: 0;
  border-radius: 12px;
  color: var(--liftag-ink);
  background: var(--liftag-primary);
  box-shadow: inset 0 1px #ffffff80, inset 0 -1px #0005;
  font: 650 18px/1.1 var(--liftag-font-body);
  font-stretch: 112%;
  transition: color .2s, background-color .2s, transform .3s var(--ease-out-expo);
}
button.done { color: var(--liftag-chalk); background: #30322b; box-shadow: inset 0 1px #ffffff2e, inset 0 -1px #0007; }
button:active { transform: translateY(2px); }
button:focus-visible { outline: 2px solid var(--liftag-chalk); outline-offset: 4px; }
@media (hover: hover) {
  button:hover { color: var(--liftag-ink); background: var(--liftag-chalk); }
}

/* Each session is the weight stack that was pinned that day. */
figure { margin: 0; }
ol {
  --slab: clamp(12px, 1.36vw, 20px);
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: clamp(5px, .9vw, 13px);
  align-items: end;
  margin: 0;
  padding: 0;
  list-style: none;
}
li { display: grid; gap: 12px; text-align: center; }
.load, .date { font: 500 clamp(12px, 1.1vw, 16px)/1.2 var(--liftag-font-body); color: var(--soft); white-space: nowrap; }
/* The last plate drops in behind its label. */
.load { position: relative; z-index: 1; }
.load b {
  display: block;
  font: 900 clamp(19px, 2.1vw, 31px)/1.1 var(--liftag-font-display);
  font-stretch: 76%;
  color: var(--liftag-chalk);
}
.stack { position: relative; height: calc(var(--plates) * var(--slab)); }
.stack::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 3px;
  background:
    radial-gradient(circle, #050605 0 21%, transparent 25%) center bottom / var(--slab) var(--slab) repeat-y,
    linear-gradient(90deg, #0009, transparent 16% 42%, #fffbea1f 64%, transparent 82%, #000a),
    repeating-linear-gradient(0deg, #050605 0 2px, #31342d 2px calc(var(--slab) - 1.5px), #686c5f calc(var(--slab) - 1.5px) var(--slab));
}
/* Today's stack is only an outline until the set is logged. */
.today .stack {
  border-radius: 3px;
  background: repeating-linear-gradient(0deg, transparent 0 calc(var(--slab) - 1px), var(--liftag-rule) calc(var(--slab) - 1px) var(--slab));
  box-shadow: inset 0 0 0 1px var(--liftag-rule);
}
.today .stack::before { clip-path: inset(100% 0 0); }
.today .stack::after {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: calc(var(--slab) - 1px);
  border-radius: 3px;
  opacity: 0;
  background: linear-gradient(#f1ffb0 0 1.5px, var(--liftag-primary) 1.5px);
}
.today .load b { color: var(--soft); }
.logged .today .stack::before { clip-path: inset(0); }
.logged .today .stack::after { opacity: 1; }
.logged .today :is(.load b, .date) { color: var(--liftag-chalk); }
figcaption { margin-top: 22px; padding-top: 14px; border-top: 1px solid var(--liftag-rule); }

@media (prefers-reduced-motion: no-preference) {
  /* The plates count up one at a time, then the top one lands. */
  .logged .today .stack::before { animation: count .7s steps(20) both; }
  .logged .today .stack::after { animation: land .38s .68s cubic-bezier(.5, 0, .75, 0) both; }
}
@keyframes count { from { clip-path: inset(100% 0 0); } to { clip-path: inset(0); } }
@keyframes land { from { opacity: 0; transform: translateY(-46px); } 30% { opacity: 1; } to { opacity: 1; transform: none; } }

@media (max-width: 860px) {
  .container { grid-template-columns: minmax(0, 1fr); gap: 44px; }
}
@media (max-width: 480px) {
  .action { flex-direction: column; align-items: stretch; }
  .action p { flex: none; min-height: 0; }
  .action p:empty { display: none; }
}
</style>
