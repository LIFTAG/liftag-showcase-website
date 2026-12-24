<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href, locale } = useSiteLocale()

const terms = computed(() => (tm('marketing.gyms.terms') as Array<{ label: string, body: string }>)
  .map(item => ({ label: rt(item.label), body: rt(item.body) })))
const sticker = computed(() => `/assets/training/sticker${locale.value === 'sk' ? '-sk' : ''}.png`)

// The lead, acted out once: a finger taps the gym's card on the map and its
// page comes forward. The tap is a CSS animation, so reduced motion never
// starts it and the map simply stays in front until someone presses the pair.
const phones = useTemplateRef<HTMLElement>('phones')
const inView = useNearViewport(phones, '-34% 0px')
const listing = shallowRef(false)
const tapping = shallowRef(false)
const moved = shallowRef(false)

const stopWaiting = watch(inView, (visible) => {
  if (!visible) return
  tapping.value = true
  stopWaiting()
})

function swap() {
  stopWaiting()
  tapping.value = false
  moved.value = true
  listing.value = !listing.value
}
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
        <div ref="phones" class="gyms-phones" :class="{ 'is-listing': listing, 'has-moved': moved }">
          <div class="gyms-phone gyms-phone--map">
            <Phone src="/assets/screens/explore-map.webp" />
            <i v-if="tapping" class="gyms-tap" aria-hidden="true" @animationend.self="swap" />
          </div>
          <div class="gyms-phone gyms-phone--listing">
            <Phone src="/assets/screens/gym-detail.webp" />
          </div>
          <button
            type="button"
            :aria-label="t('marketing.gyms.openListing')"
            :aria-pressed="listing"
            @click="swap"
          />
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

    <!-- The tag straddles the two: members scan it above, gyms buy it below. -->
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
              <dt class="display">{{ term.label }}</dt>
              <dd>{{ term.body }}</dd>
            </div>
          </dl>
        </div>
        <div class="gyms-actions">
          <a :href="href('/contact/partner')" class="btn-primary">{{ t('marketing.gymPartner') }}</a>
          <a :href="href('/best-gym-qr-nfc-app')" class="gyms-link">{{ t('marketing.gymCompare') }}</a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.gyms-section {
  /* The video copy, the tag and the closing CTA share one right-hand column. */
  --side: min(37%, 480px);
  --tag-lift: clamp(104px, 10.4vw, 156px);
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
:is(a, button):focus-visible { outline: 3px solid var(--liftag-chalk); outline-offset: 4px; }

/* Map: the floor fills the act and the phones step over its bottom edge. */
.gyms-map { position: relative; }
.gyms-photo {
  position: absolute;
  inset: 0 0 clamp(64px, 6.4vw, 104px);
  overflow: hidden;
}
.gyms-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 46%; }
.gyms-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, var(--liftag-ink) 8%, color-mix(in oklab, var(--liftag-ink) 62%, transparent) 40%, transparent 74%);
}
.gyms-map .container {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  grid-template-rows: auto auto 1fr;
  column-gap: 40px;
  padding-top: clamp(72px, 7vw, 116px);
}
.gyms-map .container > * { grid-column: 1; }
.gyms-map h2 {
  font-size: clamp(60px, 10.8vw, 164px);
  font-stretch: 64%;
  line-height: .88;
}
.gyms-map .gyms-text { margin-block: clamp(22px, 2.2vw, 36px) clamp(22px, 2vw, 32px); color: var(--liftag-chalk); }
.gyms-map .btn-primary { place-self: start; }

/* --w repeats the widths main.css gives .phone. --s sizes the pair and --back
   the phone behind. */
