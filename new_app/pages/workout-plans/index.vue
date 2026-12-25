<script setup lang="ts">
import { en, sk } from '~/i18n/messages/guides'
import { SITE_URL } from '~/utils/seoSchema'

const PATH = '/workout-plans'

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const lang = locale.value
const { data } = await useAsyncData(`workout-plans-${lang}`, () => import('~/utils/guideData').then(m => ({
  plans: m.planIndexData(lang),
  related: ['/tools/workout-plan-generator', '/gym-machine-names', '/tools/starting-weight-calculator', '/journal/first-day-at-the-gym'].map(path => m.guideCard(path, lang)),
})))
const plans = computed(() => data.value!.plans)
const groups = computed(() => (['beginner', 'some-experience'] as const).map(level => ({
  level, label: t(level === 'beginner' ? 'guides.plans.beginner' : 'guides.plans.experienced'), plans: plans.value.filter(plan => plan.level === level),
})))
const choices = [
  { key: 'new', path: '/workout-plans/beginner-gym-workout-plan' },
  { key: 'machines', path: '/workout-plans/full-body-machine-workout' },
  { key: 'home', path: '/workout-plans/dumbbell-full-body-workout' },
  { key: 'four', path: '/workout-plans/upper-lower-split' },
  { key: 'own', path: '/tools/workout-plan-generator' },
]
const { planMeta } = usePlanMeta(t)

const ogImage = `${SITE_URL}/api/og/guide?path=${PATH}&lang=${lang}`
useLiftagSeo(() => ({ title: t('guides.plans.seoTitle'), description: t('guides.plans.description'), path: PATH, image: ogImage }))
useLiftagStructuredData(() => [
  liftagOrganization,
  liftagWebSite,
  liftagWebPage({ path: href(PATH), name: t('guides.plans.h1'), description: t('guides.plans.description'), type: 'CollectionPage', image: ogImage }),
  liftagBreadcrumbs([{ name: 'LIFTAG', path: href('/') }, { name: t('guides.plans.crumb'), path: href(PATH) }]),
  liftagItemList({ name: t('guides.plans.h1'), items: plans.value.map(plan => ({ name: plan.name, url: `${SITE_URL}${href(plan.path)}` })) }),
])
</script>

<template>
  <GuideShell
    topic="plans" :title="t('guides.plans.h1')" :lead="t('guides.plans.lead')" :related="data!.related"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.plans.crumb'), path: PATH }]"
  >
    <section class="guide-section">
      <h2>{{ t('guides.plans.chooseHeading') }}</h2>
      <ul class="plan-choices">
        <li v-for="choice in choices" :key="choice.key">
          <a :href="href(choice.path)"><strong>{{ t(`guides.plans.choose.${choice.key}`) }}</strong><span>{{ t(`guides.plans.choose.${choice.key}Body`) }}</span></a>
        </li>
      </ul>
    </section>

    <section v-for="group in groups" :key="group.level" class="guide-section">
      <h2>{{ group.label }}</h2>
      <ul class="plan-list">
        <li v-for="plan in group.plans" :key="plan.slug">
          <a :href="href(plan.path)">
            <img :src="plan.photo" width="320" height="180" loading="lazy" decoding="async" alt="">
            <div>
              <h3>{{ plan.name }}</h3>
              <p>{{ plan.summary }}</p>
              <p class="plan-meta">{{ planMeta(plan).map(item => item.value).join(' · ') }}</p>
            </div>
          </a>
        </li>
      </ul>
    </section>
  </GuideShell>
</template>

<style scoped>
.plan-choices, .plan-list { margin: 0; padding: 0; list-style: none; }
.plan-choices { border-top: 1px solid var(--guide-line); }
.plan-choices a { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr) 20px; gap: 6px 32px; align-items: baseline; padding: 18px 0; border-bottom: 1px solid var(--guide-line); color: inherit; text-decoration: none; }
.plan-choices a::after { content: '→'; color: var(--liftag-primary); }
.plan-choices strong { font-size: 17px; font-weight: 600; }
.plan-choices span { color: var(--guide-soft); font-size: 15px; line-height: 1.55; }
.plan-choices a:hover strong, .plan-list a:hover h3 { color: var(--liftag-primary); }
.plan-list { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 34px 40px; }
.plan-list a { display: grid; grid-template-columns: 168px minmax(0, 1fr); gap: 20px; align-items: start; color: inherit; text-decoration: none; }
.plan-list img { display: block; width: 100%; height: auto; border-radius: 12px; background: #000; filter: brightness(1.2); }
.plan-list h3 { margin: 0; font-family: var(--liftag-font-headline); font-size: 20px; font-weight: 500; line-height: 1.25; letter-spacing: -.025em; }
.plan-list p { margin: 8px 0 0; color: var(--guide-soft); font-size: 14px; line-height: 1.55; }
.plan-list .plan-meta { color: oklch(68% .008 115); font-size: 13px; }
@media (max-width: 960px) { .plan-list { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 700px) {
  .plan-choices a { grid-template-columns: minmax(0, 1fr) 20px; }
  .plan-choices span { grid-column: 1; grid-row: 2; }
  .plan-list a { grid-template-columns: 112px minmax(0, 1fr); gap: 16px; }
}
</style>
