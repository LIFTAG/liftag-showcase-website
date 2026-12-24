<script setup lang="ts">
import { en, sk } from '~/content/company/press'
import { fitStack } from '~/lib/training/fit'
const { locale, href } = useSiteLocale()
const copy = computed(() => locale.value === 'sk' ? sk : en)
const title = computed(() => copy.value.title)
const description = computed(() => copy.value.description)

const path = '/press'
const datePublished = '2026-08-20'

useLiftagSeo(() => ({
  title: copy.value.seoTitle,
  description: description.value,
  path,
}))

const boilerplate = computed(() => copy.value.boilerplate)
const factHref = (link: string) => link.startsWith('/') ? href(link) : link

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagWebPage({
    path: href(path),
    name: copy.value.structuredName,
    description: description.value,
    type: 'WebPage',
  }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: copy.value.breadcrumbName, path: href(path) },
  ]),
  liftagArticle({
    headline: copy.value.articleHeadline,
    description: description.value,
    path: href(path),
    datePublished,
  }),
])

// Two lines set to one measure: the kit's own title condensed, the name wide.
const headingLines = computed(() => fitStack(
  title.value.split(/<span class="lime">|<\/span>/).map(line => line.trim()).filter(Boolean),
  { floor: 56 },
))

const contents = computed(() => [
  { id: 'boilerplate', label: copy.value.boilerplateLabel },
  { id: 'facts', label: copy.value.factsLabel },
  { id: 'logos', label: copy.value.logos },
  { id: 'ratings', label: copy.value.ratings },
  { id: 'related', label: copy.value.related },
])

const logoFiles = [
  { src: '/logo-apple-touch.png', width: 720, height: 720 },
  { src: '/logo.svg', width: 994, height: 994 },
  { src: '/og-image.jpg', width: 1200, height: 630 },
]
</script>

