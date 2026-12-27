<script setup lang="ts">
import type { DevGuide } from '~/content/dev/guide'
import { duration, exampleMonth, pilotChange, staffTime, type GuideMonth } from '~/utils/devGuideWorksheet'

const props = defineProps<{ copy: DevGuide['trial'] }>()
const month = defineModel<GuideMonth>({ required: true })
const text = useDevText()
const { locale } = useSiteLocale()
const ready = shallowRef(false)
onMounted(() => { ready.value = true })

const measures = computed(() => [
  { key: 'minutes', label: text('guideMinutes'), min: 1, max: 240, unit: ' min' },
  { key: 'days', label: text('guideDays'), min: 1, max: 31, unit: '' },
  { key: 'clubs', label: text('guideClubs'), min: 1, max: 50, unit: '' },
  { key: 'pilot', label: props.copy.minutes, min: 0, max: 240, unit: ' min' },
] as const)
const visibleMeasures = computed(() => measures.value.flatMap(item => {
  const value = month.value[item.key]
  return value === null ? [] : [{ ...item, value, fill: 100 * (value - item.min) / (item.max - item.min) + '%' }]
}))
const time = computed(() => staffTime(month.value))
const hours = computed(() => Math.floor(time.value.total / 60))
const minutes = computed(() => time.value.total % 60)
const primary = computed(() => new Intl.NumberFormat(locale.value).format(hours.value || minutes.value))
const longest = computed(() => Math.max(time.value.total, time.value.compared ?? 0))

function setMeasure(key: keyof GuideMonth, value: number) {
  month.value = { ...month.value, [key]: value }
}

function togglePilot() {
  const pilot = month.value.pilot === null ? month.value.minutes : null
  month.value = { ...month.value, pilot }
}

function onSlide(key: keyof GuideMonth, event: Event) {
  setMeasure(key, (event.currentTarget as HTMLInputElement).valueAsNumber)
}
</script>

