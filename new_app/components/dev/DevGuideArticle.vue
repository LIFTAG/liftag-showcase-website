<script setup lang="ts">
import type { DevGuide } from '~/content/dev/guide'
import { DEV_PROJECTS } from '~/utils/devBrief'
import { exampleMonth, supplierWorksheet } from '~/utils/devGuideWorksheet'
import { DEV_PAGES } from '~/utils/devPages'

const props = defineProps<{ copy: DevGuide }>()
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
const month = shallowRef({ ...exampleMonth })
const checks = shallowRef<string[]>([])
const ready = shallowRef(false)
const article = useTemplateRef<HTMLElement>('article')
const current = shallowRef<string>()

function download() {
  const worksheet = supplierWorksheet(props.copy, locale.value, checks.value, month.value)
  const blob = new Blob(['\uFEFF', worksheet], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.download = 'liftag-dev-' + locale.value + '.txt'
  link.href = URL.createObjectURL(blob)
  link.click()
  // Keep the URL valid while Safari hands the request to its download manager.
  window.setTimeout(() => URL.revokeObjectURL(link.href), 30_000)
}

function printGuide() {
  window.print()
}

onMounted(() => {
  ready.value = true
  const root = article.value
  if (!root) return

  // Keep the selected chapter visible in the desktop contents list, including
  // on direct visits with a fragment and after resizing or changing language.
  const chapters = sections.map(([id]) => root.querySelector<HTMLElement>('#' + id)).reverse()
  let frame = 0
  function updateChapter() {
    frame = 0
    const line = window.innerHeight * .35
    current.value = chapters.find(el => el && el.getBoundingClientRect().top <= line)?.id
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(updateChapter)
  }
  const resize = new ResizeObserver(queue)
  resize.observe(root)
  window.addEventListener('scroll', queue, { passive: true })
  window.addEventListener('resize', queue)
  let closed: HTMLDetailsElement[] = []
  const expand = () => {
    closed = [...root.querySelectorAll<HTMLDetailsElement>('#compare details:not([open])')]
    closed.forEach(chapter => { chapter.open = true })
  }
  function restore() {
    closed.forEach(chapter => { chapter.open = false })
    closed = []
  }
  window.addEventListener('beforeprint', expand)
  window.addEventListener('afterprint', restore)
  onBeforeUnmount(() => {
    resize.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', queue)
    window.removeEventListener('resize', queue)
    window.removeEventListener('beforeprint', expand)
    window.removeEventListener('afterprint', restore)
  })
})
</script>

<template>
  <article ref="article" class="dv-guide">
    <div class="dv-paper dv-paper-title">
      <DevWordmark />
      <span>{{ copy.document }}</span>
    </div>
    <header class="dv-guide-top">
      <img src="/images/dev/club-floor-detail.webp" width="1274" height="1000" fetchpriority="high" alt="" />
      <div class="dv-container">
        <p class="dv-eyebrow">{{ text('guideTag') }}</p>
        <h1 class="dv-heading">{{ copy.heading }}</h1>
        <p class="dv-body">{{ copy.intro }}</p>
        <div class="dv-actions">
          <a class="dv-button" href="#compare">{{ text('guideChoices') }} <DevArrow /></a>
          <a class="dv-link" href="#time">{{ text('guideTime') }} <DevArrow /></a>
        </div>
      </div>
    </header>

    <div class="dv-container dv-article">
      <aside>
        <nav :aria-label="text('guideContents')">
          <p class="dv-eyebrow">{{ text('guideContents') }}</p>
          <a v-for="([anchor, key], i) in sections" :key="anchor" :href="'#' + anchor"
            :aria-current="current === anchor ? 'location' : undefined">
            <span aria-hidden="true">0{{ i + 1 }}</span>{{ text(key) }}
          </a>
          <a :href="api" class="dv-reference">{{ text('tryApi') }} <DevArrow /></a>
          <button :disabled="!ready" type="button" class="dv-link" @click="printGuide">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6z" />
            </svg>
            {{ text('guidePrint') }}
          </button>
        </nav>
      </aside>

      <div class="dv-reading">
        <div class="dv-paper dv-supplier">{{ copy.notes }}</div>
        <DevGuideComparison v-model="checks" :copy="copy" />
        <div class="dv-paper dv-next-check">{{ copy.followUp }}<span /><span /></div>
        <DevTimeCalculator v-model="month" :copy="copy.trial" />
        <div class="dv-download">
          <button :disabled="!ready" class="dv-link" type="button" @click="download">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <path d="M12 3v12m-5-5 5 5 5-5M4 14v6h16v-6" />
            </svg>
            {{ copy.save }}
          </button>
          <p>{{ copy.savedFile }}</p>
        </div>

        <section id="examples" class="dv-examples" aria-labelledby="examples-title">
          <p class="dv-eyebrow">{{ text('guideBriefs') }}</p>
          <h2 id="examples-title" class="dv-heading">{{ text('guideExamples') }}</h2>
          <div v-for="(item, i) of copy.examples" :key="item.title" class="dv-template">
            <h3>{{ item.title }}</h3>
            <p>{{ item.body }}</p>
            <a class="dv-link" :href="service('#brief', DEV_PROJECTS[i])" :aria-label="text('guideAction') + ' · ' + item.title">
              {{ text('guideAction') }} <DevArrow />
            </a>
          </div>
        </section>

        <p class="dv-byline"><a :href="href('/about')">LIFTAG</a> · <time :datetime="published">{{ date }}</time></p>
      </div>
    </div>

    <DevFaq :items="copy.faq" />

    <div class="dv-container dv-outro">
      <h2 class="dv-heading">{{ text('guideCta') }}</h2>
      <a class="dv-button" :href="service('#brief')">{{ text('start') }} <DevArrow /></a>
      <a class="dv-link" :href="service()">{{ text('guideBack') }} <DevArrow /></a>
      <span class="dv-print-url">liftag.fit{{ href('/dev#brief') }}</span>
    </div>
  </article>
</template>

<style scoped>
.dv-guide-top {
  position: relative;
  isolation: isolate;
  overflow: clip;
  border-bottom: 1px solid var(--dv-line);
}
.dv-guide-top img {
  position: absolute;
  z-index: -1;
  inset: 0 0 0 auto;
  width: 65%;
  height: 100%;
  object-fit: cover;
  mask-image: linear-gradient(90deg, transparent, rgb(0 0 0 / .15) 20%, black 57%);
}
.dv-guide-top .dv-container { padding-block: clamp(68px, 8.5vw, 156px); }
.dv-guide-top h1 { max-width: min(57%, 13ch); font-size: clamp(3rem, 5.85vw, 7rem); }
.dv-guide-top .dv-body {
  margin-block: 26px 34px;
  max-width: min(48ch, 51%);
  color: var(--dv-fg);
  text-wrap: pretty;
}
.dv-actions, .dv-outro { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 30px; }
.dv-actions .dv-arrow { transform: rotate(90deg); }
.dv-actions .dv-link { color: var(--dv-fg); }
.dv-article {
  display: grid;
  grid-template-columns: 23% minmax(0, 1fr);
  max-width: 1300px;
  column-gap: 9%;
  padding-block: var(--dv-space);
}
.dv-article nav { position: sticky; top: calc(var(--dv-bar) + 52px); display: grid; }
.dv-article nav p { margin-bottom: 26px; }
.dv-article nav a {
  display: flex;
  align-items: baseline;
  gap: 16px;
  min-height: 48px;
  padding: 15px 0;
  text-decoration: none;
  color: var(--dv-muted);
  border-top: 1px solid var(--dv-line);
  font-size: .96rem;
}
.dv-article nav a span { font: 520 .75rem/1.5 var(--liftag-font-mono); }
.dv-article nav a[aria-current] { color: var(--dv-fg); }
.dv-article nav a[aria-current] span { color: var(--dv-accent); }
.dv-article nav .dv-reference { align-items: center; }
.dv-reference .dv-arrow { width: 16px; }
.dv-article button.dv-link { background: none; padding: 0; border: 0; cursor: pointer; }
.dv-article button:disabled { cursor: default; opacity: .6; }
.dv-article nav button { margin-top: 22px; justify-self: start; color: var(--dv-fg); }
.dv-reading { --break: clamp(72px, 7vw, 118px); }
.dv-reading :is(.dv-calc, .dv-examples) { margin-top: var(--break); }
.dv-reading :is(.dv-calc, .dv-examples, .dv-compare) { scroll-margin-top: 32px; }
.dv-download { display: flex; align-items: center; gap: 8px 26px; border-block: 1px solid var(--dv-line); padding-block: 18px; margin-top: 36px; }
.dv-download button { flex-shrink: 0; }
.dv-download p { color: var(--dv-muted); font-size: .9rem; line-height: 1.5; max-width: 45ch; text-wrap: pretty; }
.dv-examples .dv-heading { font-size: clamp(2.18rem, 3.78vw, 4.25rem); max-width: 21ch; margin-bottom: 42px; }
.dv-template {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-areas: 'title action' 'body body';
  align-items: baseline;
  gap: 8px 32px;
  padding-block: 26px 36px;
  border-top: 1px solid var(--dv-line);
}
.dv-template h3 { grid-area: title; font: 575 clamp(1.38rem, 2.1vw, 2.2rem)/1.15 var(--dv-display); letter-spacing: -.038em; }
.dv-template p { grid-area: body; max-width: 65ch; color: var(--dv-muted); font-size: clamp(1rem, 1.16vw, 1.15rem); line-height: 1.6; text-wrap: pretty; }
.dv-template a { grid-area: action; }
.dv-byline { margin-top: 12px; font-size: .86rem; color: var(--dv-muted); }
.dv-outro { padding-block: var(--dv-space); }
.dv-outro h2 { width: 100%; margin: 0 0 18px; }
.dv-print-url, .dv-paper { display: none; }
@media (hover: hover) and (pointer: fine) {
  .dv-article nav a:hover { color: var(--dv-fg); }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .dv-actions :is(.dv-button, .dv-link):hover .dv-arrow { transform: translateY(3px) rotate(90deg); }
}
@media (max-width: 980px) {
  .dv-guide-top img { width: 64%; mask-image: linear-gradient(90deg, transparent, rgb(0 0 0 / .18) 30%, black 85%); }
  .dv-guide-top .dv-body { max-width: 59%; }
  .dv-article { column-gap: 6%; grid-template-columns: 25% minmax(0, 1fr); }
}
@media (max-width: 850px) {
  .dv-guide-top { display: flex; flex-direction: column-reverse; }
  .dv-guide-top img {
    z-index: auto;
    position: static;
    width: 100%;
    height: clamp(190px, 55vw, 380px);
    mask-image: linear-gradient(0deg, black 62%, transparent);
  }
  .dv-guide-top .dv-container { padding-block: clamp(44px, 7vw, 60px) 0; }
  .dv-guide-top h1 { max-width: 16ch; font-size: clamp(2.6rem, 9.75vw, 4.5rem); }
  .dv-guide-top .dv-body { max-width: 48ch; margin-block: 19px 24px; }
  .dv-actions { gap: 4px 20px; }
  .dv-article { grid-template-columns: minmax(0, 1fr); gap: 50px; padding-top: 42px; }
  .dv-article nav { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0 20px; position: static; }
  .dv-article nav p { grid-column: 1 / -1; margin-bottom: 16px; }
  .dv-article nav a, .dv-article nav button { gap: 9px; font-size: .9rem; }
  .dv-article nav button { margin: 0; }
  .dv-download { flex-direction: column; align-items: start; }
  .dv-outro { flex-direction: column; align-items: start; }
}
@media (max-width: 620px) {
  .dv-template { grid-template-columns: 1fr; grid-template-areas: 'title' 'body' 'action'; gap: 14px; padding-block: 25px; }
}
@media (max-width: 375px) {
  .dv-article nav { grid-template-columns: 1fr; }
}
@media (scripting: none) {
  .dv-download, .dv-article nav button { display: none; }
}
@media print {
  :global(html:has(.dv-guide)), :global(body:has(.dv-guide)), :global(.dv:has(.dv-guide)) { background: white; }
  .dv-guide, .dv-guide :deep(*) { color: black !important; background: none !important; }
  .dv-guide-top, .dv-article, .dv-outro { display: block; width: auto; padding: 0; border: 0; }
  .dv-guide-top .dv-container, .dv-guide :deep(.dv-section) { padding: 0; width: auto; }
  .dv-guide-top img, .dv-guide aside, .dv-guide .dv-button, .dv-guide .dv-link, .dv-guide :deep(.dv-questions),
  .dv-actions, .dv-download, .dv-guide :deep(.dv-eyebrow) { display: none; }
  .dv-guide :deep(.dv-heading) { font-size: 19pt !important; margin-block: 10pt 6pt; max-width: none; }
  .dv-guide :deep(h2), .dv-guide :deep(h3) { font-size: 14pt; break-after: avoid; }
  .dv-guide :deep(p), .dv-guide-top .dv-body { margin-block: 5pt; font-size: 10pt; line-height: 1.36; max-width: none; }
  .dv-reading :is(.dv-calc, .dv-examples) { margin-top: 0; }
  .dv-template { display: block; break-inside: avoid; padding: 0; margin-block: 11pt; border: 0; }
  .dv-print-url { display: inline; }
  .dv-paper { display: block; font-size: 10pt; font-weight: 580; break-inside: avoid; }
  .dv-paper-title, .dv-supplier { display: flex; align-items: baseline; gap: 12pt; }
  .dv-paper-title { align-items: center; justify-content: space-between; padding-bottom: 8pt; border-bottom: 1pt solid; }
  .dv-paper-title :deep(.dv-mark) { font-size: 13pt; }
  .dv-supplier, .dv-next-check { margin-block: 14pt; }
  .dv-supplier::after { content: ''; flex: 1; border-bottom: .6pt solid #777; }
  .dv-next-check span { display: block; height: 20pt; border-bottom: .5pt solid #aaa; }
}
</style>
