<script setup lang="ts">
import { en, sk } from '~/i18n/messages/guides'
import { SITE_URL } from '~/utils/seoSchema'

const UPDATED = '2026-12-24'

const route = useRoute()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const lang = locale.value
const part = String(route.params.part)
const { data } = await useAsyncData(`machine-guide-${part}-${lang}`, () => import('~/utils/guideData').then(m => m.machinePartData(part, lang)))
if (!data.value) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const guide = computed(() => data.value!)
const PATH = `/gym-machine-names/${part}`

const contents = computed(() => [
  ...guide.value.machines.map(machine => ({ id: machine.slug, label: machine.name })),
  { id: 'starter', label: guide.value.starter.title },
])

const ogImage = `${SITE_URL}/api/og/guide?path=${PATH}&lang=${lang}`
useLiftagSeo(() => ({ title: guide.value.seoTitle, description: guide.value.description, path: PATH, type: 'article', publishedTime: UPDATED, image: ogImage }))
useLiftagStructuredData(() => [
  liftagOrganization,
  liftagWebSite,
  liftagWebPage({ path: href(PATH), name: guide.value.h1, description: guide.value.description, image: ogImage }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: t('guides.machines.crumb'), path: href('/gym-machine-names') },
    { name: guide.value.label, path: href(PATH) },
  ]),
  liftagArticle({ headline: guide.value.h1, description: guide.value.description, path: href(PATH), datePublished: UPDATED, image: ogImage }),
  liftagItemList({ name: guide.value.h1, items: guide.value.machines.map(machine => ({ name: machine.name, url: `${SITE_URL}${href(machine.entryPath)}` })) }),
  ...guide.value.machines.map(machine => liftagImageObject({
    url: `${SITE_URL}${machine.photo}`, name: machine.name, caption: machine.alt, description: machine.spot, width: 960, height: 540,
  })),
  liftagFAQPage(guide.value.faqs),
])
</script>

<template>
  <GuideShell
    topic="machines" :title="guide.h1" :lead="guide.answer"
    :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.machines.crumb'), path: '/gym-machine-names' }, { name: guide.label, path: PATH }]"
    :contents="contents" :faqs="guide.faqs" :related="guide.related" :updated="UPDATED"
  >
    <section class="guide-section machine-list">
      <h2>{{ t('guides.machines.list') }}</h2>
      <p>{{ guide.intro }}</p>
      <GuideMachineEntry v-for="(machine, index) in guide.machines" :key="machine.slug" :machine="machine" :eager="index === 0" />
    </section>

    <section id="starter" class="guide-section">
      <h2>{{ guide.starter.title }}</h2>
      <p>{{ guide.starter.lead }}</p>
      <GuideExerciseTable :slots="guide.starter.items" />
    </section>

    <section v-if="guide.also.length" class="guide-section">
      <h2>{{ t('guides.machines.alsoHeading') }}</h2>
      <GuideMachineGrid :machines="guide.also" />
    </section>

    <section class="guide-section">
      <h2>{{ t('guides.machines.siblings') }}</h2>
      <ul class="part-links">
        <li v-for="sibling in guide.siblings" :key="sibling.part"><a class="guide-btn" :href="href(sibling.path)">{{ sibling.label }}</a></li>
      </ul>
    </section>
  </GuideShell>
</template>

<style scoped>
.machine-list > p { margin-bottom: 28px; }
.part-links { display: flex; flex-wrap: wrap; gap: 10px; margin: 0; padding: 0; list-style: none; }
</style>
