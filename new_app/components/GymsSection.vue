<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()

const terms = computed(() => (tm('marketing.gyms.terms') as Array<{ label: string, body: string }>)
  .map(item => ({ label: rt(item.label), body: rt(item.body) })))
const sticker = computed(() => `/assets/training/sticker${locale.value === 'sk' ? '-sk' : ''}.png`)
</script>

<template>
  <section id="gyms" class="gyms-section" aria-labelledby="gyms-title">
    <div class="gyms-map">
      <div class="gyms-photo reveal" aria-hidden="true">
        <img
          src="/assets/gym3d/map/gyms/powerlifting-floor.webp"
          alt=""
          width="1000"
          height="666"
          loading="lazy"
          decoding="async"
        >
      </div>
      <div class="container">
        <h2 id="gyms-title" class="display reveal">{{ t('marketing.gyms.title') }}</h2>
        <p class="gyms-text reveal">{{ t('marketing.gyms.lead') }}</p>
        <a :href="href('/contact/partner')" class="btn-primary">{{ t('marketing.gymPartner') }}</a>
        <div class="gyms-phones">
          <div class="gyms-phone gyms-phone--listing">
            <Phone src="/assets/screens/gym-detail.webp" :scale="0.76" />
          </div>
          <div class="gyms-phone gyms-phone--map">
            <Phone src="/assets/screens/explore-map.webp" :scale="0.94" />
          </div>
        </div>
      </div>
    </div>

    <div class="gyms-video">
      <figure class="reveal">
        <img
          src="/assets/gym3d/trainer-instruction-preview.webp"
          :alt="t('marketing.gyms.videoAlt')"
          width="1672"
          height="941"
          loading="lazy"
          decoding="async"
        >
        <figcaption>{{ t('marketing.gyms.videoCaption') }}</figcaption>
      </figure>
      <div class="container">
        <div class="gyms-video-copy">
          <h3 class="display">{{ t('marketing.gyms.videoTitle') }}</h3>
          <p class="gyms-text">{{ t('marketing.gyms.videoLead') }}</p>
          <p class="gyms-text">{{ t('marketing.gyms.videoReuse') }}</p>
        </div>
      </div>
    </div>

    <!-- The tag sits beside the terms because gyms buy it themselves. -->
    <div id="pricing" class="gyms-terms">
      <div class="container">
        <img
          class="gyms-tag reveal"
          :src="sticker"
          :alt="t('marketing.gyms.tagAlt')"
          width="827"
          height="874"
          loading="lazy"
          decoding="async"
        >
        <div class="gyms-terms-copy">
          <h3 class="display">{{ t('marketing.gyms.termsTitle') }}</h3>
          <dl>
            <div v-for="(term, i) in terms" :key="i">
              <dt>{{ term.label }}</dt>
              <dd>{{ term.body }}</dd>
            </div>
          </dl>
          <div class="gyms-actions">
            <a :href="href('/contact/partner')" class="btn-primary">{{ t('marketing.gymPartner') }}</a>
            <a :href="href('/best-gym-qr-nfc-app')" class="gyms-link">{{ t('marketing.gymCompare') }}</a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gyms-section {
  overflow: clip;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}
.gyms-text {
  margin: 0;
  max-width: 36ch;
  color: var(--liftag-fg-mid);
  font-size: clamp(17px, 1.35vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}
a:focus-visible { outline: 3px solid var(--liftag-chalk); outline-offset: 4px; }

/* Map: the photo runs off the right edge and the headline crosses into it. */
.gyms-map { position: relative; }
.gyms-photo {
  position: absolute;
  inset: 0 0 clamp(72px, 8vw, 128px) 30%;
  overflow: hidden;
}
.gyms-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 58% 50%; }
.gyms-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, color-mix(in oklab, var(--liftag-ink) 80%, transparent), transparent 68%);
}
.gyms-map .container {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  grid-template-rows: auto auto 1fr;
  column-gap: 40px;
  padding-top: clamp(88px, 9vw, 148px);
}
.gyms-map .container > * { grid-column: 1; }
.gyms-map h2 {
  font-size: clamp(60px, 12vw, 178px);
  font-stretch: 64%;
  line-height: .88;
}
.gyms-map .gyms-text { margin-block: clamp(24px, 2.6vw, 40px) clamp(24px, 2.2vw, 34px); color: var(--liftag-chalk); }
.gyms-map .btn-primary { place-self: start; }
.gyms-map .gyms-phones { grid-area: 1 / 2 / span 3; }

/* --s shrinks the pair on narrow desktops; Phone keeps its own fixed box. */
.gyms-phones {
  --s: 1;
  position: relative;
  place-self: end;
  width: calc(440px * var(--s));
  height: calc(640px * var(--s));
}
.gyms-phone { position: absolute; bottom: 0; transform: scale(var(--s)); }
.gyms-phone--map { left: 0; transform-origin: 0 100%; }
.gyms-phone--listing { right: 0; bottom: calc(88px * var(--s)); transform-origin: 100% 100%; }

