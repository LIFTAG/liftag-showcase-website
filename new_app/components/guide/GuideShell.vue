<script setup lang="ts">
import type { GuideFaq } from '~/content/machineGuide/types'
import type { GuideCard } from '~/utils/guideData'
import { en, sk } from '~/i18n/messages/guides'

/** Shared frame for the machine guide, workout plans and tools: title, answer first, contents, FAQ, sources and next steps. */
const props = withDefaults(defineProps<{
  crumbs: { name: string, path: string }[]
  title: string
  lead: string
  /** Which app note fits the page. */
  topic: 'machines' | 'plans' | 'tools'
  faqs?: GuideFaq[]
  contents?: { id: string, label: string }[]
  sources?: { label: string, url: string }[]
  related?: GuideCard[]
  /** ISO date of the last content change. */
  updated?: string
}>(), { faqs: () => [], contents: () => [], sources: () => [], related: () => [], updated: '' })

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const updatedLabel = computed(() => props.updated && new Intl.DateTimeFormat(locale.value, {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(`${props.updated}T00:00:00Z`)))
</script>

<template>
  <article class="guide-page">
    <div class="guide-shell">
      <header class="guide-head">
        <nav class="guide-crumbs" :aria-label="t('guides.breadcrumb')">
          <template v-for="(crumb, index) in crumbs" :key="crumb.path">
            <span v-if="index" aria-hidden="true">/</span><a :href="href(crumb.path)">{{ crumb.name }}</a>
          </template>
          <span v-if="updatedLabel" class="guide-updated"><span class="guide-dot" aria-hidden="true">· </span>{{ t('guides.updated', { date: updatedLabel }) }}</span>
        </nav>
        <h1>{{ title }}</h1>
        <p class="guide-lead">{{ lead }}</p>
        <div v-if="$slots.actions" class="guide-actions"><slot name="actions" /></div>
      </header>

      <nav v-if="contents.length" class="guide-contents" :aria-label="t('guides.onThisPage')">
        <a v-for="item in contents" :key="item.id" :href="`#${item.id}`">{{ item.label }}</a>
      </nav>

      <slot />

      <aside class="guide-app">
        <div>
          <h2>{{ t('guides.app.title') }}</h2>
          <p>{{ t(`guides.app.${topic}`) }} <a :href="href('/for-lifters')">{{ t('guides.app.link') }}</a></p>
        </div>
        <GetAppBtn />
      </aside>

      <section v-if="faqs.length" id="faq" class="guide-section guide-extra">
        <h2>{{ t('guides.questions') }}</h2>
        <FaqAccordion :items="faqs" id-prefix="guide-faq" />
      </section>

      <section v-if="sources.length" id="sources" class="guide-section guide-extra guide-sources">
        <h2>{{ t('guides.sources') }}</h2>
        <ul>
          <li v-for="source in sources" :key="source.url"><a :href="source.url" target="_blank" rel="noopener">{{ source.label }}</a></li>
        </ul>
      </section>

      <section v-if="related.length" class="guide-section guide-extra">
        <h2>{{ t('guides.related') }}</h2>
        <GuideCards :cards="related" />
      </section>

      <p class="guide-byline">{{ t('guides.writtenBy') }}</p>
    </div>
    <AppCtaBar :message="t(`guides.cta.${topic}`)" />
  </article>
</template>

<style scoped>
.guide-page {
  --guide-line: oklch(26% .006 115);
  --guide-soft: oklch(76% .009 115);
  --guide-panel: oklch(15.5% .006 115);
  min-height: var(--liftag-stable-vh);
  background: oklch(12% .005 115);
  color: oklch(96% .007 115);
}
.guide-shell { width: min(100% - 80px, 1120px); margin: 0 auto; padding: calc(108px + var(--liftag-safe-top)) 0 96px; }
.guide-crumbs { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 10px; margin-bottom: 18px; color: oklch(68% .008 115); font-size: 12px; }
.guide-crumbs a { color: inherit; text-decoration: none; padding: 6px 0; }
.guide-crumbs a:hover { color: var(--liftag-primary); }
.guide-head h1 {
  max-width: 20ch; margin: 0; font-family: var(--liftag-font-headline); font-size: clamp(32px, 5vw, 58px);
  font-weight: 500; line-height: 1.06; letter-spacing: -.045em; text-wrap: balance;
}
.guide-lead { max-width: 68ch; margin: 22px 0 0; color: oklch(84% .009 115); font-size: clamp(16px, 1.6vw, 18px); line-height: 1.65; }
.guide-actions { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 28px; }
.guide-contents { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 34px; padding-top: 22px; border-top: 1px solid var(--guide-line); }
.guide-contents a {
  padding: 10px 14px; border: 1px solid var(--guide-line); border-radius: 9px; color: var(--guide-soft);
  font-size: 13px; line-height: 1.3; text-decoration: none; transition: border-color .2s, color .2s;
}
.guide-contents a:hover { border-color: var(--liftag-primary); color: var(--liftag-primary); }

/* Slot content comes from the page, so the shared text styles reach it with :deep. */
.guide-page :deep(.guide-section) { margin-top: 64px; scroll-margin-top: calc(var(--liftag-nav-h) + 20px); }
.guide-page :deep(.guide-section > h2) {
  margin: 0 0 18px; font-family: var(--liftag-font-headline); font-size: clamp(24px, 3vw, 34px);
  font-weight: 500; line-height: 1.14; letter-spacing: -.035em; text-wrap: balance;
}
.guide-page :deep(.guide-section > p),
.guide-page :deep(.guide-copy p),
.guide-page :deep(.guide-copy li) { max-width: 72ch; color: var(--guide-soft); font-size: 16px; line-height: 1.7; }
.guide-page :deep(.guide-section > p),
.guide-page :deep(.guide-copy p) { margin: 0 0 14px; }
.guide-page :deep(.guide-copy ul),
.guide-page :deep(.guide-copy ol) { margin: 0 0 16px; padding-left: 22px; }
.guide-page :deep(.guide-copy li) { margin-bottom: 8px; }
.guide-page :deep(.guide-copy strong) { color: oklch(96% .007 115); font-weight: 600; }
.guide-page :deep(.guide-copy a),
.guide-page :deep(.guide-section > p a),
.guide-app p a { color: var(--liftag-primary); text-decoration: underline; text-decoration-color: rgba(204, 255, 0, .4); text-underline-offset: 3px; }
.guide-page :deep(.guide-table-wrap) { margin: 18px 0; overflow-x: auto; }
.guide-page :deep(.guide-table) { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.5; }
.guide-page :deep(.guide-table th),
.guide-page :deep(.guide-table td) { padding: 13px 14px 13px 0; border-bottom: 1px solid var(--guide-line); text-align: left; vertical-align: top; color: var(--guide-soft); font-weight: 400; }
.guide-page :deep(.guide-table thead th) { color: oklch(68% .008 115); font-size: 12px; font-weight: 500; white-space: nowrap; }
.guide-page :deep(.guide-table tbody th) { color: oklch(96% .007 115); font-weight: 600; }
.guide-page :deep(.guide-table a) { color: inherit; text-decoration: underline; text-decoration-color: rgba(204, 255, 0, .45); text-underline-offset: 3px; }
.guide-page :deep(.guide-btn) {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 46px; padding: 0 18px;
  border: 1px solid oklch(37% .015 115); border-radius: 10px; background: transparent; color: oklch(96% .007 115);
  font: 600 14px/1.2 var(--liftag-font-body); text-align: center; text-decoration: none; cursor: pointer; transition: border-color .2s, color .2s, background-color .2s;
}
.guide-page :deep(.guide-btn:hover) { border-color: var(--liftag-primary); color: var(--liftag-primary); }
.guide-page :deep(.guide-btn--main) { border-color: var(--liftag-primary); background: var(--liftag-primary); color: #0e0e0e; }
.guide-page :deep(.guide-btn--main:hover) { background: #ddff55; color: #0e0e0e; }
.guide-page :deep(:is(a, button, input, select, summary):focus-visible) { outline: 2px solid var(--liftag-primary); outline-offset: 3px; }

.guide-app {
  display: flex; align-items: center; justify-content: space-between; gap: 32px; margin-top: 72px; padding: 30px 32px;
  border: 1px solid rgba(204, 255, 0, .24); border-radius: 16px; background: rgba(204, 255, 0, .045);
}
.guide-app h2 { margin: 0 0 8px; font-family: var(--liftag-font-headline); font-size: 24px; font-weight: 500; letter-spacing: -.03em; }
.guide-app p { max-width: 60ch; margin: 0; color: var(--guide-soft); font-size: 15px; line-height: 1.65; }
.guide-app > :last-child { flex-shrink: 0; }
.guide-sources ul { margin: 0; padding-left: 20px; }
.guide-sources li { margin-bottom: 8px; color: var(--guide-soft); font-size: 14px; line-height: 1.55; }
.guide-sources a { color: inherit; text-underline-offset: 3px; }
.guide-byline { max-width: 72ch; margin: 56px 0 0; padding-top: 22px; border-top: 1px solid var(--guide-line); color: oklch(68% .008 115); font-size: 13px; line-height: 1.65; }

@media (max-width: 860px) {
  .guide-app { flex-direction: column; align-items: flex-start; gap: 22px; padding: 24px 22px; }
}
@media (max-width: 700px) {
  .guide-updated { flex-basis: 100%; }
  .guide-dot { display: none; }
  .guide-shell { width: calc(100% - 32px); padding-top: calc(92px + var(--liftag-safe-top)); }
  .guide-page :deep(.guide-section) { margin-top: 52px; }
  .guide-actions > :deep(*) { flex: 1 1 100%; }
  .guide-contents { flex-wrap: nowrap; margin-inline: -16px; padding-inline: 16px; overflow-x: auto; scrollbar-width: none; }
  .guide-contents a { flex-shrink: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .guide-contents a, .guide-page :deep(.guide-btn) { transition: none; }
}
@page { margin: 14mm; }
@media print {
  .guide-page, .guide-page :deep(*) { background: #fff !important; color: #000 !important; }
  .guide-shell { width: 100%; padding: 0; }
  .guide-crumbs, .guide-actions, .guide-contents, .guide-app, .guide-page :deep(.guide-extra), .guide-page :deep(.no-print) { display: none !important; }
}
</style>
