<script setup lang="ts">
import { en, sk } from '~/content/journal/index'
import type { JournalSummary } from '~/content/journal/types'
import { en as messagesEn, sk as messagesSk } from '~/i18n/messages/journal'

const { locale, href } = useSiteLocale()
const { t } = useI18n({ useScope: 'local', messages: { en: messagesEn, sk: messagesSk } })
const guides = computed<JournalSummary[]>(() => locale.value === 'sk' ? sk : en)
const description = computed(() => t('journal.indexDescription'))

/* One-off categories read as part of a bigger one. A category missing from this
   map gets its own section, so a new one can never drop off the page. */
const PARENT_CATEGORY: Record<string, string> = {
  POWERLIFTING: 'LIFTING',
  TOOL: 'LIFTING',
  GYMS: 'GYM TECH',
  PRICING: 'COMPARISON',
}

/* These open on one story at full size; the others are plain lists. */
const LED_SECTIONS = ['research', 'gym-tech']

interface JournalSection {
  id: string
  label: string
  entries: JournalSummary[]
  tool?: JournalSummary
}

const sections = computed(() => {
  const found = new Map<string, JournalSection>()
  guides.value.forEach((guide, index) => {
    // Both languages list the same links in the same order, so the English
    // category doubles as the language-independent key.
    const category = en[index]?.eyebrow ?? guide.eyebrow
    const key = PARENT_CATEGORY[category] ?? category
    let section = found.get(key)
    if (!section) {
      section = { id: key.toLowerCase().replace(/[^a-z0-9]+/g, '-'), label: guide.eyebrow, entries: [] }
      found.set(key, section)
    }
    if (category === key) section.label = guide.eyebrow
    if (category === 'TOOL') section.tool = guide
    else section.entries.push(guide)
  })
  return [...found.values()]
})

const localized = (name: string, extension: string) =>
  `/assets/training/${name}${locale.value === 'sk' ? '-sk' : ''}.${extension}`

useLiftagSeo(() => ({
  title: t('journal.seoTitle'),
  description: description.value,
  path: '/journal',
}))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: '/' },
    { name: t('journal.breadcrumb'), path: href('/journal') },
  ]),
  {
    '@type': 'CollectionPage',
    '@id': `https://liftag.fit${href('/journal')}#page`,
    name: t('journal.collectionName'),
    url: `https://liftag.fit${href('/journal')}`,
    description: description.value,
    isPartOf: { '@id': 'https://liftag.fit/#website' },
    hasPart: guides.value.map(guide => ({
      '@type': 'WebPage', name: guide.title, url: `https://liftag.fit${href(guide.href)}`, description: guide.body,
    })),
  },
])
</script>

