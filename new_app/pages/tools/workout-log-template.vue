<script setup lang="ts">
import { en as guideEn, sk as guideSk } from '~/i18n/messages/guides'
import { en as toolEn, sk as toolSk } from '~/i18n/messages/logTemplate'

const TOOL = 'workout-log-template'
const { t } = useI18n({ useScope: 'local', messages: { en: { ...guideEn, ...toolEn }, sk: { ...guideSk, ...toolSk } } })
const { locale } = useSiteLocale()
const lang = locale.value
const { data } = await useAsyncData(`tool-${TOOL}-${lang}`, () => import('~/utils/toolData').then(m => m.toolPageData(TOOL, lang)))
const page = computed(() => data.value!)
const file = `/downloads/workout-log-${lang}`

useToolSeo(TOOL, page, () => t('logTemplate.crumb'), () => t('guides.toolsHub.crumb'))
</script>

<template>
  <GuideShell
    topic="tools" :title="page.h1" :lead="page.lead" :faqs="page.faqs" :sources="page.sources" :related="page.related"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.toolsHub.crumb'), path: '/tools' }, { name: t('logTemplate.crumb'), path: `/tools/${TOOL}` }]"
  >
    <section class="template">
      <a class="template-preview" :href="`${file}.pdf`" :aria-label="t('logTemplate.preview')">
        <img :src="`${file}.webp`" width="900" height="636" fetchpriority="high" decoding="async" :alt="t('logTemplate.previewAlt')">
      </a>
      <div class="template-files">
        <div><a class="guide-btn guide-btn--main" :href="`${file}.pdf`" download>{{ t('logTemplate.pdf') }}</a><p>{{ t('logTemplate.pdfFacts') }}</p></div>
        <div><a class="guide-btn" :href="`${file}.xlsx`" download>{{ t('logTemplate.xlsx') }}</a><p>{{ t('logTemplate.xlsxFacts') }}</p></div>
      </div>
    </section>
    <GuideSections :sections="page.sections" />
  </GuideShell>
</template>

<style scoped>
.template { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); gap: 44px; align-items: center; margin-top: 44px; }
.template-preview img { display: block; width: 100%; height: auto; border-radius: 6px; background: #fff; }
.template-files { display: grid; gap: 28px; }
.template-files .guide-btn { width: 100%; }
.template-files p { margin: 10px 0 0; color: var(--guide-soft); font-size: 14px; line-height: 1.6; }
@media (max-width: 860px) {
  .template { grid-template-columns: minmax(0, 1fr); gap: 26px; margin-top: 32px; }
  .template-files { order: -1; }
}
</style>
