<script setup lang="ts">
import { en, sk } from '~/content/company/about'
const { locale, href } = useSiteLocale()
const copy = computed(() => locale.value === 'sk' ? sk : en)
const title = computed(() => copy.value.title)
const description = computed(() => copy.value.description)
const localizeHtml = (value: string) => value.replace(/href="(\/(?:[^"#]+))"/g, (_, path: string) => `href="${href(path)}"`)

const path = '/about'
const datePublished = '2026-08-20'

useLiftagSeo(() => ({
  title: copy.value.seoTitle,
  description: description.value,
  path,
}))

const faqs = computed(() => copy.value.faqs)

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagWebPage({
    path: href(path),
    name: copy.value.structuredName,
    description: description.value,
    type: 'AboutPage',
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
  liftagFAQPage(faqs.value),
])

// Sections are positional in the copy files. The page tells the company's story
// first and keeps the reference material (facts, citing) for the end.
const sections = computed(() => {
  const [facts, ship, where, cite, audience] = copy.value.sections
  return { facts: facts!, ship: ship!, where: where!, cite: cite!, audience: audience! }
})

// One screen per "What we ship" paragraph: the logger, then the tag on a machine.
const screens = computed(() => locale.value === 'sk'
  ? [
      { name: 'log-set', alt: 'Zápis série tlaku na lavičke v aplikácii LIFTAG' },
      { name: 'qr-scan', alt: 'Skenovanie QR nálepky LIFTAG na stroji v posilňovni' },
    ]
  : [
      { name: 'log-set', alt: 'Logging a barbell bench press set in the LIFTAG app' },
      { name: 'qr-scan', alt: 'Scanning a LIFTAG QR sticker on a gym machine' },
    ])
</script>

<template>
  <article class="about">
    <header class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <h1 class="display hero-title" v-html="title"></h1>
          <p class="hero-lead">{{ description }}</p>
          <div class="hero-actions">
            <a :href="href('/get')" class="btn-primary">{{ copy.actions.app }}</a>
            <a :href="href('/press')">{{ copy.actions.press }}</a>
            <a :href="href('/contact/support')">{{ copy.actions.contact }}</a>
          </div>
          <p class="hero-meta">{{ copy.eyebrow }}</p>
        </div>
        <img class="hero-mark" src="/logo-apple-touch.png" width="720" height="720" alt="" fetchpriority="high" />
      </div>
    </header>

    <section class="band chalk" aria-labelledby="about-ship">
      <div class="container ship">
        <h2 id="about-ship" class="display">{{ sections.ship.heading }}</h2>
        <div v-for="(paragraph, index) in sections.ship.paragraphs" :key="paragraph" class="ship-part">
          <p v-html="localizeHtml(paragraph)"></p>
          <img
            v-if="screens[index]"
            :src="`/assets/screens/${screens[index]!.name}-640.webp`"
            :srcset="`/assets/screens/${screens[index]!.name}-360.webp 360w, /assets/screens/${screens[index]!.name}-560.webp 560w, /assets/screens/${screens[index]!.name}.webp 800w`"
            sizes="(max-width: 760px) 92vw, 540px"
            width="800"
            height="1739"
            loading="lazy"
            decoding="async"
            :alt="screens[index]!.alt"
          />
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="about-audience">
      <div class="container">
        <h2 id="about-audience" class="display audience-title">{{ sections.audience.heading }}</h2>
        <p v-for="paragraph in sections.audience.paragraphs" :key="paragraph" v-html="localizeHtml(paragraph)"></p>
        <ul class="audience">
          <li v-for="bullet in sections.audience.bullets" :key="bullet" class="display" v-html="localizeHtml(bullet)"></li>
        </ul>
      </div>
    </section>

    <section class="band signal" aria-labelledby="about-where">
      <div class="container">
        <h2 id="about-where" class="display where-title">{{ sections.where.heading }}</h2>
        <div class="where">
          <p v-for="paragraph in sections.where.paragraphs" :key="paragraph" v-html="localizeHtml(paragraph)"></p>
        </div>
      </div>
    </section>

    <div class="container band record">
      <section v-for="section in [sections.facts, sections.cite]" :key="section.heading">
        <h2 class="display">{{ section.heading }}</h2>
        <p v-for="paragraph in section.paragraphs" :key="paragraph" v-html="localizeHtml(paragraph)"></p>
      </section>
    </div>

    <section class="questions" aria-labelledby="about-questions">
      <div class="container questions-grid">
        <h2 id="about-questions" class="display">{{ copy.faqHeading }}</h2>
        <div>
          <FaqAccordion :items="faqs" id-prefix="about-faq" />
          <p class="byline"><strong>{{ copy.writtenBy }}</strong> {{ copy.updated }}</p>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.about {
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

.band { padding-block: clamp(84px, 10vw, 156px); }

/* Copy arrives as HTML, so its links and emphasis are reached with :deep. */
.about p { margin: 0; color: var(--soft); overflow-wrap: anywhere; text-wrap: pretty; }
.about p + p { margin-top: 20px; }
.about :deep(strong) { color: var(--text); font-weight: 700; }
.about :deep(a:not(.btn-primary)) {
  color: var(--text);
  text-decoration: underline;
  text-decoration-color: var(--mark);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}
.about :deep(a:focus-visible) { outline: 2px solid var(--text); outline-offset: 4px; }

/* Hero: the name against the mark, both at full size. */
.hero { padding: calc(var(--liftag-nav-h) + clamp(40px, 5vw, 84px)) 0 clamp(64px, 7vw, 108px); }
.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 32px clamp(32px, 4vw, 64px);
  align-items: center;
}
.hero-copy { container-type: inline-size; }
.hero-title { font-size: 31cqi; line-height: 0.82; }
/* "O LIFTAG." is one line, so it is sized to hold together. */
.about .hero-title:lang(sk) { font-size: 24.5cqi; line-height: 0.82; white-space: nowrap; }
.about .hero-lead {
  max-width: 31em;
  margin-top: clamp(28px, 3vw, 44px);
  color: var(--text);
  font-size: clamp(19px, 1.75vw, 23px);
  line-height: 1.5;
}
.hero-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 30px; margin-top: 32px; }
.hero-actions a:not(.btn-primary) { padding-block: 6px; font-size: 16px; font-weight: 600; }
.about .hero-meta { margin-top: 36px; font-size: 15px; font-weight: 600; }
.hero-mark { width: 108%; height: auto; }

