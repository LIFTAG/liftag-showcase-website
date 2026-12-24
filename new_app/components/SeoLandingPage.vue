<script setup lang="ts">
import { en, sk } from '~/i18n/messages/comparisons'
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale, basePath } = useSiteLocale()
interface SeoMetric {
  value: string
  label: string
}

interface SeoSection {
  title: string
  body: string
}

interface SeoFaq {
  question: string
  answer: string
}

defineProps<{
  eyebrow: string
  title: string
  lead: string
  metrics: SeoMetric[]
  sections: SeoSection[]
  faqs: SeoFaq[]
  ctaLabel?: string
  ctaHref?: string
}>()

interface Campaign {
  /** Colour block behind the hero object. The bands below never repeat it straight away. */
  field: 'lime' | 'chalk' | 'steel'
  art: 'lift' | 'scan' | 'log' | 'machine'
  /** App screens for the three story bands. A band without screens shows the instruction still. */
  screens: string[][]
}

const campaigns: Record<string, Campaign> = {
  '/for-lifters': {
    field: 'lime',
    art: 'lift',
    screens: [['qr-scan'], ['log-set'], ['progression', 'history']],
  },
  '/for-gyms': {
    field: 'chalk',
    art: 'machine',
    screens: [['qr-scan'], [], ['explore-map', 'gym-detail']],
  },
  '/for-trainers': {
    field: 'steel',
    art: 'log',
    screens: [['workout'], ['progression'], ['trainer-discover', 'coach-profile']],
  },
  '/qr-nfc-gym-tags': {
    field: 'chalk',
    art: 'scan',
    screens: [['active-session'], ['qr-scan'], ['log-set', 'progression']],
  },
}
const campaign = campaigns[basePath.value.replace(/\/$/, '')] ??campaigns['/for-lifters']!
const tones = campaign.field === 'chalk' ? ['lime', 'ink', 'chalk'] : ['chalk', 'ink', 'lime']

const heroImage = computed(() => campaign.art === 'machine'
  ? '/assets/gym3d/leg-press-poster.webp'
  : `/assets/training/${campaign.art}${locale.value === 'sk' ? '-sk' : ''}.webp`)

function screenSrcset(name: string) {
  const base = `/assets/screens/${name}`
  return `${base}-360.webp 360w, ${base}-560.webp 560w, ${base}-640.webp 640w, ${base}.webp 800w`
}
</script>

