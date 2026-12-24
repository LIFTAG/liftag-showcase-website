<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'
import { en as trainingEn, sk as trainingSk } from '~/i18n/messages/trainingHero'
import { useDemoSummary } from './home/trainingDemo'

const { t, n } = useI18n({
  useScope: 'local',
  messages: {
    en: { ...trainingEn, final: en.marketing.final },
    sk: { ...trainingSk, final: sk.marketing.final },
  },
})
const { href } = useSiteLocale()
const { t: globalT } = useI18n({ useScope: 'global' })
const { weight, reps, logged } = useDemoSummary()
</script>

<template>
  <section class="final-cta-section" aria-labelledby="download-title">
    <div class="container">
      <div>
        <h2 class="display" id="download-title">{{ t('final.titleTop') }}<br>{{ t('final.titleBottom') }}</h2>
        <p>{{ t('final.free') }}</p>
        <NuxtLink :to="href('/get')">
          {{ t('final.action') }}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 3v13m-5-5 5 5 5-5M4 16v2q0 3 3 3h10q3 0 3-3v-2" />
          </svg>
        </NuxtLink>
      </div>
      <figure class="pass">
        <figcaption>
          <img width="34" height="34" loading="lazy" src="/assets/logo.svg" alt="">
          <strong>LIFTAG</strong>
          <span>{{ t(logged ? 'final.logged' : 'final.sample') }}</span>
        </figcaption>
        <div class="entry">
          <span>{{ t('training.liftName') }}</span>
          <b>{{ n(weight) }} kg × {{ reps }}</b>
          <span>{{ t('training.volume') }}</span>
          <b>{{ n(weight * reps) }} kg</b>
        </div>
        <div class="code">
          <img width="148" height="148" loading="lazy" src="/assets/qr/get.svg" :alt="globalT('common.installQr')">
          {{ t('final.scan') }}
        </div>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.final-cta-section {
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  overflow: clip;
  padding-block: clamp(68px, 8.5vw, 144px);
}
.container {
  display: grid;
  grid-template-columns: 1.12fr 1fr;
  align-items: center;
  gap: 6vw;
}
h2 {
  font-size: clamp(50px, 7.3vw, 104px);
  font-stretch: 66%;
  line-height: .9;
}
h2:lang(sk) { font-stretch: 60%; }
p { font-size: clamp(17px, 1.46vw, 22px); line-height: 1.4; margin: 20px 0 28px; }
a {
  display: inline-flex;
  align-items: center;
  padding: 0 26px;
  min-height: 58px;
  gap: 24px;
  color: var(--liftag-chalk);
  background: var(--liftag-ink);
  border-radius: 12px;
  font: 650 18px/1 var(--liftag-font-body);
  text-decoration: none;
  transition: color .25s;
}
a:hover { color: var(--liftag-primary); }
a:focus-visible { outline: 2px solid currentColor; outline-offset: -6px; }
.pass {
  --edge: 7cqi;
  justify-self: center;
  container-type: inline-size;
  display: grid;
  grid-template-columns: 61% 39%;
  width: min(96%, 534px);
  margin: 0;
  transform: rotate(5deg);
  color: var(--liftag-chalk);
  background: linear-gradient(128deg, oklch(31% .01 225), var(--liftag-ink) 70%);
  border-radius: clamp(14px, 1.6vw, 28px);
  box-shadow: inset 0 2px 1px #ffffff38, 0 3px #353836, 0 22px 24px -8px #2c39004d;
}
figcaption {
  display: flex;
  align-items: center;
  grid-column: 1/-1;
  gap: 1.5cqi;
  border-bottom: 1px dashed var(--liftag-rule);
  padding: 5cqi var(--edge);
}
figcaption img { width: 7cqi; height: auto; }
strong {
  font: 700 5cqi/1 var(--liftag-font-headline);
  letter-spacing: -.05em;
}
figcaption span {
  margin-left: auto;
  font: 500 2.85cqi/1.2 var(--liftag-font-mono);
  color: var(--liftag-primary);
}
.entry {
  display: grid;
  align-content: center;
  padding: var(--edge) 0 var(--edge) var(--edge);
  color: var(--liftag-fg-mid);
  font-size: 3.65cqi;
}
.entry b {
  color: var(--liftag-chalk);
  font: 900 6.7cqi/1.12 var(--liftag-font-display);
  font-stretch: 74%;
  text-transform: uppercase;
  margin-top: 1.4cqi;
}
.entry b + span { margin-top: 4cqi; }
.code {
  align-self: center;
  padding-right: var(--edge);
  font: 500 3cqi/1.25 var(--liftag-font-body);
  text-align: center;
}
.code img { display: block; width: 100%; height: auto; border-radius: 2cqi; margin-bottom: 2cqi; }
@media (max-width: 860px) {
  .container { grid-template-columns: 1fr; gap: 52px; }
  h2 { font-size: clamp(44px, 11vw, 84px); }
  .pass { width: min(96%, 460px); }
  a { min-height: 52px; }
}
@media (prefers-reduced-motion: no-preference) {
  .pass { transition: transform .6s var(--ease-out-quint); }
  .container:focus-within .pass, .pass:hover { transform: rotate(0); }
}
</style>