<template>
  <div class="journal">
    <header class="masthead">
      <div class="container masthead-grid">
        <h1 class="display masthead-title" v-html="t('journal.indexTitle')" />
        <div class="masthead-copy">
          <p class="masthead-name">{{ t('journal.indexEyebrow') }}</p>
          <p class="masthead-lead">{{ description }}</p>
          <nav class="masthead-nav" :aria-label="t('journal.indexAria')">
            <a v-for="section in sections" :key="section.id" :href="`#${section.id}`" class="display">{{ section.label }}</a>
          </nav>
        </div>
        <div class="record" aria-hidden="true">
          <img class="record-kit" :src="localized('log', 'webp')" width="1440" height="1200" alt="" fetchpriority="high">
          <img
            class="record-screen"
            src="/assets/screens/log-set-560.webp"
            srcset="/assets/screens/log-set-360.webp 360w, /assets/screens/log-set-560.webp 560w, /assets/screens/log-set-640.webp 640w"
            sizes="(max-width: 900px) 34vw, 250px"
            width="800"
            height="1739"
            alt=""
          >
        </div>
      </div>
    </header>

    <section
      v-for="section in sections"
      :id="section.id"
      :key="section.id"
      class="chapter"
      :class="`chapter-${section.id}`"
      :aria-labelledby="`${section.id}-title`"
    >
      <div class="container chapter-grid">
        <h2 :id="`${section.id}-title`" class="display chapter-title">{{ section.label }}</h2>

        <div v-if="section.id === 'research'" class="chart" aria-hidden="true">
          <img src="/assets/screens/progression.webp" width="800" height="1739" alt="" loading="lazy" decoding="async">
        </div>
        <div v-else-if="section.id === 'lifting'" class="dumbbell" aria-hidden="true">
          <img :src="localized('lift', 'webp')" width="1440" height="1200" alt="" loading="lazy" decoding="async">
        </div>
        <div v-else-if="section.id === 'gym-tech'" class="tag" aria-hidden="true">
          <img :src="localized('sticker', 'png')" width="827" height="874" alt="" loading="lazy" decoding="async">
        </div>

        <ul class="entries">
          <li
            v-for="(entry, index) in section.entries"
            :key="entry.href"
            class="entry"
            :class="{ 'is-lead': index === 0 && LED_SECTIONS.includes(section.id) }"
          >
            <h3 class="entry-title"><a :href="href(entry.href)"><span>{{ entry.title }}</span></a></h3>
            <p class="entry-body">{{ entry.body }}</p>
            <p v-if="entry.eyebrow !== section.label" class="entry-kind">{{ entry.eyebrow }}</p>
            <span class="entry-go" aria-hidden="true">
              <span>{{ t('journal.read') }}</span>
              <svg viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8" /></svg>
            </span>
          </li>
        </ul>
      </div>

      <div v-if="section.tool" class="tool entry">
        <div class="container tool-grid">
          <h3 class="display tool-title"><a :href="href(section.tool.href)"><span>{{ section.tool.title }}</span></a></h3>
          <div class="tool-copy">
            <p class="entry-kind">{{ section.tool.eyebrow }}</p>
            <p>{{ section.tool.body }}</p>
          </div>
          <span class="entry-go" aria-hidden="true">
            {{ t('journal.open') }}
            <svg viewBox="0 0 24 24"><path d="M3 12h18m-8-8 8 8-8 8" /></svg>
          </span>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.journal {
  --muted: color-mix(in oklab, var(--liftag-chalk) 74%, var(--liftag-ink));
  --line: var(--liftag-rule);
  overflow-x: clip;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}
p, ul { margin: 0; }
ul { padding: 0; list-style: none; }
svg { flex: none; width: 1.3em; fill: none; stroke: currentColor; stroke-width: 2.2; }

/* ── Masthead: one line of type across the measure, the training log under it ── */
.masthead { padding-top: calc(var(--liftag-nav-h) + clamp(28px, 4vw, 56px)); }
.masthead-grid {
  container-type: inline-size;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  column-gap: clamp(24px, 4vw, 64px);
}
.masthead-title { grid-column: 1 / -1; font-size: 12.2cqi; line-height: .9; }
.masthead-title:lang(sk) { font-size: 10.75cqi; }
.masthead-copy { align-self: center; padding-block: clamp(32px, 4vw, 56px) clamp(56px, 7vw, 104px); }
.masthead-name { margin-bottom: 14px; color: var(--muted); font-size: 15px; font-weight: 600; }
.masthead-lead { max-width: 36ch; font-size: clamp(19px, 1.65vw, 23px); line-height: 1.5; text-wrap: pretty; }
.masthead-nav { display: flex; flex-wrap: wrap; gap: 4px 22px; margin-top: clamp(24px, 3vw, 40px); }
.masthead-nav a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  color: inherit;
  font-size: clamp(21px, 1.7vw, 24px);
  text-decoration: underline;
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 3px;
  text-underline-offset: 6px;
}

.record { position: relative; align-self: end; aspect-ratio: 1.2; width: 108%; margin: -2% -8% -4% 0; }
.record-kit { width: 100%; height: 100%; }
/* The render ships with a blank display; this is the app's own log screen,
   seated with the same geometry the home hero uses. */
.record-screen {
  position: absolute;
  top: 50%;
  left: 35%;
  width: 30%;
  height: auto;
  aspect-ratio: 310 / 653;
  border-radius: 15% / 7%;
  object-fit: cover;
  object-position: top;
  transform: translateY(-50%) rotate(.092rad);
}

