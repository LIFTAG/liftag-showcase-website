<script setup lang="ts">
import { localizeContentLinks } from '~/utils/localizeContentLinks'
import type { ComparisonContent } from '~/content/comparisons/comparisonContent'
const props = defineProps<{
  content: ComparisonContent
  href: (path: string) => string
  idPrefix: string
  competitor: string
}>()
const { locale } = useSiteLocale()
const localHtml = (html: string) => localizeContentLinks(html, props.href)

/** Most points open with a short claim ("The watch."). Set it apart so the lists can be skimmed. */
function splitClaim(text: string) {
  const end = text.indexOf('. ') + 1
  return end > 0 && end <= 64
    ? { claim: text.slice(0, end), detail: text.slice(end) }
    : { claim: '', detail: text }
}
</script>

<template>
  <article class="guide">
    <header class="guide-hero">
      <div class="container guide-hero-copy">
        <p class="guide-eyebrow">{{ content.eyebrow }}</p>
        <h1
          class="display guide-title"
          :class="{ 'guide-title--short': content.title.replace(/<[^>]+>/g, '').length < 24 }"
          v-html="content.title"
        />
        <div class="guide-intro">
          <p class="guide-lead">{{ content.description }}</p>
          <div class="guide-actions">
            <a :href="href('/get')" class="btn-primary">{{ content.cta }}</a
            ><a :href="href(competitor === 'Hevy' ? '/vs/strong' : '/alternatives/hevy')" class="btn-ghost"
              ><HoloPill />{{ content.other }}</a
            >
          </div>
        </div>
      </div>
      <div class="guide-scene" aria-hidden="true">
        <img
          class="guide-scene-photo"
          src="/assets/gym3d/map/gyms/powerlifting-floor.webp"
          width="1000"
          height="666"
          fetchpriority="high"
          alt=""
        />
        <img
          class="guide-scene-tag"
          :src="`/assets/training/sticker${locale === 'sk' ? '-sk' : ''}.png`"
          width="827"
          height="874"
          alt=""
        />
      </div>
    </header>

    <div class="guide-block guide-block--chalk">
      <div class="container">
        <section class="guide-row guide-verdict">
          <h2 class="display">{{ content.short }}</h2>
          <div class="guide-prose">
            <p v-for="x in content.shortBody" :key="x" v-html="localHtml(x)" />
          </div>
        </section>
        <section class="guide-row">
          <h2 class="display">{{ competitor }}: {{ content.pricing }}</h2>
          <div class="guide-prose">
            <p v-for="x in content.pricingBody" :key="x" v-html="localHtml(x)" />
          </div>
        </section>
      </div>
    </div>

    <section class="guide-block guide-features">
      <div class="container">
        <h2 class="display">{{ content.features }}</h2>
        <div class="guide-table-wrap" role="region" :aria-label="`${content.features}: ${competitor}`">
          <!-- Phones lay the rows out as a grid, which drops native table semantics; the roles keep them. -->
          <table class="guide-table" role="table">
            <thead role="rowgroup">
              <tr role="row">
                <th role="columnheader" scope="col">{{ content.needHeader }}</th>
                <th role="columnheader" scope="col">{{ competitor }}</th>
                <th role="columnheader" scope="col">LIFTAG</th>
              </tr>
            </thead>
            <tbody role="rowgroup">
              <tr v-for="row in content.rows" :key="row.need" role="row">
                <th role="rowheader" scope="row">{{ row.need }}</th>
                <td role="cell">{{ row.competitor }}</td>
                <td role="cell">{{ row.liftag }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <div class="guide-duel">
      <div class="container guide-duel-grid">
        <section class="guide-side">
          <h2 class="display">{{ content.wins }}</h2>
          <ul role="list">
            <li v-for="x in content.competitorWins" :key="x"><strong v-if="splitClaim(x).claim">{{ splitClaim(x).claim }}</strong>{{ splitClaim(x).detail }}</li>
          </ul>
        </section>
        <section class="guide-side guide-side--liftag">
          <h2 class="display">{{ content.liftagWinsHeading }}</h2>
          <ul role="list">
            <li v-for="x in content.liftagWins" :key="x"><strong v-if="splitClaim(x).claim">{{ splitClaim(x).claim }}</strong>{{ splitClaim(x).detail }}</li>
          </ul>
          <p v-html="localHtml(content.winsNote)" />
        </section>
      </div>
    </div>

    <div class="guide-block guide-block--chalk">
      <div class="container">
        <section class="guide-row">
          <h2 class="display">{{ content.switch }}</h2>
          <div class="guide-prose">
            <p v-for="x in content.switchingBody" :key="x" v-html="localHtml(x)" />
          </div>
        </section>
        <section class="guide-row">
          <h2 class="display">{{ content.comparisons }}</h2>
          <div class="guide-prose">
            <p v-for="x in content.comparisonsBody" :key="x" v-html="localHtml(x)" />
          </div>
        </section>
      </div>
    </div>

    <div class="guide-block">
      <div class="container">
        <section class="guide-row">
          <h2 class="display">{{ content.faq }}</h2>
          <FaqAccordion :items="content.faqs" :id-prefix="idPrefix" />
        </section>
        <section class="guide-row guide-method">
          <h2>{{ content.sources }}</h2>
          <div class="guide-prose">
            <p v-for="x in content.sourceBody" :key="x" v-html="localHtml(x)" />
          </div>
        </section>
      </div>
    </div>
  </article>
</template>

<style scoped>
.guide {
  --text: var(--liftag-chalk);
  --soft: color-mix(in srgb, var(--liftag-chalk) 78%, transparent);
  --line: var(--liftag-rule);
  --mark: var(--liftag-primary);
  min-height: var(--liftag-stable-vh);
  overflow-x: clip;
  background: var(--liftag-ink);
  color: var(--text);
  font-size: 18px;
  line-height: 1.6;
}
.guide-block--chalk,
.guide-side--liftag {
  --text: var(--liftag-ink);
  --soft: color-mix(in srgb, var(--liftag-ink) 84%, transparent);
  --line: color-mix(in srgb, var(--liftag-ink) 26%, transparent);
  --mark: var(--liftag-ink);
  color: var(--text);
}
.guide-block--chalk { background: var(--liftag-chalk); }

.guide p { margin: 0; text-wrap: pretty; }
/* The narrow cut of the display face needs its letters opened up a touch. */
.guide .display { font-size: clamp(42px, 4.9vw, 76px); font-stretch: 62%; letter-spacing: 0.006em; line-height: 0.92; }
.guide .display:lang(sk) { letter-spacing: 0.006em; line-height: 1.02; }
.guide :deep(p a) {
  color: inherit;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: var(--mark);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}
.guide :deep(p a:focus-visible) { outline: 2px solid var(--text); outline-offset: 4px; }

/* Hero: the headline runs the full width; the tagged rack sits beside the summary. */
.guide-hero {
  --scene: clamp(400px, 35vw, 540px);
  --gap: clamp(44px, 4.4vw, 68px);
  position: relative;
  display: grid;
}
.guide-hero > * { grid-area: 1 / 1; }
.guide-hero-copy { width: 100%; padding-top: calc(var(--liftag-nav-h) + clamp(40px, 5vw, 80px)); }
.guide-eyebrow { font-size: 15px; font-weight: 650; line-height: 1.3; color: var(--mark); }
.guide .guide-title { margin-top: 20px; font-size: clamp(56px, 9vw, 130px); line-height: 0.86; }
.guide .guide-title--short { font-size: clamp(56px, 11vw, 158px); }
.guide .guide-title:lang(sk) { line-height: 0.98; }
.guide-intro {
  display: flex;
  flex-direction: column;
  width: 44%;
  min-height: calc(var(--scene) + var(--gap));
  padding-block: var(--gap) 72px;
}
.guide-lead { font-size: clamp(18px, 1.45vw, 21px); line-height: 1.5; color: var(--soft); }
.guide-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: 32px; }
.guide-actions .btn-primary { display: inline-flex; align-items: center; justify-content: center; }

