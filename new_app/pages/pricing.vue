<script setup lang="ts">
import { en, sk } from '~/i18n/messages/pricing'
import { en as pricingEn, sk as pricingSk } from '~/content/pricing'
import { en as pricingMetaEn, sk as pricingMetaSk } from '~/i18n/messages/appPricing'
import { fitStack } from '~/lib/training/fit'
const { t } = useI18n({ useScope: 'local', messages: { en: { ...en, appPricing: pricingMetaEn }, sk: { ...sk, appPricing: pricingMetaSk } } })
const { locale, href } = useSiteLocale()
const pricingCopy = computed(() => locale.value === 'sk' ? pricingSk : pricingEn)
const checkedLabel = computed(() => new Intl.DateTimeFormat(locale.value === 'sk' ? 'sk-SK' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${PRICING_CHECKED_ON}T00:00:00Z`)))
const withChecked = (copy: string) => copy.replaceAll('{checked}', checkedLabel.value)
const title = computed(() => t('pricing.title'))
const description = computed(() => t('pricing.description'))

const path = '/pricing'
const datePublished = PRICING_CHECKED_ON

useLiftagSeo(() => ({
  title: t('pricing.seoTitle'),
  description: description.value,
  path,
}))

// Auto-imported utils are resolved against the script scope, so anything the
// template renders is aliased here rather than referenced directly.
const updatedEyebrow = computed(() => t('appPricing.updated', { date: checkedLabel.value }))

const comparisonRows = computed(() => [liftagPricing, hevyPricing, strongPricing].map(app => ({
  name: app.name,
  freeTier: pricingCopy.value.comparison[app.name as keyof typeof pricingCopy.value.comparison]?.freeTier ?? app.freeTier,
  paidTier: pricingCopy.value.comparison[app.name as keyof typeof pricingCopy.value.comparison]?.paidTier ?? app.paidTier,
  price: priceCell(app, locale.value),
  sourceLabel: localizedAppPricing(app, locale.value).sourceLabel,
  sourceUrl: app.sourceUrl,
})))

const sourceLinks = computed(() => [hevyPricing, strongPricing].map(app => ({
  label: localizedAppPricing(app, locale.value).sourceLabel, href: app.sourceUrl,
})))

const ownStoreLinks = [
  { label: 'App Store', href: LIFTAG_APP_STORE_URL },
  { label: 'Google Play', href: LIFTAG_PLAY_STORE_URL },
]

const facts = computed(() => pricingCopy.value.facts.map(fact => ({ term: fact.term, value: withChecked(fact.value) })))
const included = computed(() => pricingCopy.value.included)
const faqs = computed(() => pricingCopy.value.faqs.map(faq => ({ question: faq.question, answer: withChecked(faq.answer) })))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagWebPage({
    path: href(path),
    name: t('appPricing.pricingName'),
    description: description.value,
    aboutId: APP_ID,
  }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: t('appPricing.pricingCrumb'), path: href(path) },
  ]),
  liftagArticle({
    headline: t('appPricing.pricingHeadline'),
    description: description.value,
    path: href(path),
    datePublished,
  }),
  liftagFAQPage(faqs.value),
])

// The accent word is the page's headline number, so it is set to the exact width
// of the column in both languages: wide on desktop, tall and narrow on a phone.
const heading = computed(() => {
  const [lead = '', word = ''] = title.value.split(/<span class="lime">|<\/span>/)
  const wide = fitStack([word], { maxSize: 0.32 })[0]!
  const tall = fitStack([word], { maxSize: 0.5 })[0]!
  return {
    lead: lead.trim(),
    word,
    style: {
      '--wide-size': `${(wide.size * 100).toFixed(3)}cqi`,
      '--wide-wdth': wide.width,
      '--wide-scale': wide.scale,
      '--wide-inset': `${wide.inset.toFixed(4)}em`,
      '--tall-size': `${(tall.size * 100).toFixed(3)}cqi`,
      '--tall-wdth': tall.width,
      '--tall-scale': tall.scale,
      '--tall-inset': `${tall.inset.toFixed(4)}em`,
    },
  }
})

const media = computed(() => locale.value === 'sk'
  ? {
      phoneAlt: 'Zápis série tlaku na lavičke v aplikácii LIFTAG',
      sticker: '/assets/training/sticker-sk.png',
      stickerAlt: 'QR nálepka LIFTAG na stroj na sťahovanie kladky',
    }
  : {
      phoneAlt: 'Logging a barbell bench press set in the LIFTAG app',
      sticker: '/assets/training/sticker.png',
      stickerAlt: 'LIFTAG QR sticker for a lat pulldown machine',
    })
</script>

<template>
  <article class="pricing">
    <header class="hero">
      <div class="container">
        <h1 class="display hero-title">
          <span class="hero-title-lead">{{ heading.lead }}</span>{{ ' ' }}
          <span class="hero-title-word" :style="heading.style">{{ heading.word }}</span>
        </h1>
        <div class="hero-foot">
          <p class="hero-meta">{{ t('pricing.eyebrow') }} · {{ updatedEyebrow }}</p>
          <p class="hero-lead">{{ description }}</p>
          <div class="hero-actions">
            <a :href="href('/get')" class="btn-primary">{{ t('pricing.get') }}</a>
            <a :href="href('/for-gyms')">{{ t('pricing.gyms') }}</a>
          </div>
        </div>
      </div>
    </header>

    <section class="band chalk" aria-labelledby="pricing-facts">
      <div class="container split">
        <div class="split-head">
          <h2 id="pricing-facts" class="display">{{ t('pricing.facts') }}</h2>
          <p>{{ pricingCopy.factsLead }}</p>
        </div>
        <!-- Term and value rows, so a reader or an assistant can lift one row verbatim. -->
        <dl class="facts">
          <div v-for="fact in facts" :key="fact.term" class="fact">
            <dt>{{ fact.term }}</dt>
            <dd :class="{ 'is-short': fact.value.length <= 24 }">{{ fact.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="band free" aria-labelledby="pricing-free">
      <div class="container free-grid">
        <div class="free-copy">
          <h2 id="pricing-free" class="display">{{ t('pricing.freeIncludes') }}</h2>
          <p class="lead">{{ pricingCopy.includedLead }}</p>
          <ul class="free-list">
            <li v-for="item in included" :key="item">{{ item }}</li>
          </ul>
          <p>{{ pricingCopy.includedTail }}</p>
          <p><a :href="href('/qr-nfc-gym-tags')">{{ t('pricing.tagsLink') }}</a> · <a :href="href('/exercises')">{{ t('pricing.exercisesLink') }}</a>.</p>
        </div>
        <div class="free-phone">
          <img
            src="/assets/screens/log-set-560.webp"
            srcset="/assets/screens/log-set-360.webp 360w, /assets/screens/log-set-560.webp 560w, /assets/screens/log-set-640.webp 640w"
            sizes="(max-width: 900px) 320px, 400px"
            width="640"
            height="1391"
            loading="lazy"
            decoding="async"
            :alt="media.phoneAlt"
          />
        </div>
      </div>
    </section>

    <section class="band signal" aria-labelledby="pricing-unsaid">
      <div class="container">
        <h2 id="pricing-unsaid" class="display unsaid-title">{{ t('pricing.willNot') }}</h2>
        <div class="unsaid-grid">
          <p>{{ pricingCopy.willNotLead }}</p>
          <ul class="unsaid-list">
            <li v-for="item in pricingCopy.willNot" :key="item">{{ item }}</li>
          </ul>
          <p class="unsaid-tail">{{ pricingCopy.willNotTail }}</p>
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="pricing-compare">
      <div class="container">
        <div class="compare-head">
          <h2 id="pricing-compare" class="display">{{ t('pricing.compare') }}</h2>
          <p>{{ withChecked(pricingCopy.compareLead) }}</p>
        </div>
        <!-- tabindex keeps the narrow-screen horizontal scroll reachable from the keyboard. -->
        <div class="table-wrap" role="region" tabindex="0" :aria-label="pricingCopy.tableLabel">
          <table>
            <thead>
              <tr>
                <th scope="col">{{ pricingCopy.columns.app }}</th>
                <th scope="col">{{ pricingCopy.columns.free }}</th>
                <th scope="col">{{ pricingCopy.columns.paid }}</th>
                <th scope="col">{{ pricingCopy.columns.price }}</th>
                <th scope="col">{{ pricingCopy.columns.source }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="app in comparisonRows" :key="app.name" :class="{ 'row-self': app.name === 'LIFTAG' }">
                <th scope="row">{{ app.name }}</th>
                <td>{{ app.freeTier }}</td>
                <td>{{ app.paidTier }}</td>
                <td class="price">{{ app.price }}</td>
                <td>
                  <a :href="app.sourceUrl" rel="nofollow noopener" target="_blank">{{ app.sourceLabel }}</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="compare-foot">
          <p>{{ pricingCopy.compareTail }}</p>
          <p><a :href="href('/alternatives/hevy')">{{ t('pricing.hevyLink') }}</a> · <a :href="href('/vs/strong')">{{ t('pricing.strongLink') }}</a> · <a :href="href('/best-workout-tracking-app')">{{ t('pricing.matrixLink') }}</a>.</p>
        </div>
      </div>
    </section>

    <section class="band chalk" aria-labelledby="pricing-gyms">
      <div class="container gyms-grid">
        <h2 id="pricing-gyms" class="display">{{ pricingCopy.gymsHeading }}</h2>
        <div class="gyms-copy">
          <p>{{ pricingCopy.gymsBody }} <a :href="href('/journal/gym-nfc-rollout')">{{ t('pricing.rolloutLink') }}</a> · <a :href="href('/best-gym-qr-nfc-app')">{{ t('pricing.gymAppLink') }}</a>.</p>
          <p>{{ pricingCopy.trainersBody }} <a :href="href('/become-a-coach')">{{ t('pricing.becomeCoach') }}</a>.</p>
        </div>
        <img
          class="gyms-sticker"
          :src="media.sticker"
          width="827"
          height="874"
          loading="lazy"
          decoding="async"
          :alt="media.stickerAlt"
        />
      </div>
    </section>

    <section class="band" aria-labelledby="pricing-questions">
      <div class="container split">
        <h2 id="pricing-questions" class="display split-head">{{ t('pricing.faq') }}</h2>
        <FaqAccordion :items="faqs" id-prefix="pricing-faq" />
      </div>
    </section>

    <section class="sources" aria-labelledby="pricing-sources">
      <div class="container split">
        <h2 id="pricing-sources">{{ t('pricing.sources') }}</h2>
        <div>
          <p>
            {{ withChecked(pricingCopy.sourcesLead) }}
            <template v-for="(source, index) in sourceLinks" :key="source.href"><a :href="source.href" rel="nofollow noopener" target="_blank">{{ source.label }}</a>{{ index < sourceLinks.length - 1 ? ', ' : '. ' }}</template>
            {{ t('pricing.ourSources') }}
            <template v-for="(store, index) in ownStoreLinks" :key="store.href"><a :href="store.href" rel="nofollow noopener" target="_blank">{{ store.label }}</a>{{ index < ownStoreLinks.length - 1 ? ', ' : '.' }}</template>
          </p>
          <p>{{ pricingCopy.sourcesTail }}</p>
        </div>
      </div>
    </section>
  </article>
</template>

<style scoped>
.pricing {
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
.band h2 { font-size: clamp(46px, 6.2vw, 88px); }
.band .split h2 { font-size: clamp(46px, 4.7vw, 66px); }

.pricing p { margin: 0; color: var(--soft); text-wrap: pretty; }
.pricing p + p { margin-top: 18px; }
.pricing ul { margin: 0; padding: 0; list-style: none; }

.pricing a:not(.btn-primary) {
  color: var(--text);
  text-decoration: underline;
  text-decoration-color: var(--mark);
  text-decoration-thickness: 1px;
  text-underline-offset: 0.24em;
}
.pricing a:focus-visible,
.table-wrap:focus-visible {
  outline: 2px solid var(--text);
  outline-offset: 4px;
}

.split {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 48px clamp(40px, 7vw, 112px);
}
.split-head {
  position: sticky;
  top: calc(var(--liftag-nav-h) + 40px);
  align-self: start;
}
.split-head p { max-width: 26em; margin-top: 24px; }

/* Hero */
.hero { padding: calc(var(--liftag-nav-h) + clamp(36px, 5vw, 76px)) 0 clamp(56px, 6vw, 92px); }
.hero-title { container-type: inline-size; }
.hero-title span { display: block; line-height: 1; letter-spacing: 0; }
.hero-title-lead { font-size: clamp(32px, 6.6cqi, 80px); }
.hero-title .hero-title-word {
  margin-left: var(--wide-inset);
  --fit-scale: var(--wide-scale);
  color: var(--liftag-primary);
  font-size: var(--wide-size);
  font-kerning: none;
  font-variation-settings: 'wdth' var(--wide-wdth);
  line-height: 0.8;
  white-space: nowrap;
}
.hero-foot {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) auto;
  gap: 24px clamp(32px, 5vw, 72px);
  align-items: start;
  margin-top: clamp(28px, 3vw, 44px);
}
.pricing .hero-foot p { margin: 0; }
.hero-meta { font-size: 15px; font-weight: 600; }
.pricing .hero-lead { color: var(--text); font-size: clamp(19px, 1.75vw, 23px); line-height: 1.5; }
.hero-actions { display: flex; flex-direction: column; align-items: center; gap: 18px; }
.hero-actions a { text-align: center; }
.hero-actions a:not(.btn-primary) { padding-block: 6px; font-size: 16px; font-weight: 600; }

/* Fact sheet */
.facts { margin: 0; border-top: 3px solid var(--text); }
.fact {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 6px 32px;
  align-items: baseline;
  padding: 18px 0;
  border-bottom: 1px solid var(--line);
}
.fact dt { font-weight: 600; line-height: 1.35; }
.fact dd { margin: 0; line-height: 1.5; }
.fact dd.is-short {
  font-family: var(--liftag-font-display);
  font-size: clamp(30px, 3.2vw, 44px);
  font-stretch: 76%;
  font-weight: 900;
  line-height: 1.08;
}

/* What free includes: the phone stands on the band below, cut off at its edge. */
.free { padding-bottom: 0; }
.free-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 64px clamp(48px, 8vw, 128px);
}
.free-copy { padding-bottom: clamp(84px, 10vw, 156px); }
.free-copy h2 { max-width: 8em; }
.pricing .lead { max-width: 34em; margin-top: 28px; }
.pricing .free-list { margin: 40px 0; border-top: 1px solid var(--line); }
.free-list li {
  padding: 16px 0;
  border-bottom: 1px solid var(--line);
  font-size: clamp(18px, 1.55vw, 20px);
  line-height: 1.4;
}
.free-phone {
  align-self: end;
  aspect-ratio: 10 / 17;
  overflow: hidden;
  padding: 9px 9px 0;
  border: 2px solid color-mix(in srgb, var(--liftag-chalk) 42%, transparent);
  border-bottom: 0;
  border-radius: 52px 52px 0 0;
}
.free-phone img { width: 100%; height: auto; border-radius: 42px 42px 0 0; }

/* What we will not tell you */
.signal .unsaid-title { max-width: 9em; font-size: clamp(52px, 10.4vw, 152px); line-height: 0.88; }
.signal .unsaid-title:lang(sk) { line-height: 1.02; }
.unsaid-grid {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  grid-template-rows: auto 1fr;
  gap: 40px clamp(40px, 7vw, 112px);
  margin-top: clamp(44px, 5vw, 76px);
}
.unsaid-list { grid-area: 1 / 2 / 3 / 3; border-top: 3px solid var(--text); }
.unsaid-list li {
  padding: 24px 0 28px;
  border-bottom: 1px solid var(--line);
  font-size: clamp(24px, 2.7vw, 36px);
  font-weight: 650;
  letter-spacing: -0.015em;
  line-height: 1.2;
  text-wrap: balance;
}
.pricing .unsaid-tail { align-self: end; margin: 0; }

/* Comparison */
.compare-head {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 28px clamp(40px, 7vw, 112px);
  align-items: end;
}
.table-wrap { margin-top: clamp(40px, 4vw, 60px); overflow-x: auto; }
table { width: 100%; min-width: 860px; border-collapse: separate; border-spacing: 0; line-height: 1.45; }
th, td { padding: 26px 28px 26px 0; border-bottom: 1px solid var(--line); text-align: left; vertical-align: top; }
td { color: var(--soft); font-size: 17px; }
thead th { padding-block: 0 14px; border-bottom: 3px solid var(--text); font-size: 15px; font-weight: 600; }
tbody th {
  font-family: var(--liftag-font-display);
  font-size: clamp(32px, 3.4vw, 46px);
  font-stretch: 76%;
  font-weight: 900;
  line-height: 0.9;
}
.price { color: var(--text); font-weight: 600; }
.row-self th { color: var(--liftag-primary); }
.row-self td { color: var(--text); }
.compare-foot { max-width: 44em; margin-top: 32px; }

/* Gyms and trainers */
.gyms-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 4fr);
  gap: 36px clamp(48px, 8vw, 128px);
  align-items: start;
}
.gyms-copy { grid-column: 1; }
.pricing .gyms-copy p + p { margin-top: 28px; padding-top: 28px; border-top: 1px solid var(--line); }
/* The artwork's corners are baked white; the radius trims them to the sticker's own shape. */
.gyms-sticker { grid-area: 1 / 2 / 3 / 3; width: 100%; height: auto; border-radius: 12.4% / 11.7%; }

/* Sources */
.sources { padding-bottom: clamp(72px, 8vw, 120px); font-size: 16px; }
.sources h2 { margin: 0; font-size: 18px; font-weight: 600; line-height: 1.5; }

@media (hover: hover) {
  .pricing a:not(.btn-primary):hover { text-decoration-thickness: 3px; }
}

@media (max-width: 900px) {
  .split,
  .free-grid,
  .unsaid-grid,
  .compare-head,
  .gyms-grid { grid-template-columns: minmax(0, 1fr); }
  .split-head { position: static; }
  .hero-foot { grid-template-columns: minmax(0, 1fr); }
  .hero-actions { flex-flow: row wrap; gap: 14px 28px; margin-top: 8px; }
  .free-copy { padding-bottom: 0; }
  .free-phone { width: min(100%, 340px); aspect-ratio: 10 / 13; justify-self: center; }
  .unsaid-list,
  .gyms-sticker { grid-area: auto; }
  .gyms-sticker { width: min(100%, 320px); }
  tbody th { position: sticky; left: 0; padding-right: 20px; background: var(--liftag-ink); }
}

@media (max-width: 620px) {
  .pricing { font-size: 17px; }
  .hero-title .hero-title-word {
    margin-left: var(--tall-inset);
    --fit-scale: var(--tall-scale);
    font-size: var(--tall-size);
    font-variation-settings: 'wdth' var(--tall-wdth);
  }
  .hero-actions { flex-direction: column; align-items: stretch; }
  .fact { grid-template-columns: minmax(0, 1fr); }
}

/* Last, so the narrow start also wins over the phone sizing above. */
@media (prefers-reduced-motion: no-preference) {
  .hero-title .hero-title-word { transition: font-variation-settings 1.1s var(--ease-out-expo) 120ms; }
  @starting-style {
    .hero-title .hero-title-word { font-variation-settings: 'wdth' 50; }
  }
}
</style>