/* What we ship: heading and logger on the left, the tag beside them from the top. */
.ship {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: auto 1fr;
  gap: 40px clamp(40px, 8vw, 128px);
}
.ship h2 { font-size: clamp(58px, 9vw, 132px); line-height: 0.88; }
.ship h2:lang(sk) { font-size: clamp(50px, 7.2vw, 108px); line-height: 1.02; }
.ship-part { display: flex; flex-direction: column; gap: 36px; }
.ship-part p { font-size: clamp(18px, 1.6vw, 21px); }
.ship-part img {
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1.47;
  border-radius: 28px;
  object-fit: cover;
  object-position: top;
}
.ship-part:last-child { grid-area: 1 / 2 / 3 / 3; }
.ship-part:last-child img { order: -1; }

/* Who this is for: the statements are the section. */
.audience-title { font-size: clamp(28px, 2.6vw, 36px); }
.audience { margin: clamp(28px, 3vw, 44px) 0 0; padding: 0; border-top: 3px solid var(--text); list-style: none; }
.audience li {
  padding: clamp(24px, 3vw, 44px) 0 clamp(26px, 3.2vw, 48px);
  border-bottom: 1px solid var(--line);
  font-size: clamp(38px, 6vw, 84px);
  text-wrap: pretty;
}
.about .audience :deep(a) {
  color: var(--liftag-primary);
  text-decoration-thickness: 0.045em;
  text-underline-offset: 0.1em;
}

/* Where we are */
.where-title { font-size: clamp(64px, 14.2vw, 210px); line-height: 0.86; }
.where-title:lang(sk) { line-height: 1; }
.where {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px clamp(40px, 8vw, 128px);
  margin-top: clamp(40px, 4.6vw, 68px);
  padding-top: 28px;
  border-top: 3px solid var(--text);
  font-size: clamp(19px, 1.75vw, 23px);
  line-height: 1.5;
}
.about .where p { margin: 0; }

/* Facts and citing: reference copy, set as reference copy. */
.record {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 72px clamp(40px, 8vw, 128px);
}
.record section { padding-top: 24px; border-top: 3px solid var(--text); }
.record h2 { margin-bottom: 28px; font-size: clamp(38px, 4.4vw, 62px); }

/* Questions */
.questions { padding-bottom: clamp(84px, 10vw, 156px); }
.questions-grid {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 48px clamp(40px, 7vw, 112px);
}
.questions h2 {
  position: sticky;
  top: calc(var(--liftag-nav-h) + 40px);
  align-self: start;
  font-size: clamp(46px, 4.7vw, 66px);
}
.about .byline { margin-top: 40px; font-size: 16px; }

@media (hover: hover) {
  .about :deep(p a:not(.btn-primary):hover),
  .hero-actions a:not(.btn-primary):hover { text-decoration-thickness: 3px; }
  .about .audience :deep(a:hover) { text-decoration-thickness: 0.1em; }
}

@media (max-width: 900px) {
  .hero-grid,
  .record,
  .questions-grid { grid-template-columns: minmax(0, 1fr); }
  .hero-mark { order: -1; width: 128px; }
  .questions h2 { position: static; }
}

@media (max-width: 760px) {
  .about { font-size: 17px; }
  .ship,
  .where { grid-template-columns: minmax(0, 1fr); }
  .ship { gap: 56px; }
  .ship-part { gap: 28px; }
  .ship-part:last-child { grid-area: auto; }
  .ship-part:last-child img { order: 0; }
}

@media (max-width: 620px) {
  .hero-actions .btn-primary { width: 100%; text-align: center; }
}
</style>