/* Machine video: mirrors the map, off the left edge. */
.gyms-video { display: grid; grid-template-columns: minmax(0, 1fr); align-items: center; margin-top: clamp(80px, 10vw, 160px); }
.gyms-video > * { grid-area: 1 / 1; }
.gyms-video figure { margin: 0; width: min(57vw, 50vw + 100px); }
.gyms-video img { width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; object-position: 64% 50%; }
figcaption { margin-top: 12px; text-align: right; font-size: 15px; color: var(--liftag-fg-mid); }
.gyms-video .container { width: 100%; pointer-events: none; }
.gyms-video-copy { width: min(37%, 480px); margin-left: auto; pointer-events: auto; }
.gyms-video h3 { font-size: clamp(34px, 5vw, 74px); font-stretch: 68%; margin-bottom: clamp(20px, 2vw, 30px); }
.gyms-video .gyms-text + .gyms-text { margin-top: 1em; color: var(--liftag-chalk); }

/* Terms */
.gyms-terms {
  margin-top: clamp(140px, 16vw, 240px);
  scroll-margin-top: 120px;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}
.gyms-terms .container {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  column-gap: clamp(40px, 6vw, 88px);
  align-items: start;
}
.gyms-tag {
  width: min(100%, 440px);
  height: auto;
  margin-top: calc(-1 * clamp(64px, 7.6vw, 112px));
  rotate: -5deg;
  /* The PNG has opaque white corners; this follows the printed edge. */
  border-radius: 9.2% / 8.7%;
  box-shadow: 0 0 0 1px #ffffff2b, 0 34px 50px -26px #0c0e0ea6;
}
.gyms-terms-copy { padding-block: clamp(56px, 6.2vw, 96px) clamp(64px, 7vw, 104px); }
.gyms-terms h3 { font-size: clamp(40px, 5.9vw, 86px); font-stretch: 68%; }
dl { margin: clamp(28px, 3vw, 44px) 0 0; font-size: clamp(17px, 1.35vw, 21px); line-height: 1.45; }
dl > div {
  display: grid;
  grid-template-columns: 7em minmax(0, 1fr);
  gap: 20px;
  padding-block: 16px;
  border-top: 2px solid currentColor;
}
dt { font-weight: 700; }
dd { margin: 0; font-weight: 500; text-wrap: pretty; }
.gyms-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 32px; margin-top: 20px; }
.gyms-terms .btn-primary { background: var(--liftag-ink); color: var(--liftag-chalk); box-shadow: none; }
.gyms-link {
  padding-block: 12px;
  color: inherit;
  font-weight: 650;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}
.gyms-terms a:focus-visible { outline-color: var(--liftag-ink); }
@media (hover: hover) and (pointer: fine) {
  .gyms-link:hover { text-decoration-thickness: 4px; }
}

@media (prefers-reduced-motion: no-preference) {
  .gyms-photo.reveal:not([data-revealed]) { transform: none; }
  .gyms-photo img { transition: transform 1.6s var(--ease-out-expo); }
  .gyms-photo:not([data-revealed]) img { transform: scale(1.09); }
  /* Pressed onto the slab rather than floated in. */
  .gyms-tag.reveal { transition: opacity .2s, transform .7s var(--ease-out-expo); }
  .gyms-tag.reveal:not([data-revealed]) { transform: scale(1.18) rotate(-6deg); }
}

@media (max-width: 1180px) {
  .gyms-phones { --s: .82; }
}
@media (max-width: 940px) {
  .gyms-phones { --s: .64; }
}
@media (max-width: 768px) {
  .gyms-photo { inset: 0 0 auto; height: 112vw; }
  .gyms-photo::after { background: linear-gradient(transparent 20%, var(--liftag-ink)); }
  .gyms-map .container { grid-template: none / minmax(0, 1fr); padding-top: 58vw; }
  .gyms-map h2 { font-size: 18vw; }
  .gyms-text { max-width: 44ch; }
  .gyms-map .gyms-phones {
    --s: 1;
    grid-area: auto;
    justify-self: center;
    width: min(100%, 360px);
    height: 490px;
    margin-top: 40px;
  }
  .gyms-phone--listing { bottom: 48px; }

  .gyms-video > * { grid-area: auto; }
  .gyms-video figure { width: 100%; }
  figcaption { padding-inline: max(min(5.65vw, 82px), var(--liftag-safe-right)); }
  .gyms-video-copy { width: 100%; margin-top: 28px; }
  .gyms-video h3 { font-size: 12.4vw; }

  .gyms-terms { margin-top: 160px; }
  .gyms-terms .container { grid-template-columns: minmax(0, 1fr); }
  .gyms-tag { width: 58vw; margin-top: -88px; }
  .gyms-terms-copy { padding-block: 40px 64px; }
  .gyms-terms h3 { font-size: 12.4vw; }
}
@media (max-width: 480px) {
  dl > div { grid-template-columns: minmax(0, 1fr); gap: 2px; }
}
</style>
