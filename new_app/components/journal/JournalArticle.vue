<script setup lang="ts">
import { localizeContentLinks } from '~/utils/localizeContentLinks'
import { en as journalEn, sk as journalSk } from '~/content/journal'
import type { JournalArticle } from '~/content/journal/types'
import { en, sk } from '~/i18n/messages/journal'

const props = defineProps<{ article: JournalArticle }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()
const updated = computed(() =>
  new Intl.DateTimeFormat(locale.value, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${props.article.dateUpdated}-01T00:00:00Z`)),
)

/* The thing each article is about, from assets the site already ships.
   An article without an entry simply gets the type-only header. */
const FIGURES: Record<string, ['screen' | 'lifter' | 'floor' | 'kit' | 'tag', string]> = {
  'what-workout-logs-reveal': ['screen', 'chest-progression'],
  'why-workout-logging-habits-fade': ['screen', 'history'],
  'can-ai-understand-workout-history': ['screen', 'progression'],
  'fitbod-1rm-formula': ['screen', 'bench-progress'],
  'what-is-rpe-lifting': ['screen', 'log-set'],
  'how-to-track-workouts': ['screen', 'active-session'],
  'best-workout-logger': ['screen', 'log-set'],
  'workout-logger': ['screen', 'active-session'],
  'best-free-workout-tracker': ['screen', 'workout'],
  'strong-vs-hevy-vs-liftag': ['screen', 'log-set'],
  'qr-nfc-gym-tracking': ['screen', 'qr-scan'],
  'weekly-set-distribution': ['lifter', 'squat'],
  'velocity-based-hypertrophy-training': ['lifter', 'bench-press'],
  'can-ai-check-exercise-form': ['lifter', 'lunge'],
  'can-wearables-auto-log-workouts': ['lifter', 'triceps'],
  'best-workout-app-for-powerlifting': ['lifter', 'deadlift'],
  'progressive-overload': ['kit', 'lift'],
  'nfc-tags-for-gym-equipment': ['tag', 'sticker'],
  'gym-nfc-rollout': ['floor', 'training-floor'],
}

const figure = computed(() => {
  const [kind, name] = FIGURES[props.article.slug] ?? []
  if (!kind || !name) return undefined
  const suffix = locale.value === 'sk' ? '-sk' : ''
  const image = {
    screen: {
      src: `/assets/screens/${name}-560.webp`,
      srcset: [360, 560, 640].map(width => `/assets/screens/${name}-${width}.webp ${width}w`).join(', '),
      sizes: '(max-width: 900px) 260px, 320px',
      width: 800,
      height: 1739,
    },
    lifter: { src: `/assets/img/${name}.webp`, width: 600, height: 335 },
    floor: { src: `/assets/gym3d/map/gyms/${name}.webp`, width: 933, height: 1000 },
    kit: { src: `/assets/training/${name}${suffix}.webp`, width: 1440, height: 1200 },
    tag: { src: `/assets/training/${name}${suffix}.png`, width: 827, height: 874 },
  }[kind]
  return { kind, image }
})

const titleSize = computed(() => {
  const { length } = props.article.titleText
  return length > 44 ? 'is-long' : length > 30 ? 'is-medium' : ''
})

/* Numbered rather than slugged ids: both languages keep the same section order,
   so a #section-3 link survives switching language. */
const body = computed(() => {
  const headings: { id: string, html: string }[] = []
  const html = localizeContentLinks(props.article.body, href)
    .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, heading: string) => {
      const id = `section-${headings.length + 1}`
      headings.push({ id, html: heading })
      return `<h2 id="${id}" class="display">${heading}</h2>`
    })
    .replaceAll('<div class="guide-table-wrap"', '<div class="guide-table-wrap" tabindex="0"')
  return { html, headings }
})
const contents = computed(() => [
  ...body.value.headings,
  ...(props.article.picks?.length ? [{ id: 'picks', html: t('journal.picksHeading') }] : []),
  { id: 'questions', html: t('journal.questions') },
])

const root = useTemplateRef<HTMLElement>('root')
const currentId = ref('')
let observer: IntersectionObserver | undefined
function followSections() {
  observer?.disconnect()
  observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (isIntersecting) currentId.value = target.querySelector('h2')?.id ?? ''
    }
  }, { rootMargin: '-24% 0px -75%' })
  for (const heading of root.value?.querySelectorAll('section > h2[id]') ?? []) observer.observe(heading.parentElement!)
}
onMounted(followSections)
watch(body, followSections, { flush: 'post' })
onBeforeUnmount(() => observer?.disconnect())

const relatedArticles = computed(() => {
  const articles = locale.value === 'sk' ? journalSk : journalEn
  const candidates = articles.filter(article => article.href !== props.article.path)
  const sameTopic = candidates.filter(article => article.eyebrow === props.article.category)
  const ordered = [...sameTopic, ...candidates]

  return ordered.filter(
    (article, index) => ordered.findIndex(candidate => candidate.href === article.href) === index,
  ).slice(0, 3)
})
</script>

<template>
  <article ref="root" class="guide">
    <header class="guide-hero">
      <div class="container guide-hero-grid" :class="{ 'has-figure': figure }">
        <p class="guide-meta">
          <a :href="href('/journal')">{{ t('journal.label') }}</a>
          · {{ article.category }} ·
          <time :datetime="article.dateUpdated">{{ t('journal.updated', { date: updated }) }}</time>
        </p>
        <h1 class="display guide-title" :class="titleSize" v-html="article.titleHtml" />
        <div class="guide-intro">
          <p class="guide-lead">{{ article.description }}</p>
          <div class="guide-actions">
            <a :href="href(article.ctaPath)" class="btn-primary">{{ article.ctaLabel }}</a>
            <a :href="href(article.secondaryPath)" class="btn-ghost"><HoloPill />{{ article.secondaryLabel }}</a>
          </div>
        </div>
        <div v-if="figure" class="guide-figure" :class="`is-${figure.kind}`" aria-hidden="true">
          <img v-bind="figure.image" alt="" decoding="async">
        </div>
      </div>
    </header>

    <div class="sheet">
      <div class="container sheet-grid">
        <aside class="answer" :aria-label="t('journal.quickAnswer')">
          <p class="answer-label"><mark>{{ t('journal.quickAnswer') }}</mark></p>
          <div>
            <h2 class="display">{{ article.faqs[0]?.question }}</h2>
            <p>{{ article.faqs[0]?.answer }}</p>
          </div>
        </aside>

        <nav class="contents" :aria-label="article.titleText">
          <ol>
            <li v-for="heading in contents" :key="heading.id">
              <a :href="`#${heading.id}`" :aria-current="currentId === heading.id ? 'location' : undefined">
                <span v-html="heading.html" />
              </a>
            </li>
          </ol>
        </nav>

        <div class="prose">
          <div v-html="body.html" />

          <section v-if="article.picks?.length">
            <h2 id="picks" class="display">{{ t('journal.picksHeading') }}</h2>
            <article v-for="pick in article.picks" :key="pick.name" class="pick">
              <h3 class="display"><mark v-if="pick.name === 'LIFTAG'">{{ pick.name }}</mark><template v-else>{{ pick.name }}</template></h3>
              <p class="pick-blurb">{{ pick.blurb }}</p>
              <div>
                <h4>{{ t('journal.pickStrengths') }}</h4>
                <ul>
                  <li v-for="item in pick.strengths" :key="item">{{ item }}</li>
                </ul>
              </div>
              <div>
                <h4>{{ t('journal.pickCaveats') }}</h4>
                <ul>
                  <li v-for="item in pick.caveats" :key="item">{{ item }}</li>
                </ul>
              </div>
            </article>
          </section>

          <footer class="sign-off">
            <p>{{ t('journal.writtenBy') }}</p>
            <p>{{ t('journal.authorNote') }}</p>
          </footer>
        </div>
      </div>
    </div>

    <div class="container after">
      <section class="after-row">
        <h2 id="questions" class="display">{{ t('journal.questions') }}</h2>
        <FaqAccordion :items="article.faqs" :id-prefix="`${article.slug}-faq`" />
      </section>

      <section v-if="relatedArticles.length" class="after-row" :aria-label="t('journal.relatedHeading')">
        <h2 class="display">{{ t('journal.relatedHeading') }}</h2>
        <ul class="related">
          <li v-for="related in relatedArticles" :key="related.href">
            <h3><a :href="href(related.href)">{{ related.title }}</a></h3>
            <p>{{ related.body }}</p>
            <p v-if="related.eyebrow !== article.category" class="related-kind">{{ related.eyebrow }}</p>
          </li>
        </ul>
      </section>

      <a class="back" :href="href('/journal')">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12H3m8-8-8 8 8 8" /></svg>
        {{ t('journal.backToJournal') }}
      </a>
    </div>
  </article>
</template>

<style scoped>
.guide {
  --muted: color-mix(in oklab, var(--liftag-chalk) 76%, var(--liftag-ink));
  --rail: clamp(210px, 21vw, 290px);
  --gap: clamp(40px, 6vw, 104px);
  overflow-x: clip;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}
p, ul, ol, h3, h4 { margin: 0; }
mark {
  padding: .04em .22em;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

/* ── Opening ── */
.guide-hero {
  /* Isolated with its own ground: the studio shots blend into it, and the tag
     can hang over the top edge of the sheet. */
  isolation: isolate;
  background: var(--liftag-ink);
  padding-top: calc(var(--liftag-nav-h) + clamp(28px, 4vw, 56px));
}
.guide-hero-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: clamp(16px, 2vw, 32px); }
.guide-meta { grid-column: 1 / -1; color: var(--muted); font-size: 15px; font-weight: 600; line-height: 1.5; }
.guide-meta time { white-space: nowrap; }
.guide-meta a {
  position: relative;
  color: var(--liftag-chalk);
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
}
.guide-meta a::before { content: ''; position: absolute; inset: -12px -10px; }
.guide-title { grid-column: 1 / -1; margin-top: clamp(18px, 1.7vw, 26px); font-size: clamp(40px, 14vw, 150px); }
.guide-title.is-medium { font-size: clamp(38px, 11.5vw, 122px); }
.guide-title.is-long { font-size: clamp(36px, 10vw, 104px); }
.guide-intro { grid-column: 1 / 8; padding-block: clamp(28px, 3.2vw, 48px) clamp(56px, 6.5vw, 96px); }
.guide-lead { max-width: 54ch; font-size: clamp(18px, 1.6vw, 22px); line-height: 1.55; text-wrap: pretty; }
.guide-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: clamp(28px, 3vw, 40px); }

.guide-figure { grid-column: 8 / -1; align-self: end; justify-self: end; margin-top: clamp(28px, 3.2vw, 48px); }
.guide-figure img { width: 100%; height: auto; }
/* A phone standing in the page, cut by the edge of the sheet below it. */
.is-screen {
  width: min(100%, 322px);
  height: clamp(320px, 31vw, 440px);
  margin-right: clamp(0px, 5vw, 76px);
  overflow: hidden;
  border: 9px solid #000;
  border-bottom: 0;
  border-radius: 46px 46px 0 0;
  box-shadow: 0 0 0 1.5px color-mix(in oklab, var(--liftag-chalk) 34%, var(--liftag-ink));
}
/* Studio shots on pure black: lighten drops the backdrop into the page. */
.is-lifter {
  width: 126%;
  margin: 0 -13% 0 0;
  mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
  mix-blend-mode: lighten;
}
.is-floor { width: 100%; }
.is-floor img { aspect-ratio: 5 / 4; object-fit: cover; object-position: 50% 80%; }
.is-kit { width: 128%; margin: -12% -14% -6% 0; }
.is-tag {
  width: min(78%, 380px);
  margin: 0 8% clamp(-70px, -5vw, -40px) 0;
  overflow: hidden;
  border-radius: 10.4% / 9.8%;
  box-shadow: 0 1px 0 1px #ffffff2e, 0 26px 44px -18px #000000b3;
  transform: rotate(5deg);
}

/* ── The sheet: long-form reading happens on chalk, in ink ── */
.sheet {
  --muted: color-mix(in oklab, var(--liftag-ink) 72%, var(--liftag-chalk));
  --line: color-mix(in oklab, var(--liftag-ink) 20%, var(--liftag-chalk));
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}
.sheet-grid, .after-row { display: grid; grid-template-columns: var(--rail) minmax(0, 1fr); column-gap: var(--gap); }
.sheet-grid { padding-block: clamp(56px, 7vw, 104px); }
.sheet a:focus-visible, .sheet :deep(:focus-visible) { outline: 2px solid var(--liftag-ink); outline-offset: 4px; }

.answer {
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  padding-bottom: clamp(48px, 5.5vw, 80px);
  border-bottom: 3px solid;
}
.answer-label { font-size: 17px; font-weight: 700; line-height: 1.5; }
.answer h2 { max-width: 20em; font-size: clamp(30px, 3.6vw, 52px); }
.answer h2 + p { max-width: 58ch; margin-top: clamp(16px, 1.6vw, 24px); font-size: clamp(19px, 1.6vw, 22px); line-height: 1.55; text-wrap: pretty; }

.guide :deep(h2[id]) { scroll-margin-top: 28px; }
.contents { padding-top: clamp(48px, 5.5vw, 80px); }
.contents ol {
  position: sticky;
  top: calc(var(--liftag-nav-h) + 40px);
  max-height: calc(100vh - var(--liftag-nav-h) - 72px);
  overflow-y: auto;
  margin-left: -8px;
  padding: 0 0 0 8px;
  list-style: none;
}
.contents a { display: block; padding-block: 7px; color: var(--muted); font-size: 15px; line-height: 1.4; text-decoration: none; }
.contents a span { box-decoration-break: clone; -webkit-box-decoration-break: clone; }
.contents a[aria-current] { color: var(--liftag-ink); }
.contents a[aria-current] span { padding: .1em .3em; margin-left: -.3em; background: var(--liftag-primary); }

.prose { min-width: 0; padding-top: clamp(48px, 5.5vw, 80px); font-size: 18px; line-height: 1.68; }
.prose :deep(section + section), .prose > section { margin-top: clamp(52px, 5.4vw, 80px); }
.prose :deep(:is(h2, h3, p, ul, ol)) { max-width: 66ch; }
.prose :deep(h2) { margin: 0 0 .5em; font-size: clamp(32px, 3.4vw, 48px); max-width: 17em; }
.prose :deep(h3) { margin: 2em 0 .5em; font-size: 21px; font-weight: 700; line-height: 1.3; }
.prose :deep(p) { margin: 0; text-wrap: pretty; }
.prose :deep(p + p) { margin-top: 1.1em; }
.prose :deep(:is(ul, ol)) { margin: 1.1em 0; padding-left: 1.35em; }
.prose :deep(li + li) { margin-top: .55em; }
.prose :deep(li) { padding-left: .3em; }
.prose :deep(ul) { list-style: square; }
.prose :deep(ol > li::marker) { font-weight: 700; }
.prose :deep(strong) { font-weight: 700; }
.prose :deep(.lime) { padding: 0 .2em; background: var(--liftag-primary); color: inherit; }
.prose :deep(a) {
  color: inherit;
  overflow-wrap: anywhere;
  text-decoration-thickness: 1.5px;
  text-underline-offset: 3px;
}

.prose :deep(.guide-table-wrap) { overflow-x: auto; margin-top: 1.6em; }
.prose :deep(.guide-table) { width: 100%; min-width: 660px; border-collapse: collapse; font-size: 16px; line-height: 1.45; }
.prose :deep(.guide-table :is(th, td)) { padding: 14px 20px 14px 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
.prose :deep(.guide-table th) { font-weight: 700; }
.prose :deep(.guide-table thead th) { padding-top: 0; border-bottom: 3px solid; font-size: 15px; }

.pick {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(28px, 3.4vw, 52px);
  padding-block: clamp(26px, 2.6vw, 38px);
  border-top: 1px solid var(--line);
}
.pick:first-of-type { margin-top: 1.4em; border-top: 3px solid; }
.prose .pick h3 { grid-column: 1 / -1; margin: 0; font-size: clamp(30px, 2.9vw, 42px); font-weight: 900; line-height: 1; }
.prose .pick-blurb { grid-column: 1 / -1; margin-top: 10px; }
.pick h4 { margin-top: 20px; font-size: 16px; font-weight: 700; }
.prose .pick ul { margin: .5em 0 0; font-size: 16px; line-height: 1.55; }

.sign-off { max-width: 66ch; margin-top: clamp(52px, 5.4vw, 80px); padding-top: 22px; border-top: 1px solid var(--line); font-size: 16px; line-height: 1.6; }
.prose .sign-off p { margin: 0; }
.prose .sign-off p:first-child { font-weight: 700; }

/* ── After the read ── */
.after { display: grid; gap: clamp(72px, 8vw, 128px); padding-block: clamp(72px, 8vw, 128px); }
.after h2 { font-size: clamp(34px, 3.4vw, 48px); }
.related { padding: 0; border-top: 1px solid var(--liftag-rule); list-style: none; }
.related li {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
  gap: 8px clamp(24px, 3.4vw, 52px);
  padding-block: clamp(24px, 2.2vw, 32px);
  border-bottom: 1px solid var(--liftag-rule);
}
.related h3 { font-size: clamp(21px, 1.75vw, 25px); font-weight: 650; line-height: 1.24; text-wrap: balance; }
.related a { color: inherit; text-decoration: none; }
.related a::after { content: ''; position: absolute; inset: 0; }
.related a:focus-visible { outline: none; }
.related a:focus-visible::after { outline: 2px solid var(--liftag-primary); }
.related p { grid-column: 2; color: var(--muted); font-size: 16px; line-height: 1.6; text-wrap: pretty; }
.related .related-kind { grid-area: 2 / 1; font-size: 14px; font-weight: 600; }
.back {
  display: inline-flex;
  align-items: center;
  justify-self: start;
  gap: 14px;
  min-height: 44px;
  color: inherit;
  font-size: 18px;
  font-weight: 650;
  text-decoration: none;
}
.back svg { width: 24px; fill: none; stroke: currentColor; stroke-width: 2.2; }
.back:focus-visible { outline: 2px solid var(--liftag-primary); outline-offset: 6px; }

@media (hover: hover) and (pointer: fine) {
  .prose :deep(a:hover) { background: var(--liftag-primary); }
  .contents a:hover { color: var(--liftag-ink); }
  .related li:hover h3, .back:hover { color: var(--liftag-primary); }
}
@media (prefers-reduced-motion: no-preference) {
  .related h3, .back, .contents a { transition: color .25s; }
  .back svg { transition: transform .42s var(--ease-out-quint); }
  .back:is(:hover, :focus-visible) svg { transform: translateX(-6px); }
}

@media (max-width: 900px) {
  .guide-intro, .guide-figure { grid-column: 1 / -1; }
  .guide-intro { padding-bottom: 40px; }
  .guide-hero-grid:not(.has-figure) .guide-intro { padding-bottom: 64px; }
  .guide-figure { margin-top: 0; }
  .is-screen { width: 262px; height: 300px; margin-right: 0; justify-self: center; }
  .is-lifter { justify-self: center; width: min(116%, 600px); margin-inline: -8%; }
  .is-kit { justify-self: center; width: min(120%, 640px); margin: -6% -10%; }
  .is-tag { width: min(62%, 300px); margin-right: 4%; }

  .sheet-grid, .after-row { grid-template-columns: minmax(0, 1fr); }
  .answer { row-gap: 18px; }
  .contents { display: none; }
  .prose { font-size: 17.5px; }
  .prose :deep(.guide-table-wrap) { margin-right: calc(50% - 50vw); }
  .after-row { row-gap: 28px; }
}
@media (max-width: 620px) {
  .guide-actions { flex-direction: column; }
  .guide-actions a { width: 100%; text-align: center; }
  .pick, .related li { grid-template-columns: minmax(0, 1fr); }
  .related p, .related .related-kind { grid-area: auto; }
}
</style>
