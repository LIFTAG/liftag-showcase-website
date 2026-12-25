<script setup lang="ts">
import { en, sk } from '~/i18n/messages/guides'
import { localizeContentLinks } from '~/utils/localizeContentLinks'
import { SITE_URL } from '~/utils/seoSchema'

const PATH = '/gym-machine-names'
const UPDATED = '2026-12-24'

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const lang = locale.value
const { data } = await useAsyncData(`machine-guide-${lang}`, () => import('~/utils/guideData').then(m => m.machineMainData(lang)))
const guide = computed(() => data.value!)
const pdf = `/downloads/gym-machine-names-${lang}.pdf`

const contents = computed(() => [
  ...guide.value.parts.map(part => ({ id: part.part, label: part.label })),
  { id: 'multi', label: t('guides.machines.multi') },
  { id: 'table', label: t('guides.machines.tableHeading') },
])
const allMachines = computed(() => [
  ...guide.value.parts.flatMap(part => part.machines),
  ...guide.value.multi,
])

const query = ref('')
const plain = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const haystacks = computed(() => allMachines.value.map(machine => ({
  machine, text: plain([machine.name, ...machine.alsoCalled, machine.muscles].join(' ')),
})))
const matches = computed(() => {
  const words = plain(query.value).split(/\s+/).filter(Boolean)
  return words.length ? haystacks.value.filter(({ text }) => words.every(word => text.includes(word))).map(({ machine }) => machine) : null
})

const ogImage = `${SITE_URL}/api/og/guide?path=${PATH}&lang=${lang}`
useLiftagSeo(() => ({ title: guide.value.seoTitle, description: guide.value.description, path: PATH, type: 'article', publishedTime: UPDATED, image: ogImage }))
useLiftagStructuredData(() => [
  liftagOrganization,
  liftagWebSite,
  liftagWebPage({ path: href(PATH), name: guide.value.h1, description: guide.value.description, type: 'CollectionPage', image: ogImage }),
  liftagBreadcrumbs([{ name: 'LIFTAG', path: href('/') }, { name: t('guides.machines.crumb'), path: href(PATH) }]),
  liftagArticle({ headline: guide.value.h1, description: guide.value.description, path: href(PATH), datePublished: UPDATED, image: ogImage }),
  liftagItemList({
    name: guide.value.h1,
    items: allMachines.value.map(machine => ({ name: machine.name, url: `${SITE_URL}${href(machine.entryPath)}` })),
  }),
  liftagFAQPage(guide.value.faqs),
])
</script>

<template>
  <GuideShell
    topic="machines" :title="guide.h1" :lead="guide.answer" :crumbs="[{ name: 'LIFTAG', path: '/' }, { name: t('guides.machines.crumb'), path: PATH }]"
    :contents="contents" :faqs="guide.faqs" :related="guide.related" :updated="UPDATED"
  >
    <template #actions>
      <a class="guide-btn guide-btn--main" :href="pdf" download>{{ t('guides.downloadPdf') }}</a>
      <a class="guide-btn" href="#table">{{ t('guides.machines.tableHeading') }}</a>
    </template>

    <section class="guide-section machine-search no-print">
      <label for="machine-search">{{ t('guides.machines.searchLabel') }}</label>
      <input id="machine-search" v-model="query" type="search" autocomplete="off" :placeholder="t('guides.machines.searchPlaceholder')">
      <p class="machine-search-status" role="status">{{ matches ? (matches.length ? t('guides.machines.searchCount', { count: matches.length }) : t('guides.machines.searchNone')) : t('guides.machines.count', { count: guide.count }) }}</p>
      <GuideMachineGrid v-if="matches?.length" :machines="matches" />
    </section>

    <section class="guide-section machine-intro"><p>{{ guide.intro }}</p><p>{{ t('guides.machines.firstMonthNote') }}</p></section>

    <section v-for="part in guide.parts" :id="part.part" :key="part.part" class="guide-section">
      <h2>{{ part.label }}</h2>
      <GuideMachineGrid :machines="part.machines" />
      <p class="part-link"><a :href="href(part.path)">{{ part.label }}: {{ t('guides.machines.guideLink') }}</a></p>
    </section>

    <section id="multi" class="guide-section">
      <h2>{{ t('guides.machines.multi') }}</h2>
      <p>{{ t('guides.machines.multiLead') }}</p>
      <GuideMachineEntry v-for="machine in guide.multi" :key="machine.slug" :machine="machine" />
    </section>

    <section id="table" class="guide-section">
      <h2>{{ t('guides.machines.tableHeading') }}</h2>
      <p>{{ t('guides.machines.tableLead') }}</p>
      <div class="guide-table-wrap">
        <table class="guide-table">
          <thead><tr><th scope="col">{{ t('guides.machines.machine') }}</th><th scope="col">{{ t('guides.machines.also') }}</th><th scope="col">{{ t('guides.machines.trains') }}</th></tr></thead>
          <tbody>
            <tr v-for="machine in allMachines" :key="machine.slug">
              <th scope="row"><a :href="href(machine.entryPath)">{{ machine.name }}</a></th>
              <td>{{ machine.alsoCalled.join(', ') || '–' }}</td>
              <td>{{ machine.muscles }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-for="section in guide.sections" :key="section.heading" class="guide-section">
      <h2>{{ section.heading }}</h2>
      <div class="guide-copy" v-html="localizeContentLinks(section.html, href)" />
    </section>
  </GuideShell>
</template>

<style scoped>
.machine-search { margin-top: 40px !important; }
.machine-search label { display: block; margin-bottom: 10px; font-size: 15px; font-weight: 600; }
.machine-search input {
  width: min(100%, 520px); min-height: 52px; padding: 0 18px; border: 1px solid oklch(37% .015 115); border-radius: 12px;
  background: var(--guide-panel); color: inherit; font: 400 16px/1.3 var(--liftag-font-body);
}
.machine-search input::placeholder { color: oklch(66% .008 115); }
.machine-search-status { margin: 10px 0 24px; font-size: 14px !important; }
.machine-intro { margin-top: 28px !important; }
.part-link { margin: 26px 0 0 !important; }
</style>