.guide-scene { position: relative; align-self: end; justify-self: end; z-index: 1; width: 50%; height: var(--scene); }
.guide-scene-photo { width: 100%; height: 100%; object-fit: cover; object-position: 62% 78%; filter: contrast(1.08); }
/* The artwork's corners are baked white; the radius trims them to the sticker's own shape. */
.guide-scene-tag {
  position: absolute;
  bottom: -52px;
  left: clamp(-56px, -3vw, -24px);
  width: clamp(170px, 17vw, 260px);
  height: auto;
  border-radius: 12.4% / 11.7%;
  transform: rotate(-7deg);
}

/* Reading blocks: the heading holds its place while the answer scrolls past. */
.guide-block { padding-block: clamp(88px, 9.5vw, 152px); }
.guide-row {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 28px clamp(40px, 6vw, 96px);
}
.guide-row + .guide-row {
  margin-top: clamp(72px, 7.5vw, 120px);
  padding-top: clamp(40px, 4vw, 60px);
  border-top: 3px solid var(--text);
}
.guide-row > h2 { position: sticky; top: calc(var(--liftag-nav-h) + 36px); align-self: start; }
.guide-prose { max-width: 40em; color: var(--soft); }
.guide-prose p + p { margin-top: 1.15em; }
.guide-verdict .guide-prose p:first-child {
  margin-bottom: 1.3em;
  color: var(--text);
  font-size: clamp(22px, 2.15vw, 31px);
  font-weight: 550;
  letter-spacing: -0.012em;
  line-height: 1.34;
}
/* Quoted prices are the facts people came for, so they are marked like a highlighter pass. */
.guide-prose :deep(strong) {
  padding: 0.05em 0.18em;
  margin-inline: -0.1em;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  font-weight: 650;
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}