<template>
  <div class="seo-page">
    <section class="seo-hero">
      <div class="container seo-copy">
        <p class="seo-eyebrow">{{ eyebrow }}</p>
        <h1 class="display seo-title" v-html="title"></h1>
        <p class="seo-lead">{{ lead }}</p>
        <div class="seo-actions">
          <a :href="href(ctaHref ?? '/#scan')" class="btn-primary">{{ ctaLabel ?? t('comparisons.seeFlow') }}</a>
          <a :href="href('/')" class="btn-ghost"><HoloPill />{{ t('comparisons.backToShowcase') }}</a>
        </div>
      </div>

      <div class="seo-stage" :data-tone="campaign.field">
        <div class="seo-stage-floor" aria-hidden="true">
          <div class="seo-art" :class="`seo-art--${campaign.art}`">
            <img
              class="seo-art-object"
              :src="heroImage"
              :width="campaign.art === 'machine' ? 900 : 1440"
              :height="campaign.art === 'machine' ? 900 : 1200"
              fetchpriority="high"
              alt=""
            />
            <img
              v-if="campaign.art === 'log'"
              class="seo-art-screen"
              src="/assets/screens/trainer-profile-560.webp"
              :srcset="screenSrcset('trainer-profile')"
              sizes="(max-width: 900px) 36vw, 18vw"
              width="800"
              height="1745"
              alt=""
            />
            <img
              v-if="campaign.art === 'machine'"
              class="seo-art-tag"
              src="/assets/gym3d/qr-sticker.webp"
              width="512"
              height="541"
              alt=""
            />
          </div>
        </div>
        <div class="seo-facts" role="group" :aria-label="t('comparisons.productFacts')">
          <dl>
            <div v-for="metric in metrics" :key="metric.label">
              <dt :class="{ 'is-symbol': !/[\p{L}\d]/u.test(metric.value) }">{{ metric.value }}</dt>
              <dd>{{ metric.label }}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>

    <section class="seo-content">
      <article
        v-for="(section, index) in sections"
        :key="section.title"
        class="seo-band"
        :class="`seo-band--${index % 3}`"
        :data-tone="tones[index % 3]"
      >
        <div class="container seo-band-grid">
          <div class="seo-band-copy">
            <h2 class="display">{{ section.title }}</h2>
            <p>{{ section.body }}</p>
          </div>
          <div class="seo-band-visual" aria-hidden="true">
            <img
              v-if="!campaign.screens[index % 3]?.length"
              class="seo-still"
              src="/assets/gym3d/bench-instruction.webp"
              width="1080"
              height="603"
              loading="lazy"
              decoding="async"
              alt=""
            />
            <div v-for="screen in campaign.screens[index % 3]" :key="screen" class="seo-device">
              <img
                :src="`/assets/screens/${screen}-560.webp`"
                :srcset="screenSrcset(screen)"
                sizes="(max-width: 900px) 280px, 380px"
                width="800"
                height="1739"
                loading="lazy"
                decoding="async"
                alt=""
              />
            </div>
          </div>
        </div>
      </article>
    </section>

    <div v-if="$slots.default" class="seo-extra">
      <slot />
    </div>

    <section class="seo-faq">
      <div class="container seo-faq-grid">
        <h2 class="display seo-faq-title" v-html="t('comparisons.commonQuestionsTitle')"></h2>
        <FaqAccordion :items="faqs" id-prefix="seo-faq" />
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Every colour block sets its own text, so copy inside only reads these. */
.seo-page,
[data-tone='ink'],
[data-tone='steel'] {
  --text: var(--liftag-chalk);
  --soft: color-mix(in srgb, var(--liftag-chalk) 78%, transparent);
  --line: var(--liftag-rule);
  --surface: var(--liftag-ink);
  color: var(--text);
}
[data-tone='steel'] { --surface: oklch(26% 0.012 210); }
[data-tone='chalk'],
[data-tone='lime'] {
  --text: var(--liftag-ink);
  --soft: color-mix(in srgb, var(--liftag-ink) 84%, transparent);
  --line: color-mix(in srgb, var(--liftag-ink) 26%, transparent);
  --surface: var(--liftag-chalk);
  color: var(--text);
}
[data-tone='lime'] { --soft: var(--liftag-ink); --surface: var(--liftag-primary); }

.seo-page {
  min-height: var(--liftag-stable-vh);
  overflow-x: clip;
  background: var(--surface);
}

/* The narrow cut of the display face needs its letters opened up a touch. */
.seo-page .display,
.seo-page .display:lang(sk) { font-stretch: 62%; letter-spacing: 0.006em; }

/* Hero: copy on ink, the object standing on a colour block and breaking out of its top edge. */
.seo-hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 48%;
  min-height: min(100svh, 980px);
}
.seo-copy {
  grid-area: 1 / 1 / 2 / 3;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  padding-top: calc(var(--liftag-nav-h) + 48px);
  padding-bottom: 64px;
}
.seo-copy > * { max-width: 48%; }
.seo-eyebrow {
  margin: 0 0 20px;
  color: var(--liftag-primary);
  font-size: 15px;
  font-weight: 650;
  line-height: 1.3;
}
.seo-title {
  font-size: clamp(54px, 7.4vw, 118px);
  line-height: 0.88;
}
.seo-title:lang(sk) { line-height: 1; }
.seo-lead {
  margin: clamp(24px, 2.2vw, 34px) 0 0;
  color: var(--soft);
  font-size: clamp(18px, 1.4vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}
.seo-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: clamp(28px, 2.6vw, 40px);
}
.seo-actions .btn-primary { display: inline-flex; align-items: center; justify-content: center; }