<template>
  <article class="press">
    <header class="hero">
      <div class="container">
        <h1 id="press-title" class="display hero-title">
          <template v-for="line in headingLines" :key="line.text">
            <span
              :style="{ '--wdth': line.width, '--fit-scale': line.scale, fontSize: `${(line.size * 100).toFixed(3)}cqi`, marginLeft: `${line.inset.toFixed(4)}em` }"
            >{{ line.text }}</span>{{ ' ' }}
          </template>
        </h1>
        <div class="hero-foot">
          <div>
            <p class="hero-lead">{{ description }}</p>
            <div class="hero-actions">
              <a :href="href('/about')" class="btn-primary">{{ copy.actions.about }}</a>
              <a :href="href('/contact/support')">{{ copy.actions.contact }}</a>
            </div>
            <p class="hero-meta">{{ copy.eyebrow }}</p>
          </div>
          <nav class="contents" aria-labelledby="press-title">
            <ul>
              <li v-for="item in contents" :key="item.id"><a :href="`#${item.id}`">{{ item.label }}</a></li>
            </ul>
          </nav>
        </div>
      </div>
    </header>

    <section id="boilerplate" class="band chalk" aria-labelledby="press-boilerplate">
      <div class="container boilerplate">
        <div>
          <h2 id="press-boilerplate" class="display">{{ copy.boilerplateLabel }}</h2>
          <p v-html="copy.boilerplateIntro"></p>
        </div>
        <blockquote>{{ boilerplate }}</blockquote>
      </div>
    </section>

    <section id="facts" class="band" aria-labelledby="press-facts">
      <div class="container">
        <h2 id="press-facts" class="display">{{ copy.factsLabel }}</h2>
        <table class="facts" aria-labelledby="press-facts">
          <tbody>
            <tr v-for="fact in copy.facts" :key="fact.label">
              <th scope="row">{{ fact.label }}</th>
              <td>
                <template v-if="fact.links">
                  <template v-for="(link, linkIndex) in fact.links" :key="link.href">
                    <a :href="link.href">{{ link.label }}</a><span v-if="linkIndex < fact.links.length - 1">, </span>
                  </template>
                </template>
                <template v-else-if="fact.href"><a :href="factHref(fact.href)">{{ fact.value }}</a></template>
                <template v-else>{{ fact.value }}</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section id="logos" class="band graphite" aria-labelledby="press-logos">
      <div class="container">
        <div class="logos-head">
          <h2 id="press-logos" class="display">{{ copy.logos }}</h2>
          <p>{{ copy.logoNote }}</p>
        </div>
        <ul class="logos">
          <li v-for="(item, index) in copy.logoItems" :key="item.label">
            <a :href="logoFiles[index]!.src">
              <span class="logo-file"><img v-bind="logoFiles[index]!" loading="lazy" decoding="async" alt="" /></span>
              {{ item.label }}
            </a>
            <p>{{ item.detail }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section id="ratings" class="band signal" aria-labelledby="press-ratings">
      <div class="container ratings">
        <h2 id="press-ratings" class="display">{{ copy.ratings }}</h2>
        <p>{{ copy.ratingsBody }}</p>
      </div>
    </section>

    <section id="related" class="band" aria-labelledby="press-related">
      <div class="container">
        <h2 id="press-related" class="display related-title">{{ copy.related }}</h2>
        <ul class="related">
          <li v-for="item in copy.relatedItems" :key="item.href">
            <a :href="href(item.href)" class="display">{{ item.label }}</a>
            <p>{{ item.description }}</p>
          </li>
        </ul>
        <p class="byline"><strong>{{ copy.writtenBy }}</strong> {{ copy.updated }}</p>
      </div>
    </section>
  </article>
</template>

<style scoped>
.press {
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

.chalk,
.signal {
  --text: var(--liftag-ink);
  --soft: color-mix(in srgb, var(--liftag-ink) 82%, transparent);
  --line: color-mix(in srgb, var(--liftag-ink) 26%, transparent);
  --mark: var(--liftag-ink);
  color: var(--text);
}
.chalk { background: var(--liftag-chalk); }
.signal { --soft: var(--liftag-ink); background: var(--liftag-primary); }
.graphite { background: color-mix(in oklch, var(--liftag-ink) 87%, var(--liftag-chalk)); }

.band { padding-block: clamp(84px, 10vw, 156px); }
.band h2 { font-size: clamp(46px, 6.2vw, 88px); }

.press p { margin: 0; color: var(--soft); text-wrap: pretty; }
.press ul { margin: 0; padding: 0; list-style: none; }
.press :deep(strong) { color: var(--text); font-weight: 700; }
.press a:not(.btn-primary) {
  color: var(--text);
  text-decoration: underline;
  text-decoration-color: var(--mark);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}
.press a:focus-visible { outline: 2px solid var(--text); outline-offset: 4px; }

/* Hero */
.hero { padding: calc(var(--liftag-nav-h) + clamp(40px, 5vw, 84px)) 0 clamp(64px, 7vw, 108px); }
.hero-title { container-type: inline-size; }
.press .hero-title span {
  display: block;
  font-kerning: none;
  font-variation-settings: 'wdth' var(--wdth);
  letter-spacing: 0;
  line-height: 0.78;
  white-space: nowrap;
}
.hero-title span:last-child { color: var(--liftag-primary); }
.hero-foot {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 48px clamp(48px, 9vw, 144px);
  margin-top: clamp(36px, 4vw, 60px);
}
.press .hero-lead { max-width: 31em; color: var(--text); font-size: clamp(19px, 1.75vw, 23px); line-height: 1.5; }
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 30px; margin-top: 32px; }
.hero-actions a:not(.btn-primary) { padding-block: 6px; font-size: 16px; font-weight: 600; }
.press .hero-meta { margin-top: 36px; font-size: 15px; font-weight: 600; }
.contents ul { border-top: 3px solid var(--text); }
.contents li { border-bottom: 1px solid var(--line); }
.press .contents a { display: block; padding: 12px 0; font-weight: 600; line-height: 1.35; text-decoration-color: transparent; }

/* Boilerplate: the paragraph people came for, set to be read and copied. */
.boilerplate {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 40px clamp(40px, 7vw, 112px);
}
.boilerplate h2 { margin-bottom: 24px; font-size: clamp(46px, 4.7vw, 66px); }
.boilerplate blockquote {
  margin: 0;
  padding-top: 24px;
  border-top: 3px solid var(--text);
  font-size: clamp(21px, 2.35vw, 32px);
  font-weight: 500;
  letter-spacing: -0.012em;
  line-height: 1.4;
  overflow-wrap: anywhere;
}

/* Facts */
.facts { width: 100%; margin-top: clamp(40px, 4.4vw, 64px); border-top: 3px solid var(--text); border-collapse: collapse; }
.facts th,
.facts td { padding: 18px 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: baseline; }
.facts th { width: 34%; padding-right: 32px; color: var(--soft); font-weight: 500; line-height: 1.35; }
.facts td { font-size: clamp(21px, 2.3vw, 31px); font-weight: 600; letter-spacing: -0.012em; line-height: 1.3; overflow-wrap: anywhere; }

/* Logos: column widths follow the files' proportions, so all three share one height. */
.logos-head,
.ratings {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 28px clamp(40px, 7vw, 112px);
  align-items: end;
}
.press .logos {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.905fr);
  gap: 40px 24px;
  margin-top: clamp(40px, 4.4vw, 64px);
}
.press .logos a { display: block; font-weight: 600; line-height: 1.35; }
.logo-file { display: grid; place-items: center; aspect-ratio: 1; margin-bottom: 18px; background: var(--liftag-ink); }
.logo-file img { width: 72%; height: auto; }
.logos li:last-child .logo-file { aspect-ratio: 1200 / 630; }
.logos li:last-child img { width: 100%; }
.logos p { margin-top: 6px; font-size: 16px; overflow-wrap: anywhere; }