/* Feature table */
.guide .guide-features h2 { max-width: 9em; font-size: clamp(48px, 7.4vw, 116px); }
.guide-table-wrap { margin-top: clamp(36px, 4vw, 60px); }
.guide-table { width: 100%; border-collapse: separate; border-spacing: 0; table-layout: fixed; line-height: 1.45; }
.guide-table th,
.guide-table td {
  padding: 22px 28px;
  border-bottom: 1px solid var(--line);
  text-align: left;
  vertical-align: top;
  overflow-wrap: break-word;
}
.guide-table td { color: var(--soft); font-size: 17px; }
.guide-table th:first-child { width: 27%; padding-left: 0; }
.guide-table tbody th { font-weight: 600; line-height: 1.35; }
.guide-table thead th {
  position: sticky;
  top: var(--liftag-nav-h);
  padding-block: 14px;
  border-bottom: 3px solid var(--text);
  background: var(--liftag-ink);
  font-family: var(--liftag-font-display);
  font-size: clamp(22px, 2vw, 30px);
  font-stretch: 76%;
  font-weight: 900;
  line-height: 1.1;
  text-transform: uppercase;
}
.guide-table thead th:first-child { font-family: inherit; font-size: 16px; font-stretch: 100%; font-weight: 600; text-transform: none; vertical-align: bottom; }
/* The tint marks our own claims rather than letting the reader assume the table is neutral. */
.guide-table thead th:last-child { border-color: var(--liftag-primary); background: var(--liftag-primary); color: var(--liftag-ink); }
.guide-table tbody td:last-child { background: color-mix(in srgb, var(--liftag-primary) 8%, transparent); color: var(--text); }

