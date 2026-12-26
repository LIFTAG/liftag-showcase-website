<script setup lang="ts">
import type { DevGuide } from '~/content/dev/guide'
import { DEV_PROJECTS } from '~/utils/devBrief'
import { DEV_PAGES } from '~/utils/devPages'

defineProps<{ copy: DevGuide }>()
const { service, api } = useDevLinks()
const { locale, href } = useSiteLocale()
const published = DEV_PAGES.guide.published
const date = computed(() => new Intl.DateTimeFormat(locale.value, {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
}).format(new Date(published)))
const text = useDevText()
const sections = [
  ['compare', 'guideCompare'],
  ['time', 'guideTime'],
  ['examples', 'guideBriefs'],
  ['faq', 'questions'],
] as const
function printGuide() {
  window.print()
}
</script>

<template>
  <article class="dv-guide">
    <header class="dv-guide-top">
      <div>
        <p class="dv-eyebrow">{{ text('guideTag') }}</p>
        <h1 class="dv-heading">{{ copy.heading }}</h1>
        <p class="dv-byline"><a :href="href('/about')">LIFTAG</a> · <time :datetime="published">{{ date }}</time></p>
        <p class="dv-body">{{ copy.intro }}</p>
        <a class="dv-button" href="#compare">{{ text('guideChoices') }} <DevArrow /></a>
      </div>
      <img src="/images/dev/overhead.webp" width="1344" height="896" fetchpriority="high" alt="" />
    </header>

    <div class="dv-container dv-article">
      <aside>
        <nav :aria-label="text('guideContents')">
          <p class="dv-eyebrow">{{ text('guideContents') }}</p>
          <a v-for="[anchor, key] in sections" :key="key" :href="'#' + anchor">{{ text(key) }}</a>
          <a :href="api">{{ text('tryApi') }}</a>
          <button type="button" class="dv-link" @click="printGuide">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z" />
            </svg>
            {{ text('guidePrint') }}
          </button>
        </nav>
      </aside>

      <div id="compare" class="dv-reading">
        <section v-for="(section, i) of copy.sections" :key="section.title" class="dv-chapter">
          <span class="dv-number" aria-hidden="true">0{{ i + 1 }}</span>
          <h2>{{ section.title }}</h2>
          <p>{{ section.body }}</p>
          <ul>
            <li v-for="point of section.points" :key="point">{{ point }}</li>
          </ul>
        </section>

        <DevTimeCalculator />

        <section id="examples" class="dv-examples" aria-labelledby="examples-title">
          <h2 id="examples-title" class="dv-heading">{{ text('guideExamples') }}</h2>
          <div v-for="(item, i) of copy.examples" :key="item.title" class="dv-template">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
            <a class="dv-link" :href="service('#brief', DEV_PROJECTS[i])" :aria-label="text('guideAction') + ' · ' + item.title">
              {{ text('guideAction') }} <DevArrow />
            </a>
          </div>
        </section>
      </div>
    </div>

    <DevFaq :items="copy.faq" />

    <div class="dv-container dv-outro">
      <h2 class="dv-heading">{{ text('guideCta') }}</h2>
      <a class="dv-button" :href="service('#brief')">{{ text('start') }} <DevArrow /></a>
      <a class="dv-link" :href="service()">{{ text('guideBack') }} <DevArrow /></a>
      <span class="dv-print-url">liftag.fit{{ service('#brief').split('?')[0] }}</span>
    </div>
  </article>
</template>

