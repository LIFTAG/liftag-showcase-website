<script setup lang="ts">
import { en as guideEn, sk as guideSk } from '~/i18n/messages/guides'
import { en as toolEn, sk as toolSk } from '~/i18n/messages/plateCalculator'
import type { WeightUnit } from '~/utils/oneRepMax'
import { BARS, loadBar, MAX_TARGET, nextLoadAbove, PLATES, warmUpSets } from '~/utils/plateMath'

definePageMeta({ key: 'plate-calculator' })

const TOOL = 'plate-calculator'
const { t } = useI18n({ useScope: 'local', messages: { en: { ...guideEn, ...toolEn }, sk: { ...guideSk, ...toolSk } } })
const { locale } = useSiteLocale()
const { data } = await useAsyncData(`tool-${TOOL}`, () => import('~/utils/toolData').then(m => m.toolPageData(TOOL, locale.value)), { watch: [locale] })
const page = computed(() => data.value!)

const unit = ref<WeightUnit>('kg')
const target = ref('100')
const bar = ref<number>(20)
const plates = ref<number[]>([...PLATES.kg])
watch(unit, (next) => {
  bar.value = BARS[next][0]!
  plates.value = [...PLATES[next]]
  target.value = next === 'kg' ? '100' : '225'
})

const number = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 2 }))
const format = (value: number) => number.value.format(value)
const targetValue = computed(() => {
  const value = Number(target.value.trim().replace(',', '.'))
  return target.value.trim() && Number.isFinite(value) && value > 0 && value <= MAX_TARGET[unit.value] ? value : null
})
const load = computed(() => targetValue.value === null ? null : loadBar(targetValue.value, bar.value, plates.value))
const above = computed(() => targetValue.value === null ? null : nextLoadAbove(targetValue.value, bar.value, plates.value))
const message = computed(() => {
  if (targetValue.value === null) return t('plateCalculator.invalid', { max: MAX_TARGET[unit.value], unit: unit.value })
  if (targetValue.value < bar.value) return t('plateCalculator.belowBar', { bar: format(bar.value), unit: unit.value })
  if (load.value!.exact) return ''
  const values = { target: format(targetValue.value), below: format(load.value!.total), unit: unit.value }
  return above.value === null ? t('plateCalculator.notExactBelow', values) : t('plateCalculator.notExact', { ...values, above: format(above.value) })
})
const warmUp = computed(() => load.value ? warmUpSets(load.value.total, bar.value, plates.value) : [])
/** 25 + 25 + 10, and 5 × 25 once the same plate repeats more than three times. */
function side(perSide: number[]) {
  if (!perSide.length) return t('plateCalculator.bareBar')
  return [...new Set(perSide)].flatMap((plate) => {
    const count = perSide.filter(item => item === plate).length
    return count > 3 ? [`${count} × ${format(plate)}`] : Array<string>(count).fill(format(plate))
  }).join(' + ')
}
const barLabel = computed(() => load.value?.perSide.length
  ? t('plateCalculator.loadedBar', { plates: side(load.value.perSide) })
  : t('plateCalculator.bareBar'))

/** Drawn height follows the real order of sizes, not exact diameters. */
const plateHeight = (plate: number) => 46 + 54 * (1 - PLATES[unit.value].indexOf(plate) / (PLATES[unit.value].length - 1))

function togglePlate(plate: number) {
  plates.value = plates.value.includes(plate) ? plates.value.filter(item => item !== plate) : [...plates.value, plate].sort((a, b) => b - a)
}

useToolSeo(TOOL, page, () => t('plateCalculator.crumb'), () => t('guides.toolsHub.crumb'))
</script>

<template>
  <GuideShell
    topic="tools" :title="page.h1" :lead="page.lead" :faqs="page.faqs" :sources="page.sources" :related="page.related"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.toolsHub.crumb'), path: '/tools' }, { name: t('plateCalculator.crumb'), path: `/tools/${TOOL}` }]"
  >
    <div class="plates">
      <form class="plates-form no-print" @submit.prevent>
        <div>
          <label class="plates-label" for="plate-target">{{ t('plateCalculator.target') }}</label>
          <div class="plates-input">
            <input id="plate-target" v-model="target" type="text" inputmode="decimal" autocomplete="off" :aria-invalid="targetValue === null" aria-describedby="plate-message">
            <span aria-hidden="true">{{ unit }}</span>
          </div>
        </div>
        <GuideChoice v-model="unit" name="unit" :legend="t('plateCalculator.unit')" :options="[{ value: 'kg', label: 'kg' }, { value: 'lb', label: 'lb' }]" />
        <GuideChoice v-model="bar" name="bar" :legend="t('plateCalculator.bar')" :options="BARS[unit].map(value => ({ value, label: `${value} ${unit}` }))" />
        <fieldset class="plates-sizes">
          <legend>{{ t('plateCalculator.plates') }}</legend>
          <p>{{ t('plateCalculator.platesHint') }}</p>
          <div><button v-for="plate in PLATES[unit]" :key="plate" type="button" :aria-pressed="plates.includes(plate)" @click="togglePlate(plate)">{{ format(plate) }}</button></div>
        </fieldset>
        <noscript>{{ t('plateCalculator.noscript') }}</noscript>
      </form>

      <section class="plates-result">
        <template v-if="load">
          <h2>{{ t('plateCalculator.perSide') }}</h2>
          <p class="plates-answer" aria-live="polite">{{ load.perSide.length ? side(load.perSide) : t('plateCalculator.emptyBar') }}<small v-if="load.perSide.length"> {{ unit }}</small></p>
          <div class="plates-bar" role="img" :aria-label="barLabel">
            <i class="plates-shaft" /><i class="plates-collar" />
            <span v-for="(plate, index) in load.perSide" :key="index" :style="{ height: `${plateHeight(plate)}%` }"><b>{{ format(plate) }}</b></span>
            <i class="plates-sleeve" />
          </div>
          <p class="plates-total">{{ t('plateCalculator.total', { total: format(load.total), unit }) }}</p>
        </template>
        <p id="plate-message" class="plates-message" aria-live="polite">{{ message }}</p>

        <template v-if="load">
          <h2>{{ t('plateCalculator.warmUp') }}</h2>
          <p v-if="!warmUp.length" class="plates-total">{{ t('plateCalculator.noWarmUp') }}</p>
          <table v-else class="guide-table">
            <thead><tr><th scope="col">{{ t('plateCalculator.warmUpSet') }}</th><th scope="col">{{ t('plateCalculator.warmUpWeight') }}</th><th scope="col">{{ t('plateCalculator.warmUpPlates') }}</th><th scope="col">{{ t('plateCalculator.warmUpReps') }}</th></tr></thead>
            <tbody>
              <tr v-for="(set, index) in warmUp" :key="index"><th scope="row">{{ index + 1 }}</th><td>{{ format(set.load.total) }} {{ unit }}</td><td>{{ side(set.load.perSide) }}</td><td>{{ set.reps }}</td></tr>
              <tr class="plates-work"><th scope="row">{{ t('plateCalculator.workSet') }}</th><td>{{ format(load.total) }} {{ unit }}</td><td>{{ side(load.perSide) }}</td><td>–</td></tr>
            </tbody>
          </table>
        </template>
      </section>
    </div>

    <GuideSections :sections="page.sections" />
  </GuideShell>