.seo-stage {
  grid-area: 1 / 2 / 2 / 3;
  position: relative;
  display: flex;
  flex-direction: column;
  margin-top: clamp(190px, 29svh, 290px);
}
.seo-stage::before {
  content: '';
  position: absolute;
  inset: 0;
  background: var(--surface);
}
.seo-stage-floor { position: relative; flex: 1; }
.seo-art {
  position: absolute;
  bottom: var(--drop);
  left: calc(50% - var(--size) / 2 + var(--shift, 0%));
  width: var(--size);
}
/* The height caps keep the object clear of the nav when the column gets wide. */
.seo-art--lift { --size: min(130%, 102svh, 960px); --drop: -9%; --shift: -1%; }
.seo-art--scan { --size: min(122%, 98svh, 930px); --drop: -4%; }
.seo-art--log { --size: min(118%, 94svh, 900px); --drop: -3%; }
.seo-art--machine { --size: min(102%, 78svh, 740px); --drop: -2%; }
.seo-art-object { width: 100%; height: auto; }
.seo-art--machine .seo-art-object { filter: contrast(1.3) brightness(0.86); }
/* The render's phone is blank, so a real client list sits in its glass at the same tilt. */
.seo-art-screen {
  position: absolute;
  top: 50%;
  left: 35%;
  width: 30%;
  height: auto;
  aspect-ratio: 310 / 653;
  border-radius: 15% / 7%;
  object-fit: cover;
  object-position: top;
  transform: translateY(-50%) rotate(0.092rad);
}
.seo-art-tag {
  position: absolute;
  right: 4%;
  bottom: 5%;
  width: 31%;
  height: auto;
  transform: rotate(7deg);
}

/* The facts sit under the object the way a catalogue captions a product shot. */
.seo-facts {
  position: relative;
  padding: 18px clamp(20px, 2.4vw, 36px) 22px;
  border-top: 1px solid var(--line);
}
.seo-facts dl {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin: 0;
}
.seo-facts dt {
  font-family: var(--liftag-font-display);
  font-size: 24px;
  font-stretch: 76%;
  font-weight: 900;
  line-height: 1.1;
}
/* The display face draws signs like ∞ far smaller than its letters. */
.seo-facts dt.is-symbol { font-family: var(--liftag-font-body); font-size: 38px; line-height: 0.695; }
.seo-facts dd { margin: 4px 0 0; color: var(--soft); font-size: 15px; line-height: 1.35; }

/* Story: three posters, each with its own crop of the real app. */
.seo-band { position: relative; overflow: clip; background: var(--surface); }
.seo-band-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  column-gap: clamp(40px, 6vw, 104px);
  min-height: clamp(580px, 50vw, 760px);
}
.seo-band-copy { align-self: center; padding-block: clamp(80px, 8vw, 128px); }
.seo-band h2 {
  font-size: clamp(48px, 7.2vw, 116px);
  line-height: 0.9;
}
.seo-band h2:lang(sk) { line-height: 1.02; }
.seo-band p {
  max-width: 30em;
  margin: clamp(22px, 2.4vw, 36px) 0 0;
  color: var(--soft);
  font-size: clamp(18px, 1.5vw, 22px);
  line-height: 1.5;
  text-wrap: pretty;
}
.seo-band-visual { position: relative; }
.seo-device {
  position: absolute;
  top: 88px;
  left: 50%;
  width: min(100%, 380px);
  margin-left: calc(min(100%, 380px) / -2);
  padding: 9px;
  border-radius: 54px;
  background: #050606;
}
.seo-band--1 .seo-device { box-shadow: 0 0 0 2px color-mix(in srgb, var(--liftag-chalk) 40%, transparent); }
.seo-device img { width: 100%; height: auto; border-radius: 45px; }