/* ── Shared entry behaviour: the title is the link, the whole entry is the target ── */
.chapter { padding-top: clamp(28px, 3vw, 44px); }
.chapter-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: clamp(16px, 2vw, 32px); }
.chapter-title { grid-column: 1 / -1; font-size: clamp(28px, 2.6vw, 38px); }
.entry { position: relative; }
.entry-title { margin: 0; text-wrap: balance; }
.entry a { color: inherit; text-decoration: none; }
.entry a::after { content: ''; position: absolute; inset: 0; }
.entry a:focus-visible { outline: none; }
.entry a:focus-visible::after { outline: 2px solid var(--liftag-primary); outline-offset: 6px; }
.entry-body { max-width: 58ch; color: var(--muted); font-size: 17px; line-height: 1.6; text-wrap: pretty; }
.entry-kind { font-size: 14px; font-weight: 600; }
.entry-go { display: inline-flex; align-items: center; gap: 12px; font-size: 17px; font-weight: 700; }

/* Topic names are set like headlines; sentence-long research titles are not. */
:is(.chapter-lifting .entry, .chapter-gym-tech .entry, .is-lead) .entry-title {
  font-family: var(--liftag-font-display);
  font-size: clamp(32px, 3.7vw, 54px);
  font-stretch: 76%;
  font-weight: 900;
  letter-spacing: -.015em;
  line-height: .98;
  text-transform: uppercase;
}
:is(.chapter-lifting .entry, .chapter-gym-tech .entry, .is-lead) .entry-title:lang(sk) { line-height: 1.12; }
/* Only a lead spells its action out; in the lists the arrow is enough. */
.entries .entry:not(.is-lead) .entry-go span { display: none; }

/* ── Research: one story at full volume, then the shorter reads ── */
.chapter-research {
  --lead: clamp(330px, 34vw, 490px);
  padding-block: clamp(28px, 3vw, 44px) clamp(80px, 9vw, 136px);
}
.chapter-research .chapter-grid { padding-top: clamp(28px, 3vw, 44px); }
.chapter-research .chapter-title { margin-bottom: clamp(24px, 3vw, 44px); }
.chapter-research .entries {
  grid-area: 2 / 1 / 3 / -1;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(36px, 4vw, 60px) clamp(28px, 4vw, 64px);
}
.chapter-research .entry { display: flex; flex-direction: column; gap: 14px; padding-top: 22px; border-top: 1px solid var(--line); }
.chapter-research .entry:not(.is-lead) .entry-title { font-size: clamp(21px, 1.75vw, 25px); font-weight: 650; line-height: 1.22; }
.chapter-research .entry-body { font-size: 16px; }
:is(.chapter-research, .chapter-gym-tech) .entry:not(.is-lead) .entry-go { display: none; }
.chapter-research .is-lead {
  grid-column: 1 / -1;
  gap: clamp(18px, 2vw, 28px);
  min-height: var(--lead);
  width: calc(58% - 24px);
  padding: 0;
  border: 0;
}
.chapter-research .is-lead .entry-title { font-size: clamp(42px, 5.9vw, 86px); }
.chapter-research .is-lead .entry-title:lang(sk) { font-size: clamp(38px, 5vw, 72px); }
.chapter-research .is-lead .entry-body { font-size: clamp(17px, 1.35vw, 19px); }
.chart {
  grid-area: 2 / 8 / 3 / -1;
  position: relative;
  align-self: start;
  max-height: var(--lead);
  aspect-ratio: 745 / 650;
  overflow: hidden;
  border-radius: 6%/7.5%;
  pointer-events: none;
}
/* Cropped to the per-session chart inside the full-height screenshot. */
.chart img { position: absolute; top: -129%; left: -3.8%; width: 107.4%; height: auto; }

