<script setup lang="ts">
import { en as guideEn, sk as guideSk } from '~/i18n/messages/guides'
import { en as toolEn, sk as toolSk } from '~/i18n/messages/planGenerator'
import {
  answersFromQuery, answersToQuery, DEFAULT_ANSWERS, focusChangesPlan, generatePlan, PLAN_DAYS, PLAN_FOCUSES, PLAN_GEARS, PLAN_GOALS, PLAN_LEVELS, PLAN_MINUTES,
  type PlanAnswers, type PlanDayKey,
} from '~/utils/planGenerator'
import { slotView } from '~/utils/slotView'
import { muscleLabel } from '~/utils/trainingFormat'

// Answers survive the language switch, which only changes the path prefix.
definePageMeta({ key: 'workout-plan-generator' })

const TOOL = 'workout-plan-generator'
const { t } = useI18n({ useScope: 'local', messages: { en: { ...guideEn, ...toolEn }, sk: { ...guideSk, ...toolSk } } })
const route = useRoute()
const { locale, switching } = useSiteLocale()
const { data } = await useAsyncData(`tool-${TOOL}`, () => import('~/utils/toolData').then(m => m.toolPageData(TOOL, locale.value)), { watch: [locale] })
const page = computed(() => data.value!)

const answers = reactive<PlanAnswers>({ ...DEFAULT_ANSWERS })
const plan = computed(() => generatePlan(answers))
const isNew = computed(() => answers.level === 'new')
const focusHasNoRoom = computed(() => answers.focus !== 'balanced' && !focusChangesPlan(answers))
watch(isNew, (value) => { if (value && answers.days === 5) answers.days = 4 })

const options = <T extends string | number>(values: readonly T[], key?: string) =>
  values.map(value => ({ value, label: key ? t(`planGenerator.${key}.${value}`) : String(value) }))
const dayOptions = computed(() => options(PLAN_DAYS).map(option => ({ ...option, disabled: isNew.value && option.value === 5 })))

const dayName = (key: PlanDayKey) => t(`planGenerator.dayNames.${key}`)
const days = computed(() => plan.value.days.map(day => ({
  key: day.key, name: dayName(day.key), minutes: day.minutes, slots: day.slots.map(slot => slotView(slot, locale.value)),
})))
const week = computed(() => plan.value.week.map(index => index === null
  ? { label: t('planGenerator.rest'), rest: true }
  : { label: dayName(plan.value.days[index]!.key), rest: false }))
const longest = computed(() => Math.max(...plan.value.days.map(day => day.minutes)))
const rules = computed(() => {
  const { level, gear, goal } = plan.value.answers
  const [from, to] = plan.value.repsInReserve
  return [
    t('planGenerator.ruleWarmUp'),
    ...(level === 'new' ? [t('planGenerator.ruleNew')] : []),
    t('planGenerator.ruleReserve', { from, to }),
    t(gear === 'bodyweight' ? 'planGenerator.ruleProgressBodyweight' : 'planGenerator.ruleProgress'),
    ...(goal === 'fat-loss' ? [t('planGenerator.ruleWalk')] : []),
    t('planGenerator.ruleDoctor'),
  ]
})
const volume = computed(() => plan.value.weeklySets.map(({ muscle, sets }) => ({ label: muscleLabel(muscle, locale.value), sets })))

// The page is prerendered with the default plan. During hydration Nuxt hides the
// query of a prerendered URL and puts it back later, so a shared link can only be
// read once Nuxt is ready. Answers changed before that win over the link.
let disposed = false
let ready = false
let editedBeforeReady = false
function syncUrl() {
  if (switching.value) return
  const query = new URLSearchParams(window.location.search)
  for (const [key, value] of new URLSearchParams(answersToQuery(answers))) query.set(key, value)
  window.history.replaceState(window.history.state, '', `${route.path}?${query}${window.location.hash}`)
}
watch(answers, () => {
  if (ready) syncUrl()
  else editedBeforeReady = true
})
// The language switch rebuilds the URL from the query the page was opened with.
watch(switching, (active) => { if (!active && ready && (window.location.search || answersToQuery(answers) !== answersToQuery(DEFAULT_ANSWERS))) syncUrl() })
onNuxtReady(async () => {
  if (disposed) return
  if (editedBeforeReady) syncUrl()
  else Object.assign(answers, answersFromQuery(Object.fromEntries(new URLSearchParams(window.location.search))))
  await nextTick()
  ready = true
})
onBeforeUnmount(() => { disposed = true })