</template>

<style scoped>
.plates { display: grid; grid-template-columns: 320px minmax(0, 1fr); gap: 56px; align-items: start; margin-top: 44px; }
.plates-form { display: grid; gap: 26px; padding: 26px; border: 1px solid var(--guide-line); border-radius: 18px; background: var(--guide-panel); }
.plates-label, .plates-sizes legend { display: block; margin-bottom: 10px; padding: 0; font-size: 15px; font-weight: 600; }
.plates-input { position: relative; }
.plates-input input { width: 100%; min-height: 58px; padding: 0 56px 0 16px; border: 1px solid oklch(37% .015 115); border-radius: 12px; background: oklch(12% .005 115); color: inherit; font: 500 26px/1 var(--liftag-font-headline); }
.plates-input input[aria-invalid='true'] { border-color: var(--liftag-red-neon); }
.plates-input span { position: absolute; top: 50%; right: 18px; color: var(--guide-soft); font-size: 15px; transform: translateY(-50%); }
.plates-sizes { min-width: 0; margin: 0; padding: 0; border: 0; }
.plates-sizes legend { margin-bottom: 2px; }
.plates-sizes p { margin: 0 0 10px; color: oklch(68% .008 115); font-size: 13px; }
.plates-sizes div { display: flex; flex-wrap: wrap; gap: 8px; }
.plates-sizes button { min-width: 48px; min-height: 44px; padding: 0 10px; border: 1px dashed oklch(38% .01 115); border-radius: 10px; background: transparent; color: oklch(60% .008 115); font: 500 14px var(--liftag-font-body); text-decoration: line-through; cursor: pointer; }
.plates-sizes button[aria-pressed='true'] { border: 1px solid oklch(46% .02 115); color: oklch(96% .007 115); text-decoration: none; }
.plates-form noscript { font-size: 14px; }
.plates-result h2 { margin: 0 0 8px; font-family: var(--liftag-font-headline); font-size: 22px; font-weight: 500; letter-spacing: -.03em; }
.plates-answer { margin: 0; color: var(--liftag-primary); font-family: var(--liftag-font-headline); font-size: clamp(34px, 5vw, 54px); font-weight: 500; line-height: 1.1; letter-spacing: -.045em; font-variant-numeric: tabular-nums; }
.plates-answer small { font-size: .5em; letter-spacing: -.02em; }
.plates-bar { display: flex; align-items: center; gap: 4px; height: 170px; margin: 26px 0 12px; overflow: hidden; }
.plates-shaft { flex: 0 1 26%; min-width: 24px; height: 10px; margin-right: -4px; border-radius: 3px 0 0 3px; background: linear-gradient(oklch(72% .005 115), oklch(42% .005 115)); }
.plates-collar { width: 10px; height: 34px; border-radius: 3px; background: oklch(62% .005 115); }
.plates-sleeve { flex: 1; min-width: 20px; height: 16px; margin-left: -4px; border-radius: 0 4px 4px 0; background: linear-gradient(oklch(72% .005 115), oklch(42% .005 115)); }
.plates-bar span { display: flex; flex-shrink: 0; align-items: center; justify-content: center; width: 34px; border: 1px solid oklch(46% .02 115); border-radius: 7px; background: oklch(22% .008 115); }
.plates-bar b { font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.plates-total { margin: 0; color: var(--guide-soft); font-size: 15px; }
.plates-message { min-height: 24px; margin: 8px 0 32px; color: #ffb3c2; font-size: 14px; line-height: 1.55; }
.plates-work th, .plates-work td { color: oklch(96% .007 115) !important; font-weight: 600 !important; }
@media (max-width: 900px) {
  .plates { grid-template-columns: minmax(0, 1fr); gap: 34px; margin-top: 32px; }
  .plates-form { padding: 22px 18px; }
}
@media (max-width: 480px) { .plates-bar { height: 140px; gap: 3px; } .plates-bar span { width: 27px; } .plates-bar b { font-size: 11px; } }
</style>