.gyms-map .gyms-phones {
  --w: 280px;
  --s: 1;
  --back: .8;
  grid-area: 1 / 2 / span 3;
  position: relative;
  place-self: end;
  width: calc(var(--w) * 1.615 * var(--s));
  height: calc(var(--w) * 2.28 * var(--s));
}
.gyms-phone {
  position: absolute;
  bottom: 0;
  z-index: 1;
  transform: translateY(calc(var(--w) * -.3 * var(--s))) scale(calc(var(--s) * var(--back)));
}
.gyms-phone--map { --out: calc(var(--w) * -.11); left: 0; transform-origin: 0 100%; }
.gyms-phone--listing { --out: calc(var(--w) * .11); right: 0; transform-origin: 100% 100%; }
.gyms-phones:not(.is-listing) .gyms-phone--map,
.is-listing .gyms-phone--listing { z-index: 2; transform: scale(var(--s)); }
.gyms-phones button {
  position: absolute;
  inset: 0;
  z-index: 3;
  padding: 0;
  border: 0;
  border-radius: 40px;
  background: none;
  cursor: pointer;
}
/* On the arrow of the LIFTAG Gym card in the map capture. */
.gyms-tap {
  display: none;
  position: absolute;
  z-index: 3;
  left: 63%;
  top: 79%;
  width: 40px;
  height: 40px;
  margin: -20px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 0 6px #ffffff4d, 0 6px 16px #0009;
  pointer-events: none;
}

/* Machine video runs off the left edge and stands on the lime slab. */
.gyms-video {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  margin-top: clamp(56px, 6.4vw, 104px);
}
.gyms-video > * { grid-area: 1 / 1; }
.gyms-video figure {
  position: relative;
  width: min(57vw, 50vw + 100px);
  min-height: clamp(420px, 40vw, 660px);
  margin: 0;
  overflow: hidden;
}
.gyms-video img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 62% 30%; }
figcaption {
  position: absolute;
  right: 0;
  bottom: 0;
  padding: 10px 16px;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  font-size: 15px;
  line-height: 1.3;
}
.gyms-video .container { width: 100%; pointer-events: none; }
.gyms-video-copy {
  width: var(--side);
  margin-left: auto;
  padding-bottom: calc(var(--tag-lift) + clamp(36px, 3.6vw, 60px));
  pointer-events: auto;
}
.gyms-video h3 { font-size: clamp(34px, 4.9vw, 74px); font-stretch: 68%; margin-bottom: clamp(18px, 1.8vw, 28px); }
.gyms-video .gyms-text + .gyms-text { margin-top: .9em; color: var(--liftag-chalk); }

/* Terms */
.gyms-terms {
  scroll-margin-top: 120px;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}
