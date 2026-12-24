<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketingPages'
const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const pageCopy = computed(() => {
  const copy = tm('gyms') as typeof en.gyms
  return {
    ...copy,
    metrics: copy.metrics.map((item) => ({ value: rt(item.value), label: rt(item.label) })),
    sections: copy.sections.map((item) => ({ title: rt(item.title), body: rt(item.body) })),
    faqs: copy.faqs.map((item) => ({ question: rt(item.question), answer: rt(item.answer) })),
  }
})
const { locale, href } = useSiteLocale()

useLiftagSeo(() => ({
  title: `${rt(pageCopy.value.title).replace(/<[^>]+>/g, '')} | LIFTAG`,
  description: rt(pageCopy.value.description),
  path: '/for-gyms',
}))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagMobileApplication,
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: t('gymsBreadcrumb'), path: href('/for-gyms') },
  ]),
  liftagFAQPage(pageCopy.value.faqs),
])
</script>

<template>
  <SeoLandingPage
    :eyebrow="rt(pageCopy.eyebrow)"
    :title="rt(pageCopy.title)"
    :lead="rt(pageCopy.description)"
    :metrics="pageCopy.metrics"
    :sections="pageCopy.sections"
    :faqs="pageCopy.faqs"
    :cta-label="rt(pageCopy.cta)"
    :cta-href="href('/#gyms')"
  >
    <div class="container gym-compare">
      <p class="protocol gym-compare-eyebrow">{{ rt(pageCopy.compare.eyebrow) }}</p>
      <h2 class="gym-compare-title">{{ rt(pageCopy.compare.title) }}</h2>
      <p class="gym-compare-lead">{{ rt(pageCopy.compare.lead) }}</p>
      <GymQrComparisonTable kind="matrix" variant="gym" :label="rt(pageCopy.compare.label)" />
      <a :href="href('/best-gym-qr-nfc-app')" class="gym-compare-more">{{ rt(pageCopy.compare.link) }}</a>
    </div>
  </SeoLandingPage>
</template>

<style scoped>
.gym-compare {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  column-gap: clamp(40px, 6vw, 104px);
}

.gym-compare > * {
  grid-column: 1 / -1;
}

.gym-compare-title {
  grid-column: 1;
}

.gym-compare-lead {
  grid-column: 2;
  align-self: end;
}

.gym-compare-more {
  justify-self: start;
}

@media (max-width: 900px) {
  .gym-compare {
    display: block;
  }
}
</style>
