<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketingPages'
const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const pageCopy = computed(() => {
  const copy = tm('lifters') as typeof en.lifters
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
  path: '/for-lifters',
}))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagMobileApplication,
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: t('liftersBreadcrumb'), path: href('/for-lifters') },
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
    :cta-href="href('/#lifters')"
  >
    <div class="container lifters-library">
      <i18n-t keypath="liftersLibrary.lead" tag="p">
        <template #pullUp
          ><a :href="href('/exercises/pull-up')">{{ t('liftersLibrary.pullUp') }}</a></template
        >
        <template #overheadPress
          ><a :href="href('/exercises/standing-barbell-overhead-press')">{{
            t('liftersLibrary.overheadPress')
          }}</a></template
        >
        <template #hipThrust
          ><a :href="href('/exercises/barbell-hip-thrust')">{{ t('liftersLibrary.hipThrust') }}</a></template
        >
      </i18n-t>
    </div>
  </SeoLandingPage>
</template>

<style scoped>
.lifters-library p {
  max-width: 24em;
  margin: 0;
  font-size: clamp(26px, 3.3vw, 50px);
  font-weight: 550;
  letter-spacing: -0.02em;
  line-height: 1.22;
  text-wrap: pretty;
}

.lifters-library a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 0.09em;
  text-underline-offset: 0.18em;
}

.lifters-library a:focus-visible {
  outline: 2px solid var(--liftag-chalk);
  outline-offset: 4px;
}

@media (hover: hover) {
  .lifters-library a:hover {
    color: var(--liftag-primary);
  }
}
</style>