.gyms-terms .container {
  display: grid;
  grid-template: 'copy tag' auto 'copy actions' 1fr / minmax(0, 1fr) var(--side);
  padding-bottom: clamp(56px, 6vw, 96px);
}
.gyms-tag {
  grid-area: tag;
  width: min(92%, 400px);
  height: auto;
  margin-top: calc(-1 * var(--tag-lift));
  rotate: 4deg;
  /* The PNG has opaque white corners; this follows the printed edge. */
  border-radius: 9.2% / 8.7%;
  box-shadow: 0 0 0 1px #ffffff2b, 0 34px 50px -26px #0c0e0ea6;
}
.gyms-terms-copy { grid-area: copy; padding: clamp(52px, 5.6vw, 88px) clamp(40px, 5.2vw, 84px) 0 0; }
.gyms-terms h3 { font-size: clamp(40px, 5.7vw, 86px); font-stretch: 68%; }
dl { margin: clamp(26px, 2.8vw, 42px) 0 0; font-size: clamp(17px, 1.35vw, 21px); line-height: 1.4; }
dl > div {
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 7fr);
  align-items: baseline;
  gap: 20px;
  padding-block: 16px;
  border-top: 2px solid currentColor;
}
dl > div:last-child { padding-bottom: 0; }
dt { font-size: 1.4em; }
dd { margin: 0; font-weight: 500; text-wrap: pretty; }
.gyms-actions {
  grid-area: actions;
  align-self: end;
  justify-self: start;
  display: grid;
  justify-items: start;
  gap: 10px;
  padding-top: 44px;
}
.gyms-terms .btn-primary {
  padding: 22px 40px;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  font-size: 15px;
  text-align: center;
  box-shadow: none;
}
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
  .gyms-photo:not([data-revealed]) img { transform: scale(1.06); }
  /* Pressed onto the slab rather than floated in. */
  .gyms-tag.reveal { transition: opacity .2s, transform .7s var(--ease-out-expo); }
  .gyms-tag.reveal:not([data-revealed]) { transform: scale(1.18) rotate(6deg); }

  /* The pair parts, changes places, and closes up again. */
  .gyms-phone { transition: transform .64s cubic-bezier(.6, 0, .2, 1), z-index 0s .27s; }
  .has-moved .gyms-phone { animation: part-back .64s ease-in-out; }
  .has-moved.is-listing .gyms-phone { animation-name: part-forward; }
  .gyms-tap { display: block; animation: tap 1.1s .5s both; }
}
@media (prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine) {
  .gyms-phones .gyms-phone { transition: transform .64s cubic-bezier(.6, 0, .2, 1), translate .4s var(--ease-out-quint), z-index 0s .27s; }
  .gyms-phones:not(.is-listing):has(button:hover) .gyms-phone--listing,
  .is-listing:has(button:hover) .gyms-phone--map { translate: 0 -12px; }
}
/* Two names, so each swap restarts the move. */
@keyframes part-forward { 42% { translate: calc(var(--out) * var(--s)) 0; } }
@keyframes part-back { 42% { translate: calc(var(--out) * var(--s)) 0; } }
@keyframes tap {
  0% { opacity: 0; transform: translate(70px, 90px) scale(1.4); }
  48% { opacity: 1; transform: none; }
  64% { transform: scale(.7); box-shadow: 0 0 0 6px #ffffff4d, 0 0 0 0 var(--liftag-primary); }
  100% { opacity: 0; transform: scale(1.1); box-shadow: 0 0 0 6px #fff0, 0 0 0 34px #ccff0000; }
}

@media (max-width: 1180px) {
  .gyms-map .gyms-phones { --s: .82; }
}
@media (max-width: 940px) {
  .gyms-map .gyms-phones { --s: .64; }
}
@media (max-width: 768px) {
  .gyms-photo { inset: 0 0 auto; height: 108vw; }
  .gyms-photo img { object-position: 58% 50%; }
  .gyms-photo::after { background: linear-gradient(transparent 12%, var(--liftag-ink)); }
  .gyms-map .container { grid-template: none / minmax(0, 1fr); padding-top: 42vw; }
  .gyms-map h2 { font-size: 18vw; }
  .gyms-text { max-width: 44ch; }
  .gyms-map .gyms-phones { --w: 220px; --s: 1.15; grid-area: auto; justify-self: center; margin-top: 36px; }

  .gyms-section { --tag-lift: 25vw; }
  .gyms-video { margin-top: 56px; }
  .gyms-video > * { grid-area: auto; }
  .gyms-video figure { width: 100%; min-height: 0; aspect-ratio: 3 / 2; }
  .gyms-video-copy { width: 100%; margin-top: 28px; padding-bottom: calc(var(--tag-lift) + 28px); }
  .gyms-video h3 { font-size: 12.4vw; }

  .gyms-terms .container { grid-template: 'tag' 'copy' 'actions' / minmax(0, 1fr); padding-bottom: 60px; }
  .gyms-tag { justify-self: end; width: 45vw; }
  .gyms-terms-copy { padding: 24px 0 0; }
  .gyms-terms h3 { font-size: 11.6vw; }
  .gyms-actions { justify-self: stretch; justify-items: stretch; padding-top: 32px; }
  .gyms-link { justify-self: start; }
}
@media (max-width: 520px) {
  .gyms-map .gyms-phones { --s: 1.04; }
  dl > div { grid-template-columns: minmax(0, 1fr); gap: 4px; padding-block: 14px; }
}
@media (max-width: 420px) {
  .gyms-map .gyms-phones { --w: 200px; }
}
@media (max-width: 370px) {
  .gyms-map .gyms-phones { --s: .88; }
}
</style>
