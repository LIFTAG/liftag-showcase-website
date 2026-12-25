<script setup lang="ts">
import { en, sk } from '~/i18n/messages/guides'
import { localizeContentLinks } from '~/utils/localizeContentLinks'
import { SITE_URL } from '~/utils/seoSchema'

const route = useRoute()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const lang = locale.value
const slug = String(route.params.slug)
const { data } = await useAsyncData(`workout-plan-${slug}-${lang}`, () => import('~/utils/guideData').then(m => m.planPageData(slug, lang)))
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const plan = computed(() => data.value!)
const PATH = `/workout-plans/${slug}`
const pdf = `/downloads/${slug}-${lang}.pdf`
const { planMeta } = usePlanMeta(t)
const facts = computed(() => [
  { label: t('guides.plans.level'), value: t(plan.value.level === 'beginner' ? 'guides.plans.beginner' : 'guides.plans.experienced') },
  ...planMeta(plan.value),
])
const restDay = computed(() => lang === 'sk' ? 'Voľno' : 'Rest')
const contents = computed(() => [
  { id: 'workouts', label: t('guides.plans.workouts') },
  { id: 'progress', label: t('guides.plans.progress') },
  ...plan.value.sections.map((section, index) => ({ id: `part-${index + 1}`, label: section.heading })),
  { id: 'faq', label: t('guides.questions') },
])
function printPage() {
  window.print()
}

const ogImage = `${SITE_URL}/api/og/guide?path=${PATH}&lang=${lang}`
useLiftagSeo(() => ({
  title: plan.value.seoTitle, description: plan.value.description, path: PATH, type: 'article',
  publishedTime: plan.value.datePublished, modifiedTime: plan.value.dateModified, image: ogImage,
}))
useLiftagStructuredData(() => [
  liftagOrganization,
  liftagWebSite,
  liftagWebPage({ path: href(PATH), name: plan.value.h1, description: plan.value.description, image: ogImage }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: t('guides.plans.crumb'), path: href('/workout-plans') },
    { name: plan.value.name, path: href(PATH) },
  ]),
  liftagArticle({
    headline: plan.value.h1, description: plan.value.description, path: href(PATH), image: ogImage,
    datePublished: plan.value.datePublished, dateModified: plan.value.dateModified,
    citation: plan.value.sources.map(source => source.url),
  }),
  {
    '@type': 'ExercisePlan',
    '@id': `${SITE_URL}${href(PATH)}#plan`,
    'name': plan.value.name,
    'description': plan.value.summary,
    'url': `${SITE_URL}${href(PATH)}`,
    'inLanguage': lang,
    'activityFrequency': t('guides.plans.days', { days: plan.value.daysPerWeek }),
    'activityDuration': t('guides.plans.minutes', { from: plan.value.minutes[0], to: plan.value.minutes[1] }),
    'exerciseType': plan.value.equipment,
    'isAccessibleForFree': true,
    'publisher': { '@id': `${SITE_URL}/#organization` },
    'associatedMedia': { '@type': 'MediaObject', 'contentUrl': `${SITE_URL}${pdf}`, 'encodingFormat': 'application/pdf', 'name': plan.value.name },
  },
  liftagFAQPage(plan.value.faqs),
])
</script>

<template>
  <GuideShell
    topic="plans" :title="plan.h1" :lead="plan.answer"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.plans.crumb'), path: '/workout-plans' }, { name: plan.name, path: PATH }]"
    :contents="contents" :faqs="plan.faqs" :sources="plan.sources" :related="plan.related" :updated="plan.dateModified"
  >
    <template #actions>
      <a class="guide-btn guide-btn--main" :href="pdf" download>{{ t('guides.downloadPdf') }}</a>
      <button class="guide-btn" type="button" @click="printPage">{{ t('guides.print') }}</button>
    </template>

    <dl class="plan-facts">
      <div v-for="fact in facts" :key="fact.label"><dt>{{ fact.label }}</dt><dd>{{ fact.value }}</dd></div>
    </dl>

    <section class="guide-section">
      <h2>{{ t('guides.plans.week') }}</h2>
      <GuideWeek :days="plan.schedule.map(label => ({ label, rest: label === restDay }))" />
    </section>

    <section id="workouts" class="guide-section plan-days">
      <h2>{{ t('guides.plans.workouts') }}</h2>
      <section v-for="day in plan.days" :id="day.id" :key="day.id" class="plan-day">
        <h3>{{ day.name }}</h3>
        <p class="plan-focus">{{ day.focus }}</p>
        <GuideExerciseTable :slots="day.slots" :label="day.name" />
        <p v-if="day.note" class="plan-note">{{ day.note }}</p>
      </section>
    </section>

    <section id="progress" class="guide-section">
      <h2>{{ t('guides.plans.progress') }}</h2>
      <ol class="plan-phases">
        <li v-for="phase in plan.phases" :key="phase.label">
          <span>{{ phase.label }}</span>
          <div><h3>{{ phase.title }}</h3><p>{{ phase.body }}</p></div>
        </li>
      </ol>
    </section>

    <section class="guide-section">
      <h2>{{ t('guides.plans.who') }}</h2>
      <p v-for="paragraph in plan.intro" :key="paragraph">{{ paragraph }}</p>
    </section>

    <section v-for="(section, index) in plan.sections" :id="`part-${index + 1}`" :key="section.heading" class="guide-section">
      <h2>{{ section.heading }}</h2>
      <div class="guide-copy" v-html="localizeContentLinks(section.html, href)" />
    </section>
  </GuideShell>
</template>

<style scoped>
.plan-facts { display: flex; flex-wrap: wrap; gap: 18px 44px; margin: 40px 0 0; padding: 22px 0; border-block: 1px solid var(--guide-line); }
.plan-facts dt { color: oklch(68% .008 115); font-size: 12px; }
.plan-facts dd { margin: 4px 0 0; font-size: 16px; font-weight: 600; line-height: 1.4; }
.plan-day { margin-top: 40px; scroll-margin-top: calc(var(--liftag-nav-h) + 20px); }
.plan-day:first-of-type { margin-top: 0; }
.plan-day h3 { margin: 0; font-family: var(--liftag-font-headline); font-size: 23px; font-weight: 500; letter-spacing: -.03em; }
.plan-focus { margin: 5px 0 20px; color: var(--guide-soft); font-size: 15px; line-height: 1.5; }
.plan-note { max-width: 72ch; margin: 14px 0 0; color: var(--guide-soft); font-size: 14px; line-height: 1.6; }
.plan-phases { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--guide-line); }
.plan-phases li { display: grid; grid-template-columns: 150px minmax(0, 1fr); gap: 6px 28px; padding: 22px 0; border-bottom: 1px solid var(--guide-line); }
.plan-phases span { color: var(--liftag-primary); font-size: 14px; font-weight: 600; line-height: 1.6; }
.plan-phases h3 { margin: 0; font-size: 17px; font-weight: 600; line-height: 1.4; }
.plan-phases p { max-width: 70ch; margin: 6px 0 0; color: var(--guide-soft); font-size: 15px; line-height: 1.65; }
@media (max-width: 760px) {
  .plan-phases li { grid-template-columns: minmax(0, 1fr); }
}
</style>