/* ── Lifting: the dumbbell holds still while the list moves past it ── */
.chapter-lifting .chapter-title { grid-area: 1 / 6 / 2 / -1; padding-top: clamp(24px, 3vw, 40px); border-top: 1px solid var(--line); }
.dumbbell {
  grid-area: 1 / 1 / 3 / 6;
  position: sticky;
  top: calc(50vh - 20vw);
  align-self: start;
  width: 136%;
  margin-left: -42%;
}
.dumbbell img { width: 100%; height: auto; }
.chapter-lifting .entries { grid-area: 2 / 6 / 3 / -1; padding-bottom: clamp(56px, 7vw, 104px); }
.chapter-lifting .entries .entry {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 12px 32px;
  padding-block: clamp(28px, 3vw, 42px);
}
.chapter-lifting .entry + .entry { border-top: 1px solid var(--line); }
.chapter-lifting .entry :is(.entry-body, .entry-kind) { grid-column: 1; }
.chapter-lifting .entries .entry-go { grid-area: 1 / 2; align-self: start; margin-top: .55em; }

/* The calculator is something you use, not something you read. */
.tool { background: var(--liftag-primary); color: var(--liftag-ink); }
.tool-grid {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px clamp(28px, 5vw, 80px);
  padding-block: clamp(28px, 3.2vw, 48px);
}
.tool-title { font-size: clamp(44px, 6vw, 88px); }
.tool-copy { max-width: 42ch; font-size: 17px; line-height: 1.5; }
.chapter .tool a:focus-visible::after { outline-color: var(--liftag-ink); outline-offset: -8px; }

/* ── Gym tech: the tag itself, stuck across the seam above ── */
.chapter-gym-tech { --top: clamp(56px, 7vw, 104px); padding-block: var(--top) clamp(88px, 10vw, 152px); }
.tag {
  grid-area: 1 / 9 / 3 / -1;
  z-index: 1;
  align-self: start;
  margin-top: calc(-1 * var(--top) - 1.2vw);
  overflow: hidden;
  border-radius: 10.4% / 9.8%;
  box-shadow: 0 1px 0 1px #ffffff2e, 0 26px 44px -18px #000000b3;
  pointer-events: none;
  transform: rotate(6deg);
}
.tag img { width: 100%; height: auto; }
.chapter-gym-tech .chapter-title { grid-column: 1 / 8; }
.chapter-gym-tech .entries {
  grid-area: 2 / 1 / 3 / 9;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(44px, 5vw, 72px) clamp(28px, 4vw, 64px);
  padding: clamp(24px, 3vw, 44px) clamp(0px, 3vw, 48px) 0 0;
}
.chapter-gym-tech .entry { display: grid; align-content: start; justify-items: start; gap: 16px; }
.chapter-gym-tech .is-lead { grid-column: 1 / -1; }
.chapter-gym-tech .is-lead .entry-title { font-size: clamp(42px, 6vw, 88px); }
.chapter-gym-tech .entry:not(.is-lead) .entry-title { font-size: clamp(28px, 2.7vw, 40px); }

