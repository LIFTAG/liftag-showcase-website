<script setup lang="ts">
import { useReveal } from '~/composables/useReveal'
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

const heroVisible = shallowRef(true)
useReveal()
</script>

<template>
  <div>
    <div class="film-grain" aria-hidden="true" />
    <SplashCursor :visible="!heroVisible" />
    <HomeHero :key="locale" @visible="heroVisible = $event" />
    <LazyPartnerMarquee :hydrate-on-visible="{ rootMargin: '200px' }" />
    <!-- 200px is enough to hydrate before a section is on screen, and small
         enough that a 700px Lighthouse viewport does not pull HowItWorks /
         Dashboard JS into the TBT window. -->
    <LazyScanSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyHowItWorks :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyLiftersSection class="below-fold" :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyProgressSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyAppMergeSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyGymsSection class="below-fold" :hydrate-on-visible="{ rootMargin: '200px' }" />
    <!-- DashboardSection runs both dashboard acts: the gym MacBook punches in,
         hands the screen over to the coach dashboard, then un-zooms into the
         coach story that TrainersSection picks up. Keep these three adjacent. -->
    <LazyDashboardSection :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyTrainersSection class="below-fold" :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyRoadmap class="below-fold" :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyHomeFaq class="below-fold" :hydrate-on-visible="{ rootMargin: '200px' }" />
    <LazyFinalCta class="below-fold" :hydrate-on-visible="{ rootMargin: '200px' }" />
  </div>
</template>