/* Ratings */
.ratings h2 { font-size: clamp(58px, 9.4vw, 138px); line-height: 0.88; }
.ratings h2:lang(sk) { font-size: clamp(42px, 6.6vw, 98px); line-height: 1.02; }
.ratings p { font-size: clamp(18px, 1.6vw, 21px); line-height: 1.5; }

/* Related pages */
.band .related-title { font-size: clamp(28px, 2.6vw, 36px); }
.press .related { margin-top: clamp(28px, 3vw, 44px); border-top: 3px solid var(--text); }
.related li {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 10px clamp(40px, 7vw, 112px);
  align-items: baseline;
  padding: 26px 0 28px;
  border-bottom: 1px solid var(--line);
}
.press .related a { font-size: clamp(34px, 4.6vw, 64px); text-decoration-thickness: 0.045em; text-underline-offset: 0.1em; }
.press .byline { margin-top: 48px; font-size: 16px; }

@media (hover: hover) {
  .press a:not(.btn-primary):hover { text-decoration-thickness: 3px; }
  .press .contents a:hover { text-decoration-color: var(--mark); }
  .press .related a:hover { color: var(--liftag-primary); text-decoration-thickness: 0.045em; }
}

@media (prefers-reduced-motion: no-preference) {
  .press .hero-title span { transition: font-variation-settings 1.1s var(--ease-out-expo) 120ms; }
  .press .hero-title span:last-child { transition-delay: 200ms; }
  @starting-style {
    .press .hero-title span { font-variation-settings: 'wdth' 50; }
  }
}

@media (max-width: 900px) {
  .hero-foot,
  .boilerplate,
  .logos-head,
  .ratings { grid-template-columns: minmax(0, 1fr); }
  .ratings h2:lang(sk) { font-size: clamp(40px, 12.5vw, 98px); }
}

@media (max-width: 700px) {
  .press { font-size: 17px; }
  .facts th { width: 38%; padding-right: 16px; }
  .facts td { font-size: 17px; letter-spacing: 0; }
  .press .logos { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px 16px; }
  .logos li:last-child { grid-column: 1 / -1; }
  .related li { grid-template-columns: minmax(0, 1fr); }
  .hero-actions .btn-primary { width: 100%; text-align: center; }
}
</style>
