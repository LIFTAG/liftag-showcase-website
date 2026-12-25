<script setup lang="ts">
import { TOOLS } from '~/content/tools'
import { en, sk } from '~/i18n/messages/guides'
import { SITE_URL } from '~/utils/seoSchema'

const PATH = '/tools'
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const cards = computed(() => TOOLS.map(tool => ({ path: tool.path, title: tool.name[locale.value], body: tool.body[locale.value] })))
const ogImage = computed(() => `${SITE_URL}/api/og/guide?path=${PATH}&lang=${locale.value}`)

useLiftagSeo(() => ({ title: t('guides.toolsHub.seoTitle'), description: t('guides.toolsHub.description'), path: PATH, image: ogImage.value }))
useLiftagStructuredData(() => [
  liftagOrganization,
  liftagWebSite,
  liftagWebPage({ path: href(PATH), name: t('guides.toolsHub.h1'), description: t('guides.toolsHub.description'), type: 'CollectionPage', image: ogImage.value }),
  liftagBreadcrumbs([{ name: 'LIFTAG', path: href('/') }, { name: t('guides.toolsHub.crumb'), path: href(PATH) }]),
  liftagItemList({ name: t('guides.toolsHub.h1'), items: cards.value.map(card => ({ name: card.title, url: `${SITE_URL}${href(card.path)}` })) }),
])
</script>

<template>
  <GuideShell
    topic="tools" :title="t('guides.toolsHub.h1')" :lead="t('guides.toolsHub.lead')"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.toolsHub.crumb'), path: PATH }]"
  >
    <div class="tools-list"><GuideCards :cards="cards" /></div>
  </GuideShell>
</template>

<style scoped>
.tools-list { margin-top: 44px; }
</style>