<template>
  <section id="time" aria-labelledby="calc-title" class="dv-calc">
    <p class="dv-eyebrow">{{ text('guideTime') }}</p>
    <h2 id="calc-title" class="dv-heading">{{ text('guideCost') }}</h2>
    <p class="dv-body">{{ text('guideExplain') }}</p>
    <div class="dv-instrument">
      <div class="dv-ranges">
        <template v-for="item in visibleMeasures" :key="item.key">
          <div class="dv-control">
            <label :for="'measure-' + item.key">{{ item.label }}</label>
            <div class="dv-step">
              <button type="button" :aria-label="item.label + ' −1'" :disabled="!ready || item.value <= item.min"
                @click="setMeasure(item.key, item.value - 1)">−</button>
              <span aria-hidden="true">{{ item.value }}{{ item.unit }}</span>
              <button type="button" :aria-label="item.label + ' +1'" :disabled="!ready || item.value >= item.max"
                @click="setMeasure(item.key, item.value + 1)">+</button>
            </div>
            <input :id="'measure-' + item.key" type="range" :value="item.value"
              :disabled="!ready" :min="item.min" :max="item.max" step="1"
              :aria-valuetext="item.value + item.unit" :style="{ '--fill': item.fill }" @input="onSlide(item.key, $event)" />
          </div>
          <div v-if="item.key === 'clubs'" class="dv-adjust">
            <label>
              <input type="checkbox" :checked="month.pilot !== null" :disabled="!ready" @change="togglePilot" />
              {{ copy.compare }}
            </label>
            <button type="button" :disabled="!ready" @click="month = { ...exampleMonth }">{{ copy.reset }}</button>
          </div>
        </template>
      </div>
      <div class="dv-totals">
        <output>
          <span class="dv-now">{{ copy.current }}</span>
          <span class="dv-total">
            <span><strong>{{ primary }}</strong> {{ hours ? 'h' : 'min' }}</span>
            <span v-if="hours && minutes" class="dv-remainder">{{ minutes }} min</span>
          </span>
          <template v-if="time.compared !== null && time.difference !== null">
            <span class="dv-meter" aria-hidden="true"><i :style="{ transform: 'scaleX(' + time.total / longest + ')' }" /></span>
            <span class="dv-pilot">{{ copy.compared }} <b>{{ duration(time.compared, locale) }}</b></span>
            <span class="dv-meter" aria-hidden="true"><i :style="{ transform: 'scaleX(' + time.compared / longest + ')' }" /></span>
            <span class="dv-diff">{{ pilotChange(time.difference, copy, locale) }}</span>
          </template>
        </output>
        <p :class="{ 'dv-pilot-hint': time.compared !== null }">{{ time.compared === null ? text('guideLimit') : copy.hint }}</p>
        <p class="dv-formula">{{ text('guideFormula') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-heading { font-size: clamp(2.18rem, 3.78vw, 4.25rem); max-width: 20ch; }
.dv-body { margin-block: 22px 40px; }
.dv-instrument { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: start; gap: clamp(24px, 3vw, 52px); }
.dv-ranges { min-width: 0; }
.dv-control { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 0 8px; margin-bottom: 12px; }
.dv-control label { font-size: .99rem; font-weight: 525; line-height: 1.38; text-wrap: pretty; }
.dv-step { display: flex; align-items: center; font: 520 .81rem/1.35 var(--liftag-font-mono); }
.dv-step span { min-width: 7ch; text-align: center; }
button { cursor: pointer; color: inherit; background: none; border: 0; padding: 0; }
.dv-step button { width: 34px; min-height: 40px; font-size: 1.15rem; }
button:disabled { opacity: .48; cursor: default; }
input[type=range] {
  --rail: linear-gradient(90deg, var(--dv-accent) var(--fill), var(--dv-line) var(--fill));
  appearance: none;
  background: none;
  grid-column: 1 / -1;
  width: 100%;
  margin: 0;
  height: 44px;
  cursor: pointer;
}
input[type=range]::-webkit-slider-runnable-track { height: 3px; background: var(--rail); }
input[type=range]::-moz-range-track { height: 3px; background: var(--rail); }
input[type=range]::-webkit-slider-thumb {
  appearance: none;
  margin-top: -8px;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  border: 3px solid var(--dv-bg);
  background: var(--dv-accent);
  outline: 1px solid var(--dv-accent);
}
input[type=range]::-moz-range-thumb {
  box-sizing: border-box;
  width: 19px;
  height: 19px;
  border-radius: 50%;
  border: 3px solid var(--dv-bg);
  background: var(--dv-accent);
  outline: 1px solid var(--dv-accent);
}
.dv-adjust { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 16px; }
.dv-adjust + .dv-control { margin-top: 12px; }
.dv-adjust label, .dv-adjust button { display: flex; align-items: center; min-height: 44px; cursor: pointer; font-size: .9rem; }
.dv-adjust button { color: var(--dv-muted); text-decoration: underline; text-underline-offset: .24em; }
.dv-adjust input { margin: 0 10px 0 0; width: 18px; height: 18px; cursor: pointer; accent-color: var(--dv-accent); color-scheme: dark; }
.dv-totals {
  align-self: stretch;
  display: flex;
  flex-direction: column;
  padding: clamp(22px, 2.5vw, 38px);
  background: var(--dv-panel);
  border: 1px solid var(--dv-line);
  border-radius: 10px;
}
output { display: block; margin-bottom: 20px; }
.dv-now, .dv-pilot { font-size: .95rem; line-height: 1.5; display: flex; flex-wrap: wrap; gap: 0 8px; align-items: baseline; justify-content: space-between; }
.dv-pilot b { font-weight: 600; }
.dv-total { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; margin-top: 11px; color: var(--dv-accent); font: 520 clamp(1.7rem, 2.8vw, 3.1rem)/1.08 var(--dv-display); white-space: nowrap; letter-spacing: -.05em; }
.dv-total strong { font-size: clamp(2.7rem, 5vw, 5.3rem); font-weight: inherit; letter-spacing: -.065em; }
.dv-remainder { font-size: .75em; }
.dv-meter { background: var(--dv-line); display: block; height: 4px; margin: 12px 0 18px; }
.dv-meter i { display: block; height: 100%; background: var(--dv-fg); transform-origin: left center; }
.dv-total + .dv-meter i { background: var(--dv-accent); }
.dv-diff { font-size: 1.08rem; line-height: 1.4; font-weight: 585; }
.dv-totals p { margin-top: auto; font-size: .935rem; color: var(--dv-muted); line-height: 1.5; text-wrap: pretty; }
.dv-totals .dv-formula { margin-top: 18px; padding-top: 16px; border-top: 1px solid var(--dv-line); font: 500 .755rem/1.5 var(--liftag-font-mono); }
@media (hover: hover) and (pointer: fine) {
  button:enabled:hover, .dv-adjust label:hover { color: var(--dv-accent); }
}
@media (max-width: 1080px) and (min-width: 851px), (max-width: 660px) {
  .dv-instrument { grid-template-columns: 1fr; }
  .dv-total strong { font-size: clamp(2.8rem, 12vw, 4.8rem); }
}
@media (max-width: 400px) {
  .dv-control label { font-size: .92rem; }
  .dv-step button { width: 30px; }
}
@media print {
  .dv-calc { break-before: page; break-inside: avoid; }
  .dv-ranges input, .dv-adjust, .dv-step button, .dv-meter, .dv-pilot-hint { display: none; }
  .dv-control { margin-bottom: 5pt; }
  .dv-control label, .dv-step, .dv-pilot, .dv-now, .dv-diff { font-size: 10pt; }
  .dv-totals { border: 0; padding: 0; }
  .dv-total, .dv-total strong { font-size: 18pt; margin-top: 0; }
  output { margin-bottom: 0; }
}
</style>
