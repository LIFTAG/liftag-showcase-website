<script setup lang="ts">
import { TRAINING_EXERCISES } from '~/content/training/exercises'
import { en as guideEn, sk as guideSk } from '~/i18n/messages/guides'
import { en as toolEn, sk as toolSk } from '~/i18n/messages/startingWeight'
import { fromKg, kgToLb, lbToKg, type WeightUnit } from '~/utils/oneRepMax'
import { exercisePhoto } from '~/utils/slotView'
import { BODYWEIGHT_LIMITS_KG, START_LIFTS, startWeight, startWeights, validBodyweightKg, type StartExperience, type StartWeight } from '~/utils/startingWeight'
import type { ComparisonSex } from '~/utils/strengthStandards'

definePageMeta({ key: 'starting-weight-calculator' })

const TOOL = 'starting-weight-calculator'
const { t } = useI18n({ useScope: 'local', messages: { en: { ...guideEn, ...toolEn }, sk: { ...guideSk, ...toolSk } } })
const { href, locale } = useSiteLocale()
const { data } = await useAsyncData(`tool-${TOOL}`, () => import('~/utils/toolData').then(m => m.toolPageData(TOOL, locale.value)), { watch: [locale] })
const page = computed(() => data.value!)

const unit = ref<WeightUnit>('kg')
const sex = ref<ComparisonSex>('female')
const experience = ref<StartExperience>('never')
const bodyweight = ref('70')

const bodyweightKg = computed(() => {
  const value = Number(bodyweight.value.trim().replace(',', '.'))
  if (!bodyweight.value.trim() || Number.isNaN(value)) return null
  return unit.value === 'kg' ? value : lbToKg(value)
})
const valid = computed(() => validBodyweightKg(bodyweightKg.value))
// Rounded inwards, so that the limits shown are accepted.
const limits = computed(() => {
  const [min, max] = BODYWEIGHT_LIMITS_KG.map(kg => fromKg(kg, unit.value))
  return [Math.ceil(min!), Math.floor(max!)]
})

// Changing the unit keeps the person, not the digits.
watch(unit, (next) => {
  const value = Number(bodyweight.value.replace(',', '.'))
  if (!bodyweight.value.trim() || Number.isNaN(value)) return
  bodyweight.value = String(Math.round(next === 'lb' ? kgToLb(value) : lbToKg(value)))
})

const number = computed(() => new Intl.NumberFormat(locale.value, { maximumFractionDigits: 2 }))
function weightText({ lift, weight }: StartWeight) {
  return lift.kind === 'plates' && weight === 0 ? t('startingWeight.emptySled') : `${number.value.format(weight)} ${unit.value}`
}
function weightNote({ lift, weight, belowBar }: StartWeight) {
  if (belowBar) return t('startingWeight.belowBar')
  if (lift.kind === 'barbell') return t('startingWeight.withBar')
  if (lift.kind === 'plates') return weight === 0 ? '' : t('startingWeight.platesOnly')
  if (lift.kind === 'dumbbell') return t(lift.exercise === 'dumbbell-goblet-squat' || lift.exercise === 'single-arm-dumbbell-row' ? 'startingWeight.oneDumbbell' : 'startingWeight.perDumbbell')
  return ''
}
const groups = computed(() => {
  if (!valid.value) return []
  const results = startWeights({ bodyweightKg: bodyweightKg.value!, sex: sex.value, experience: experience.value, unit: unit.value })
  const inGroup = { machines: ['stack', 'plates'], dumbbell: ['dumbbell'], barbell: ['barbell'] } as const
  return Object.entries(inGroup).map(([key, kinds]) => ({
    key, rows: results.filter(({ lift }) => (kinds as readonly string[]).includes(lift.kind)),
  }))
})

/** A fixed table answers the question without typing, for readers and for search engines. */
const TABLE_WEIGHTS = [50, 60, 70, 80, 90, 100]
const TABLE_LIFTS = START_LIFTS.filter(({ exercise }) => [
  'standard-leg-press', 'machine-chest-press', 'lat-pulldown', 'machine-seated-row', 'machine-shoulder-press', 'machine-leg-extension', 'machine-seated-leg-curl', 'dumbbell-goblet-squat', 'flat-dumbbell-bench-press', 'standing-dumbbell-bicep-curl',
].includes(exercise))
const table = computed(() => TABLE_LIFTS.map(lift => ({
  exercise: lift.exercise,
  name: TRAINING_EXERCISES[lift.exercise].name[locale.value],
  cells: TABLE_WEIGHTS.map(kg => (['female', 'male'] as const)
    .map(group => number.value.format(startWeight(lift, { bodyweightKg: kg, sex: group, experience: 'never', unit: 'kg' }).weight)).join(' / ')),
})))

useToolSeo(TOOL, page, () => t('startingWeight.crumb'), () => t('guides.toolsHub.crumb'))
</script>