<style scoped>
.dv-guide-top {
  display: grid;
  grid-template-columns: 54% 46%;
  max-width: 1900px;
  margin-inline: auto;
  border-bottom: 1px solid var(--dv-line);
}
.dv-guide-top > div { align-self: center; padding: clamp(52px, 7vw, 132px) var(--dv-gap); }
.dv-guide-top img { width: 100%; height: 100%; min-height: 0; object-fit: cover; }
.dv-guide-top h1 { font-size: clamp(3rem, 6.1vw, 7.5rem); }
.dv-byline { margin-top: 21px; font-size: .83rem; color: var(--dv-muted); }
.dv-guide-top .dv-body { margin-block: 20px 36px; }
.dv-guide-top .dv-arrow { transform: rotate(90deg); }
.dv-article {
  display: grid;
  grid-template-columns: 25% 1fr;
  max-width: 1230px;
  column-gap: 10%;
  padding-block: var(--dv-space);
}
.dv-article nav { position: sticky; top: calc(var(--dv-bar) + 52px); display: grid; }
.dv-article nav p { margin-bottom: 28px; }
.dv-article nav a { min-height: 44px; padding: 14px 0; text-decoration: none; color: var(--dv-muted); border-top: 1px solid var(--dv-line); font-size: .95rem; }
.dv-article nav a:hover { color: var(--dv-fg); }
.dv-article button { background: none; padding: 0; border: 0; margin-top: 22px; justify-self: start; }
.dv-reading { min-width: 0; max-width: 74ch; scroll-margin-top: 42px; }
.dv-chapter { padding-bottom: 60px; }
.dv-number { display: block; font: 580 .85rem var(--liftag-font-mono); color: var(--dv-accent); margin-bottom: 20px; }
.dv-chapter h2, .dv-template h3 { font-weight: 580; font-size: clamp(1.8rem, 3vw, 3.4rem); line-height: 1.1; letter-spacing: -.05em; }
.dv-chapter p, .dv-template p { margin-top: 22px; font-size: clamp(1.06rem, 1.4vw, 1.28rem); line-height: 1.62; }
.dv-chapter ul { list-style-type: square; padding-left: 1.25em; font-size: clamp(1rem, 1.2vw, 1.14rem); line-height: 1.62; color: var(--dv-muted); margin-top: 22px; }
.dv-chapter li { padding-left: .55em; margin-top: 13px; }
.dv-chapter li::marker { color: var(--dv-accent); }
.dv-examples { margin-top: var(--dv-space); scroll-margin-top: 40px; }
.dv-examples .dv-heading { font-size: clamp(2.8rem, 4.5vw, 5rem); margin-bottom: 32px; }
.dv-template { padding-top: 36px; margin-top: 32px; border-top: 1px solid var(--dv-line); }
.dv-template h3 { font-size: clamp(1.5rem, 2.2vw, 2.15rem); }
.dv-template p { color: var(--dv-muted); margin-block: 16px; }
.dv-outro { padding-block: var(--dv-space); display: flex; flex-wrap: wrap; gap: 18px 30px; }
.dv-outro h2 { width: 100%; margin: 0 0 18px; }
.dv-print-url { display: none; }
@media (max-width: 850px) {
  .dv-guide-top { grid-template-columns: 1fr; }
  .dv-guide-top img { height: min(64vw, 380px); object-position: 50% 56%; }
  .dv-guide-top h1 { font-size: clamp(3.1rem, 11vw, 5rem); }
  .dv-article { grid-template-columns: 1fr; gap: 58px; }
  .dv-article nav { position: static; }
  .dv-chapter { padding-bottom: 40px; }
  .dv-outro { flex-direction: column; align-items: start; }
}
@media print {
  :global(html:has(.dv-guide)), :global(body:has(.dv-guide)), :global(.dv:has(.dv-guide)) { background: white; }
  .dv-guide, .dv-guide :deep(*) { color: black !important; background: none !important; }
  .dv-guide-top, .dv-article, .dv-outro { display: block; width: auto; padding: 0; border: 0; }
  .dv-guide-top > div, .dv-guide :deep(.dv-section) { padding: 0; }
  .dv-guide-top img, .dv-guide aside, .dv-guide .dv-button, .dv-guide .dv-link, .dv-guide :deep(.dv-questions), .dv-number { display: none; }
  .dv-guide .dv-heading { font-size: 23pt; margin-top: 8pt; }
  .dv-guide :is(h2, h3) { font-size: 14pt; break-after: avoid; }
  .dv-guide :is(p, li, ul, .dv-body) { margin-block: 6pt; font-size: 10.5pt; line-height: 1.35; }
  .dv-reading { max-width: none; }
  .dv-chapter, .dv-template { break-inside: avoid; padding: 0; margin-block: 18pt; border: 0; }
  .dv-examples { margin-top: 18pt; }
  .dv-calc { break-before: page; break-inside: avoid; }
  .dv-print-url { display: inline; }
}
</style>