/* Head to head: both sides get the same space and the same type. */
.guide-duel { background: linear-gradient(90deg, oklch(26% 0.012 210) 50%, var(--liftag-primary) 50%); }
.guide-duel-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.guide-side { padding-block: clamp(80px, 8.5vw, 136px); padding-right: clamp(40px, 5vw, 80px); }
.guide-side--liftag { --soft: var(--liftag-ink); padding-right: 0; padding-left: clamp(40px, 5vw, 80px); }
.guide-side h2 { min-height: 2em; }
.guide-side ul { margin: clamp(32px, 3.6vw, 52px) 0 0; padding: 0; border-top: 3px solid var(--text); list-style: none; }
.guide-side li { padding: 22px 0 24px; border-bottom: 1px solid var(--line); color: var(--soft); line-height: 1.5; }
.guide-side strong {
  display: block;
  margin-bottom: 4px;
  color: var(--text);
  font-size: clamp(21px, 1.8vw, 26px);
  font-weight: 650;
  letter-spacing: -0.012em;
  line-height: 1.25;
}
.guide-side > p { margin-top: 28px; }

.guide-row.guide-method { border-top: 1px solid var(--line); font-size: 16px; }
.guide-method h2 { margin: 0; font-size: 18px; font-weight: 600; line-height: 1.5; }

@media (hover: hover) {
  .guide :deep(p a:hover) { text-decoration-thickness: 3px; }
}

@media (prefers-reduced-motion: no-preference) {
  .guide-scene-photo { animation: guide-open 1000ms var(--ease-out-expo) backwards; }
  .guide-scene-tag { animation: guide-stick 620ms var(--ease-out-quint) 420ms backwards; }
}
@keyframes guide-open { from { clip-path: inset(0 0 0 100%); } }
@keyframes guide-stick { from { opacity: 0; transform: rotate(-16deg) scale(1.35); } }

@media (max-width: 900px) {
  .guide-hero { --scene: clamp(250px, 62vw, 480px); }
  .guide-hero > * { grid-area: auto; }
  .guide .guide-title { font-size: clamp(54px, 15.4vw, 124px); }
  .guide-intro { width: auto; max-width: 36em; min-height: 0; padding-block: 28px 56px; }
  .guide-scene { width: 100%; }
  .guide-scene-tag { bottom: -36px; left: max(min(5.65vw, 82px), var(--liftag-safe-left)); width: clamp(120px, 31vw, 210px); }
  .guide-row { grid-template-columns: minmax(0, 1fr); }
  .guide-row > h2 { position: static; }

  .guide-duel { background: oklch(26% 0.012 210); }
  .guide-duel-grid { grid-template-columns: minmax(0, 1fr); }
  .guide-side { padding-right: 0; }
  .guide-side h2 { min-height: 0; }
  /* Stacked, the LIFTAG side paints its own block out to both screen edges. */
  .guide-side--liftag { padding-left: 0; background: var(--liftag-primary); box-shadow: 0 0 0 100vmax var(--liftag-primary); clip-path: inset(0 -100vmax); }
}

@media (max-width: 720px) {
  .guide { font-size: 17px; }
  .guide-actions { flex-direction: column; }
  .guide-actions a { text-align: center; }

  /* Each need becomes a row title with both answers side by side beneath it. */
  .guide-table,
  .guide-table :is(thead, tbody) { display: block; }
  .guide-table tr { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .guide-table thead { position: sticky; top: var(--liftag-nav-h); }
  .guide-table thead th { position: static; padding: 12px 14px; }
  .guide-table thead th:nth-child(2) { padding-left: 0; }
  .guide-table thead th:first-child { position: absolute; width: 1px; height: 1px; padding: 0; overflow: hidden; clip-path: inset(50%); }
  .guide-table tbody th:first-child { grid-column: 1 / -1; width: auto; padding: 24px 0 10px; border: 0; font-size: 18px; }
  .guide-table tbody td { padding: 12px 14px 22px; font-size: 16px; hyphens: auto; }
  .guide-table tbody td:nth-child(2) { padding-left: 0; }
}
</style>