<template>
  <GuideShell
    topic="tools" :title="page.h1" :lead="page.lead" :faqs="page.faqs" :sources="page.sources" :related="page.related"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.toolsHub.crumb'), path: '/tools' }, { name: t('startingWeight.crumb'), path: `/tools/${TOOL}` }]"
  >
    <div class="start">
      <form class="start-form no-print" :aria-label="t('startingWeight.form')" @submit.prevent>
        <div>
          <label class="start-label" for="start-bodyweight">{{ t('startingWeight.bodyweight') }}</label>
          <div class="start-input">
            <input id="start-bodyweight" v-model="bodyweight" type="text" inputmode="decimal" autocomplete="off" :aria-invalid="!valid" :aria-describedby="valid ? undefined : 'start-error'">
            <span aria-hidden="true">{{ unit }}</span>
          </div>
          <p v-if="!valid" id="start-error" class="start-error" role="alert">{{ t('startingWeight.invalid', { from: limits[0], to: limits[1], unit }) }}</p>
        </div>
        <GuideChoice v-model="unit" name="unit" :legend="t('startingWeight.unit')" :options="[{ value: 'kg', label: 'kg' }, { value: 'lb', label: 'lb' }]" />
        <GuideChoice v-model="sex" name="sex" :legend="t('startingWeight.sex')" :options="[{ value: 'female', label: t('startingWeight.women') }, { value: 'male', label: t('startingWeight.men') }]" />
        <GuideChoice v-model="experience" name="experience" :legend="t('startingWeight.experience')" :options="[{ value: 'never', label: t('startingWeight.never') }, { value: 'returning', label: t('startingWeight.returning') }]" />
        <noscript>{{ t('startingWeight.noscript') }}</noscript>
      </form>

      <section class="start-result">
        <h2>{{ t('startingWeight.result') }}</h2>
        <p>{{ t('startingWeight.resultNote') }}</p>
        <div v-for="group in groups" :key="group.key" class="start-group">
          <h3>{{ t(`startingWeight.groups.${group.key}`) }}</h3>
          <ul>
            <li v-for="row in group.rows" :key="row.lift.exercise">
              <img :src="exercisePhoto(row.lift.exercise)" width="320" height="180" loading="lazy" decoding="async" alt="">
              <a :href="href(`/exercises/${row.lift.exercise}`)">{{ TRAINING_EXERCISES[row.lift.exercise].name[locale] }}</a>
              <span class="start-weight" :class="{ quiet: row.belowBar }"><strong v-if="!row.belowBar">{{ weightText(row) }}</strong><small v-if="weightNote(row)">{{ weightNote(row) }}</small></span>
            </li>
          </ul>
        </div>
      </section>
    </div>

    <section class="guide-section">
      <h2>{{ t('startingWeight.table') }}</h2>
      <p>{{ t('startingWeight.tableNote') }}</p>
      <div class="guide-table-wrap">
        <table class="guide-table start-table">
          <thead><tr><th scope="col">{{ t('startingWeight.exercise') }}</th><th v-for="kg in TABLE_WEIGHTS" :key="kg" scope="col">{{ kg }} kg</th></tr></thead>
          <tbody><tr v-for="row in table" :key="row.exercise"><th scope="row">{{ row.name }}</th><td v-for="(cell, index) in row.cells" :key="TABLE_WEIGHTS[index]">{{ cell }}</td></tr></tbody>
        </table>
      </div>
    </section>

    <GuideSections :sections="page.sections" />
  </GuideShell>
</template>

<style scoped>
.start { display: grid; grid-template-columns: 320px minmax(0, 1fr); gap: 56px; align-items: start; margin-top: 44px; }
.start-form { position: sticky; top: calc(var(--liftag-nav-h) + 20px); display: grid; gap: 26px; padding: 26px; border: 1px solid var(--guide-line); border-radius: 18px; background: var(--guide-panel); }
.start-label { display: block; margin-bottom: 10px; font-size: 15px; font-weight: 600; }
.start-input { position: relative; }
.start-input input { width: 100%; min-height: 58px; padding: 0 56px 0 16px; border: 1px solid oklch(37% .015 115); border-radius: 12px; background: oklch(12% .005 115); color: inherit; font: 500 26px/1 var(--liftag-font-headline); }
.start-input input[aria-invalid='true'] { border-color: var(--liftag-red-neon); }
.start-input span { position: absolute; top: 50%; right: 18px; color: var(--guide-soft); font-size: 15px; transform: translateY(-50%); }
.start-error { margin: 8px 0 0; color: #ff8aa3; font-size: 13px; line-height: 1.5; }
.start-form noscript { font-size: 14px; }
.start-result h2 { margin: 0; font-family: var(--liftag-font-headline); font-size: clamp(24px, 3vw, 34px); font-weight: 500; letter-spacing: -.035em; }
.start-result > p { margin: 8px 0 0; color: var(--guide-soft); font-size: 15px; line-height: 1.6; }
.start-group h3 { margin: 32px 0 6px; color: oklch(68% .008 115); font-size: 14px; font-weight: 500; }
.start-group ul { margin: 0; padding: 0; list-style: none; }
.start-group li { display: grid; grid-template-columns: 72px minmax(0, 1fr) auto; gap: 16px; align-items: center; padding: 10px 0; border-top: 1px solid var(--guide-line); }
.start-group img { display: block; width: 100%; height: auto; border-radius: 7px; background: #000; filter: brightness(1.2); }
.start-group a { color: inherit; font-size: 16px; line-height: 1.35; text-decoration: none; }
.start-group a:hover { color: var(--liftag-primary); }
.start-weight { max-width: 190px; text-align: right; }
.start-weight strong { display: block; color: var(--liftag-primary); font-size: 19px; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.start-weight small { display: block; color: oklch(68% .008 115); font-size: 12px; line-height: 1.4; }
.start-table td, .start-table thead th:not(:first-child) { white-space: nowrap; font-variant-numeric: tabular-nums; }
@media (max-width: 900px) {
  .start { grid-template-columns: minmax(0, 1fr); gap: 36px; margin-top: 32px; }
  .start-form { position: static; padding: 22px 18px; }
}
@media (max-width: 480px) {
  .start-group li { grid-template-columns: 56px minmax(0, 1fr) auto; gap: 12px; }
  .start-weight { max-width: 128px; }
  .start-weight strong { font-size: 17px; }
}
</style>