/* ── Comparison: the results sheet ── */
.chapter-comparison {
  --muted: color-mix(in oklab, var(--liftag-ink) 78%, var(--liftag-chalk));
  --line: color-mix(in oklab, var(--liftag-ink) 20%, var(--liftag-chalk));
  padding: clamp(48px, 6vw, 88px) 0 clamp(80px, 9vw, 136px);
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}
.chapter-comparison .chapter-title {
  grid-column: 1 / 5;
  position: sticky;
  top: calc(var(--liftag-nav-h) + 40px);
  align-self: start;
  font-size: clamp(44px, 4.7vw, 67px);
}
.chapter-comparison .entries { grid-column: 5 / -1; border-top: 3px solid; }
.chapter-comparison .entry {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr) 24px;
  gap: 6px clamp(20px, 2.6vw, 40px);
  padding-block: clamp(22px, 2vw, 30px);
  border-bottom: 1px solid var(--line);
}
.chapter-comparison .entry-title { font-size: clamp(21px, 1.75vw, 25px); font-weight: 700; line-height: 1.25; }
.chapter-comparison .entry-title span {
  background: linear-gradient(var(--liftag-primary), var(--liftag-primary)) 0 / 0 100% no-repeat;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.chapter-comparison .entry a:focus-visible::after { outline-color: var(--liftag-ink); outline-offset: 0; }
.chapter-comparison .entry-body { grid-column: 2; font-size: 16px; }
.chapter-comparison .entry-kind { grid-area: 2 / 1; }
.chapter-comparison .entry-go { grid-area: 1 / 3; align-self: start; margin-top: 5px; }
.chapter-comparison .entry-go svg { width: 22px; }

@media (hover: hover) and (pointer: fine) {
  .entries .entry:hover .entry-title { color: var(--liftag-primary); }
  .chapter-comparison .entries .entry:hover .entry-title { color: inherit; }
  .chapter-comparison .entry:hover .entry-title span { background-size: 100% 100%; }
}

@media (prefers-reduced-motion: no-preference) {
  .entry-title { transition: color .25s; }
  .entry-title span { transition: background-size .45s var(--ease-out-quint); }
  .entry-go svg { transition: transform .42s var(--ease-out-quint); }
  .entry:is(:hover, :focus-within) .entry-go svg { transform: translateX(6px); }
  .record { animation: record-settle 1.1s var(--ease-out-expo) backwards; }
  @supports (animation-timeline: view()) {
    .dumbbell img { animation: dumbbell-turn linear both; animation-timeline: --lifting; }
    .chapter-lifting { view-timeline: --lifting; }
  }
}
@keyframes record-settle { from { transform: translateY(44px) rotate(2.5deg); } }
@keyframes dumbbell-turn { from { transform: rotate(-9deg); } to { transform: rotate(7deg); } }

@media (max-width: 900px) {
  .masthead-grid { grid-template-columns: minmax(0, 1fr); }
  .masthead-title { font-size: clamp(48px, 21.5cqi, 168px); }
  .masthead-title:lang(sk) { font-size: clamp(44px, 18.6cqi, 144px); line-height: 1.04; }
  .masthead-copy { padding-block: 24px 0; }
  .masthead-lead { max-width: 46ch; }
  .record { justify-self: center; width: min(124%, 720px); margin: 0 -12% -3%; }

  .chapter-research { --lead: 0px; }
  .chapter-research .chart, .chapter-research .entries,
  .dumbbell, .chapter-lifting .chapter-title, .chapter-lifting .entries,
  .chapter-gym-tech .entries, .chapter-comparison .chapter-title, .chapter-comparison .entries { grid-area: auto / 1 / auto / -1; }
  .chapter-research .chart { width: min(100%, 540px); max-height: none; margin-bottom: 32px; border-radius: 5.6% / 7%; }
  .chapter-research .entries { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .chapter-research .is-lead { width: auto; margin-bottom: 12px; }
  :is(.chapter-research, .chapter-gym-tech) .is-lead .entry-title { font-size: clamp(42px, 9vw, 76px); }
  :is(.chapter-research, .chapter-gym-tech) .is-lead .entry-title:lang(sk) { font-size: clamp(38px, 8vw, 66px); }
  .chapter-lifting .entry-title { font-size: clamp(32px, 5.6vw, 50px); }

  .dumbbell { order: -1; position: relative; top: auto; justify-self: center; width: min(116%, 660px); margin: 0 -8% -4%; }
  .chapter-lifting .chapter-title { padding-top: 24px; }
  .tool-grid { grid-template-columns: minmax(0, 1fr) auto; }
  .tool-title { grid-column: 1 / -1; font-size: clamp(44px, 12.4vw, 96px); }

  .tag { grid-area: 1 / 9 / 2 / -1; }
  .chapter-gym-tech .entries { padding: 32px 0 0; }
  .chapter-comparison .chapter-title { position: static; margin-bottom: 28px; font-size: clamp(44px, 13vw, 84px); }
}

@media (max-width: 620px) {
  .chapter-research .entries, .chapter-gym-tech .entries { grid-template-columns: minmax(0, 1fr); }
  .chapter-gym-tech .entry:not(.is-lead) { padding-top: 28px; border-top: 1px solid var(--line); }
  .chapter-gym-tech .entries { gap: 32px; }
  .tag { grid-column-start: 8; }
  .chapter-comparison .entry { grid-template-columns: minmax(0, 1fr) 22px; }
  .chapter-comparison .entry :is(.entry-body, .entry-kind) { grid-area: auto / 1; }
  .chapter-comparison .entry-go { grid-area: 1 / 2; }
}
</style>