const copyStatus = ref('')
async function copyLink() {
  try {
    await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?${answersToQuery(answers)}`)
    copyStatus.value = t('planGenerator.linkCopied')
  }
  catch {
    copyStatus.value = t('planGenerator.copyFailed')
  }
}
function printPlan() {
  window.print()
}

useToolSeo(TOOL, page, () => t('planGenerator.crumb'), () => t('guides.toolsHub.crumb'))
</script>

<template>
  <GuideShell
    topic="plans" :title="page.h1" :lead="page.lead" :faqs="page.faqs" :sources="page.sources" :related="page.related"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.toolsHub.crumb'), path: '/tools' }, { name: t('planGenerator.crumb'), path: `/tools/${TOOL}` }]"
  >
    <div class="planner">
      <form class="planner-form no-print" :aria-label="t('planGenerator.form')" @submit.prevent>
        <GuideChoice v-model="answers.goal" name="goal" :legend="t('planGenerator.goal')" :options="options(PLAN_GOALS, 'goals')" />
        <GuideChoice v-model="answers.level" name="level" :legend="t('planGenerator.level')" :options="options(PLAN_LEVELS, 'levels')" />
        <GuideChoice v-model="answers.gear" name="gear" :legend="t('planGenerator.gear')" :options="options(PLAN_GEARS, 'gears')" />
        <div class="planner-pair">
          <GuideChoice v-model="answers.days" name="days" :legend="t('planGenerator.days')" :options="dayOptions" />
          <GuideChoice v-model="answers.minutes" name="minutes" :legend="t('planGenerator.minutes')" :options="options(PLAN_MINUTES)" />
        </div>
        <p v-if="isNew" class="planner-hint">{{ t('planGenerator.fiveDays') }}</p>
        <GuideChoice v-model="answers.focus" name="focus" :legend="t('planGenerator.focus')" :options="options(PLAN_FOCUSES, 'focuses')" />
        <p v-if="focusHasNoRoom" class="planner-hint" role="status">{{ t('planGenerator.focusNoRoom') }}</p>
        <noscript>{{ t('planGenerator.noscript') }}</noscript>
      </form>

      <section class="planner-result" :aria-label="t('planGenerator.result')">
        <header>
          <h2>{{ t('planGenerator.result') }}</h2>
          <p aria-live="polite">{{ t('planGenerator.summary', { days: plan.answers.days, minutes: longest }) }}</p>
          <div class="planner-actions no-print">
            <button class="guide-btn guide-btn--main" type="button" @click="printPlan">{{ t('planGenerator.print') }}</button>
            <button class="guide-btn" type="button" @click="copyLink">{{ t('planGenerator.copyLink') }}</button>
            <span role="status">{{ copyStatus }}</span>
          </div>
        </header>

        <h3>{{ t('planGenerator.week') }}</h3>
        <GuideWeek :days="week" />
        <p v-if="plan.alternating" class="planner-note">{{ t('planGenerator.alternating') }}</p>

        <section v-for="day in days" :key="day.key" class="planner-day">
          <h3>{{ day.name }} <span>{{ t('planGenerator.dayMinutes', { minutes: day.minutes }) }}</span></h3>
          <GuideExerciseTable :slots="day.slots" :label="day.name" />
        </section>

        <h3>{{ t('planGenerator.rules') }}</h3>
        <ul class="planner-rules"><li v-for="rule in rules" :key="rule">{{ rule }}</li></ul>

        <h3>{{ t('planGenerator.volume') }}</h3>
        <dl class="planner-volume"><div v-for="row in volume" :key="row.label"><dt>{{ row.label }}</dt><dd>{{ row.sets }}</dd></div></dl>
        <p class="planner-note">{{ t('planGenerator.volumeNote') }}</p>
      </section>
    </div>

    <GuideSections :sections="page.sections" />
  </GuideShell>
</template>

<style scoped>
.planner { margin-top: 44px; }
.planner-form { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px 48px; padding: 30px 32px 32px; border: 1px solid var(--guide-line); border-radius: 18px; background: var(--guide-panel); }
.planner-pair { display: grid; grid-template-columns: auto auto; justify-content: start; gap: 24px 40px; }
.planner-hint { grid-column: 1 / -1; margin: -12px 0 0; color: oklch(68% .008 115); font-size: 13px; line-height: 1.5; }
.planner-form noscript { grid-column: 1 / -1; font-size: 14px; }
.planner-result { margin-top: 52px; }
.planner-result h2 { margin: 0; font-family: var(--liftag-font-headline); font-size: clamp(26px, 3.4vw, 38px); font-weight: 500; letter-spacing: -.04em; }
.planner-result header p { margin: 6px 0 0; color: var(--guide-soft); font-size: 16px; }
.planner-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 12px; margin-top: 20px; }
.planner-actions span { color: var(--guide-soft); font-size: 14px; }
.planner-result h3 { margin: 44px 0 14px; font-family: var(--liftag-font-headline); font-size: 22px; font-weight: 500; letter-spacing: -.03em; }
.planner-result h3 span { margin-left: 8px; color: oklch(68% .008 115); font: 400 14px var(--liftag-font-body); letter-spacing: 0; }
.planner-note { max-width: 72ch; margin: 14px 0 0; color: var(--guide-soft); font-size: 14px; line-height: 1.6; }
.planner-rules { max-width: 72ch; margin: 0; padding-left: 20px; color: var(--guide-soft); font-size: 15px; line-height: 1.65; }
.planner-rules li { margin-bottom: 8px; }
.planner-volume { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 0 32px; margin: 0; }
.planner-volume div { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--guide-line); font-size: 15px; }
.planner-volume dt { color: var(--guide-soft); }
.planner-volume dd { margin: 0; font-weight: 600; font-variant-numeric: tabular-nums; }
@media (max-width: 860px) {
  .planner { margin-top: 32px; }
  .planner-form { grid-template-columns: minmax(0, 1fr); gap: 26px; padding: 22px 18px 24px; }
}
@media (max-width: 480px) { .planner-pair { grid-template-columns: minmax(0, 1fr); } }
@media print { .planner, .planner-result { margin-top: 0; } .planner-day { break-inside: avoid; } }
/* The introduction describes the example plan, not the one being printed. */
@media print { :global(.guide-page:has(.planner) .guide-lead) { display: none; } }
</style>
