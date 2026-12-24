<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'
import { provideTrainingDemo } from '~/components/home/trainingDemo'
import { en, sk } from '~/i18n/messages/marketingPages'
import { en as marketingEn, sk as marketingSk } from '~/i18n/messages/marketing'
const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en: { ...en, marketing: marketingEn.marketing }, sk: { ...sk, marketing: marketingSk.marketing } } })
const { href, locale } = useSiteLocale()
const localizedFaqs = computed(() => (tm('marketing.faqItems') as Array<{ question: string, answer: string }>).map(item => ({ question: rt(item.question), answer: rt(item.answer) })))

// Keep these two in sync with app.head in nuxt.config.ts, which carries the
// same pair as the pre-hydration fallback.
const description = computed(() => t('home.description'))

useLiftagSeo(() => ({
  title: t('home.seoTitle'),
  description: description.value,
  path: '/',
}))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagWebSite,
  liftagWebPage({
    path: href('/'),
    name: t('home.breadcrumb'),
    description: description.value,
    aboutId: APP_ID,
  }),
  liftagFAQPage(localizedFaqs.value),
])

const home = useTemplateRef<HTMLElement>('home')
provideTrainingDemo()
useReveal()
useEquipmentMotion(home)
</script>

<template>
  <div id="top" ref="home" class="training-home">
    <HomeHero :key="locale" />
    <HomeAudiences />
    <LazyScanSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyHowItWorks :hydrate-on-visible="{ rootMargin: '600px' }" />
    <LazyLiftersSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyProgressSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyAppMergeSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyGymsSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <!-- DashboardSection runs both dashboard acts: the gym MacBook punches in,
         hands the screen over to the coach dashboard, then un-zooms into the
         coach story that TrainersSection picks up. Keep these three adjacent. -->
    <LazyDashboardSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyTrainersSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyRoadmap :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyHomeFaq :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyFinalCta :hydrate-on-visible="{ rootMargin: '200px' }" />
  </div>
</template>

<style>
@media (prefers-reduced-motion: no-preference) {
  .training-home [data-travel] {
    translate: var(--sway, 0) var(--lift, 0);
    rotate: var(--turn, 0deg);
    transition: translate .62s var(--ease-out-quint), rotate .72s var(--ease-out-quint);
  }
  .training-home .equipment-entry[data-revealed] {
    animation: unpack .85s var(--ease-out-expo) both;
  }
}
@keyframes unpack {
  from { opacity: 0; scale: .88; translate: 0 42px; }
}
</style>