/* Second poster: mirrored, with the phone hanging from the top edge. */
.seo-band--1 .seo-band-grid { grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); }
.seo-band--1 .seo-band-copy { grid-column: 2; align-self: end; }
.seo-band--1 .seo-band-visual { grid-area: 1 / 1; }
.seo-band--1 .seo-device { top: auto; bottom: 88px; }
/* The still is lit on black, so lightening it into the ink leaves only the lifter. */
.seo-still {
  position: absolute;
  right: -8%;
  bottom: 0;
  width: auto;
  max-width: none;
  height: 88%;
  mix-blend-mode: lighten;
  mask-image: linear-gradient(to left, transparent, #000 14%);
}

/* Third poster: headline across the full width, two screens rising beside the copy. */
.seo-band--2 .seo-band-grid {
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  grid-template-rows: auto minmax(clamp(420px, 36vw, 540px), auto);
  row-gap: clamp(32px, 4vw, 60px);
  padding-top: clamp(80px, 8vw, 128px);
}
.seo-band--2 .seo-band-copy { display: contents; }
.seo-band--2 h2 { grid-column: 1 / -1; font-size: clamp(52px, 9.6vw, 156px); }
.seo-band--2 p { margin: 0; padding-bottom: clamp(64px, 7vw, 112px); }
.seo-band--2 .seo-device { top: 0; left: auto; right: 0; width: min(46%, 330px); margin: 0; padding: 8px; border-radius: 46px; }
.seo-band--2 .seo-device img { border-radius: 38px; }
.seo-band--2 .seo-device:first-child:not(:last-child) { top: 84px; right: calc(min(46%, 330px) + clamp(16px, 2.4vw, 36px)); }

/* Slot: shared type for whatever a page adds, including pages with their own older styles. */
.seo-extra { padding-block: clamp(84px, 9vw, 144px); }
.seo-extra :deep(.protocol) {
  margin: 0 0 20px;
  color: var(--liftag-primary);
  font-family: var(--liftag-font-body);
  font-size: 15px;
  font-weight: 650;
  letter-spacing: 0;
}
.seo-extra :deep(h2) {
  max-width: 11em;
  margin: 0;
  font-family: var(--liftag-font-display);
  font-size: clamp(46px, 6.6vw, 104px);
  font-stretch: 62%;
  font-style: normal;
  font-weight: 900;
  letter-spacing: 0.006em;
  line-height: 0.9;
  text-transform: uppercase;
  text-wrap: balance;
}
.seo-extra :deep(h2:lang(sk)) { line-height: 1.02; }
.seo-extra :deep(h2 + p) {
  max-width: 38em;
  margin: 28px 0 clamp(40px, 4.4vw, 64px);
  color: var(--soft);
  font-size: clamp(18px, 1.4vw, 20px);
  font-weight: 400;
  line-height: 1.55;
}
.seo-extra :deep(.container > a) {
  display: inline-block;
  margin-top: 28px;
  padding-block: 8px;
  color: var(--text);
  font-family: var(--liftag-font-body);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0;
  text-decoration: underline;
  text-decoration-color: var(--liftag-primary);
  text-underline-offset: 0.3em;
  text-transform: none;
}
.seo-extra :deep(.gqc-wrap) { border: 0; border-top: 3px solid var(--text); border-radius: 0; }
.seo-extra :deep(.gqc-table) { background: none; font-size: 16px; }
.seo-extra :deep(.gqc-table :is(th, td)) { border-color: var(--line); color: var(--soft); font-weight: 400; }
.seo-extra :deep(.gqc-table th) {
  background: none;
  color: var(--text);
  font-family: var(--liftag-font-body);
  font-size: 16px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: 0;
  line-height: 1.35;
  text-transform: none;
}
.seo-extra :deep(.gqc-table :is(th, td):first-child) { padding-left: 0; }
.seo-extra :deep(.gqc-table td.gqc-col-self) { background: color-mix(in srgb, var(--liftag-primary) 8%, transparent); color: var(--text); }
.seo-extra :deep(.gqc-table th.gqc-col-self) { background: var(--liftag-primary); color: var(--liftag-ink); }

.seo-faq { padding-block: clamp(84px, 9vw, 144px); border-top: 1px solid var(--line); }
.seo-faq-grid {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  gap: 48px clamp(40px, 7vw, 112px);
}
.seo-faq-title {
  position: sticky;
  top: calc(var(--liftag-nav-h) + 40px);
  align-self: start;
  font-size: clamp(46px, 6.2vw, 92px);
}

@media (hover: hover) {
  .seo-extra :deep(.container > a:hover) { color: var(--liftag-primary); }
}

@media (prefers-reduced-motion: no-preference) {
  .seo-stage::before { animation: seo-field 900ms var(--ease-out-expo) backwards; }
  .seo-art { animation: seo-land 1100ms var(--ease-out-expo) backwards; }
  @supports (animation-timeline: view()) {
    .seo-device {
      animation: seo-rise linear both;
      animation-timeline: view();
      animation-range: entry 0% cover 45%;
    }
    .seo-band--1 .seo-device { animation-name: seo-hang; }
  }
}
@keyframes seo-field { from { clip-path: inset(100% 0 0); } }
@keyframes seo-land { from { transform: translateY(9%); } }
@keyframes seo-rise { from { transform: translateY(110px); } }
@keyframes seo-hang { from { transform: translateY(-110px); } }

@media (max-width: 900px) {
  .seo-hero { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .seo-copy { grid-area: auto; padding-top: calc(var(--liftag-nav-h) + 40px); padding-bottom: 0; }
  .seo-copy > * { max-width: 36em; }
  .seo-title { max-width: 100%; font-size: clamp(54px, 15.4vw, 112px); }
  .seo-stage { grid-area: auto; margin-top: 27vw; }
  .seo-stage-floor { flex: none; height: 66vw; }
  .seo-art--lift { --size: 118%; }
  .seo-art--scan,
  .seo-art--log { --size: 108%; }
  .seo-art--machine { --size: 88%; }
  .seo-facts { padding-inline: max(min(5.65vw, 82px), var(--liftag-safe-left)) max(min(5.65vw, 82px), var(--liftag-safe-right)); }

  .seo-band .seo-band-grid { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; row-gap: 48px; min-height: 0; padding-top: 80px; }
  .seo-band .seo-band-copy { display: block; grid-column: auto; padding-block: 0; }
  .seo-band p { padding-bottom: 0; }
  .seo-band--2 p { margin-top: 24px; }
  .seo-band .seo-band-visual { grid-area: auto; height: 470px; }
  .seo-band .seo-device { top: 0; bottom: auto; width: min(100%, 300px); padding: 8px; border-radius: 46px; }
  .seo-band .seo-device img { border-radius: 38px; }
  .seo-band--0 .seo-device,
  .seo-band--1 .seo-device { margin-left: calc(min(100%, 300px) / -2); }
  .seo-band--2 .seo-device,
  .seo-band--2 .seo-device:first-child:not(:last-child) { width: 47.5%; max-width: 280px; padding: 5px; border-radius: clamp(26px, 7.6vw, 44px); }
  .seo-band--2 .seo-device img { border-radius: clamp(21px, 6.4vw, 38px); }
  .seo-band--2 .seo-device:first-child:not(:last-child) { top: 56px; right: auto; left: 0; }
  .seo-band--2 .seo-band-visual { width: 100%; max-width: 590px; height: clamp(330px, 88vw, 560px); }
  .seo-still { right: auto; left: 50%; height: 84%; transform: translateX(-64%); mask-image: none; }
  .seo-band--1 .seo-band-visual:has(.seo-still) { height: 300px; }

  .seo-faq-grid { grid-template-columns: minmax(0, 1fr); }
  .seo-faq-title { position: static; }
}

@media (max-width: 620px) {
  .seo-actions { flex-direction: column; align-items: stretch; }
  .seo-actions a { text-align: center; }
  .seo-facts dl { gap: 14px; }
  .seo-facts dd { font-size: 14px; }
}
</style>
