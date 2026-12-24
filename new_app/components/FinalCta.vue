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

// The set is logged further up the page, so the punch waits until the pass
// reaches the middle of the screen. Logging another set punches a fresh pass.
const pass = useTemplateRef<HTMLElement>('pass')
const onScreen = useNearViewport(pass, '-25% 0px')
const punched = shallowRef(false)
watch([logged, onScreen], () => { punched.value = logged.value && (punched.value || onScreen.value) })

// Keeps the set on one line at the largest size that fits, from 20 kg × 1 to
// 297.5 kg × 30. "kg" is set at half size.
const setLength = computed(() => `${n(weight.value)}${reps.value}`.length)
</script>

<template>
  <section class="final-cta-section" data-studio aria-labelledby="download-title">
    <div class="container">
      <div>
        <h2 class="display reveal" id="download-title">{{ t('final.titleTop') }}<br>{{ t('final.titleBottom') }}</h2>
        <p>{{ t('final.free') }}</p>
        <NuxtLink :to="href('/get')">
          {{ t('final.action') }}
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M12 3v13m-5-5 5 5 5-5" />
            <path d="M4 16v2q0 3 3 3h10q3 0 3-3v-2" />
          </svg>
        </NuxtLink>
      </div>
      <figure ref="pass" class="pass" data-travel="16" :class="{ logged, punched }" :style="{ '--reps': reps, '--length': setLength }">
        <div class="lanyard" aria-hidden="true">
          <span />
          <i />
        </div>
        <figcaption>
          <img width="34" height="34" loading="lazy" src="/assets/logo.svg" alt="">
          <strong>LIFTAG</strong>
          <span>{{ t(logged ? 'final.logged' : 'final.sample') }}</span>
        </figcaption>
        <div class="entry">
          <span>{{ t('training.liftName') }}</span>
          <b class="set">{{ n(weight) }} <small>kg</small> × {{ reps }}</b>
          <div class="volume">{{ t('training.volume') }} <b>{{ n(weight * reps) }} kg</b></div>
        </div>
        <!-- One hole per rep. -->
        <ol class="reps" aria-hidden="true">
          <li v-for="rep in reps" :key="rep" :style="{ '--rep': rep - 1 }" />
        </ol>
        <div class="stub">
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
  padding-block: clamp(56px, 6.4vw, 104px);
}
.container {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.08fr);
  align-items: center;
  gap: clamp(32px, 4.6vw, 72px);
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
  justify-content: center;
  padding: 0 28px;
  min-height: 60px;
  gap: 22px;
  color: var(--liftag-chalk);
  background: var(--liftag-ink);
  border-radius: 12px;
  box-shadow: inset 0 1px #ffffff3d, 0 4px #75910a;
  font: 650 19px/1 var(--liftag-font-body);
  text-decoration: none;
  transition: color .25s, transform .12s, box-shadow .12s;
}
a:active { transform: translateY(3px); box-shadow: inset 0 1px #ffffff3d, 0 1px #75910a; }
a:focus-visible { outline: 3px solid var(--liftag-ink); outline-offset: 5px; }
@media (hover: hover) { a:hover { color: var(--liftag-primary); } }

/* A two-part gym ticket: the set on the dark half, the download on the stub. */
.pass {
  --edge: 5.4cqi;
  --notch: 2.4cqi;
  justify-self: center;
  position: relative;
  isolation: isolate;
  container-type: inline-size;
  display: grid;
  grid-template: auto auto auto / 63% 37%;
  width: min(96%, 600px);
  margin: 0;
  transform: rotate(4deg);
  color: var(--liftag-chalk);
  filter: drop-shadow(0 3px 0 #30372a) drop-shadow(0 18px 14px #2c390055);
}
/* Both halves are notched where they tear. */
.pass::before, .stub {
  --tear: 100%;
  -webkit-mask:
    radial-gradient(circle at var(--tear) 0, #0000 var(--notch), #000 calc(var(--notch) + .5px)) top / 100% 51% no-repeat,
    radial-gradient(circle at var(--tear) 100%, #0000 var(--notch), #000 calc(var(--notch) + .5px)) bottom / 100% 51% no-repeat;
  mask:
    radial-gradient(circle at var(--tear) 0, #0000 var(--notch), #000 calc(var(--notch) + .5px)) top / 100% 51% no-repeat,
    radial-gradient(circle at var(--tear) 100%, #0000 var(--notch), #000 calc(var(--notch) + .5px)) bottom / 100% 51% no-repeat;
}
.pass::before {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0 37% 0 0;
  border-radius: 4cqi 0 0 4cqi;
  background: linear-gradient(128deg, oklch(31% .01 225), var(--liftag-ink) 70%);
  box-shadow: inset 0 2px 1px #ffffff38;
}
figcaption, .entry, .reps { grid-column: 1; margin-inline: var(--edge); }
figcaption {
  display: flex;
  align-items: center;
  gap: 1.3cqi;
  padding-top: 4.4cqi;
}
figcaption img { width: 6cqi; height: auto; }
strong {
  font: 700 4.4cqi/1 var(--liftag-font-headline);
  letter-spacing: -.05em;
}
figcaption span {
  margin-left: auto;
  font: 550 max(12px, 2.7cqi)/1.2 var(--liftag-font-body);
  color: var(--liftag-fg-mid);
}
.logged figcaption span { color: var(--liftag-primary); }
.entry {
  padding-top: 5cqi;
  color: var(--liftag-fg-mid);
  font: 400 max(14px, 3.2cqi)/1.2 var(--liftag-font-body);
}
.entry b { color: var(--liftag-chalk); }
.set {
  display: block;
  margin-top: .6cqi;
  font: 900 min(14.6cqi, 52cqi / (var(--length) * .42 + 1.6))/14.6cqi var(--liftag-font-display);
  font-stretch: 66%;
  white-space: nowrap;
}
.set small { font-size: .5em; text-transform: uppercase; }
.volume {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-top: 1.4cqi;
  padding-top: 2.2cqi;
  border-top: 1px solid var(--liftag-rule);
}
.volume b { font-weight: 650; }

/* One hole per rep, always on one row. */
.reps {
  display: grid;
  grid-template-columns: repeat(max(var(--reps), 10), 1fr);
  align-items: center;
  height: 5cqi;
  margin-block: 3.2cqi 4.6cqi;
  padding: 0;
  list-style: none;
}
.reps li { --hole: min(3.8cqi, 36cqi / var(--reps)); position: relative; height: var(--hole); }
.reps li::before, .reps li::after {
  content: '';
  position: absolute;
  width: var(--hole);
  height: var(--hole);
  border-radius: 50%;
}
.reps li::before { box-shadow: inset 0 0 0 1.5px #ffffff4d; }
.punched .reps li::before {
  background: var(--liftag-primary);
  box-shadow: inset 0 .5cqi .4cqi #26300099, 0 1px #ffffff3d;
}
/* The punched-out disc drops behind the pass. */
.reps li::after { z-index: -2; background: var(--liftag-ink); opacity: 0; }

.stub {
  --tear: 0%;
  grid-area: 1 / 2 / -1 / 3;
  display: grid;
  align-content: center;
  gap: 1cqi;
  padding: 2.4cqi 2cqi 3cqi 2.6cqi;
  border-radius: 0 4cqi 4cqi 0;
  color: var(--liftag-ink);
  background:
    radial-gradient(circle at 0 50%, var(--liftag-primary) .55cqi, #0000 .65cqi) 0 0 / 2cqi 2.2cqi repeat-y,
    #fbfdf5;
  font: 600 max(12px, 2.9cqi)/1.2 var(--liftag-font-body);
  text-align: center;
  transform-origin: 0 100%;
}
.stub img { display: block; width: 100%; height: auto; }
.punched .stub, .pass:hover .stub, .container:has(a:is(:hover, :focus-visible)) .stub { transform: translateX(1.6cqi) rotate(2deg); }

@media (max-width: 680px) {
  .container { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  h2 { font-size: clamp(48px, 14vw, 84px); }
  p { margin: 14px 0 22px; }
  .pass { width: min(95%, 500px); transform: rotate(3deg); }
}
@media (max-width: 540px) {
  a { display: flex; }
  /* The longer Slovak status needs the wordmark's room next to the logo. */
  strong:lang(sk) { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .pass, .stub { transition: transform .6s var(--ease-out-quint); }
  .pass:hover, .container:has(a:is(:hover, :focus-visible)) .pass { transform: rotate(0); }
  .punched {
    --beat: min(90ms, 1.1s / var(--reps));
    animation: knock var(--beat) .25s var(--reps) ease-out;
  }
  .punched .reps li::before { animation: punch .16s calc(.25s + var(--rep) * var(--beat)) both; }
  .punched .reps li::after { animation: drop .7s calc(.25s + var(--rep) * var(--beat)) cubic-bezier(.4, 0, .9, .6) both; }
  /* The stub comes loose after the last rep. */
  .punched .stub { transition: transform .7s calc(.45s + var(--reps) * var(--beat)) cubic-bezier(.3, 1.6, .5, 1); }
}
@keyframes knock { from { translate: 0 2px; } }
@keyframes punch { from { background: #0000; box-shadow: inset 0 0 0 1.5px #ffffff4d; } 40% { scale: 1.45; } }
@keyframes drop { from { opacity: 1; } 75% { opacity: 1; } to { opacity: 0; transform: translate(calc((var(--rep) - 4) * .5cqi), 24cqi) rotate(80deg) scaleY(.5); } }
/* Woven strap, folded over a steel spring clip. The strap swings with the pass. */
.lanyard {
  position: absolute;
  left: 29%;
  width: 9cqi;
  bottom: calc(100% - 2.8cqi);
  filter: drop-shadow(1.2cqi .9cqi .7cqi #1221134a);
  pointer-events: none;
}
.lanyard span {
  display: block;
  height: 80cqi;
  width: 100%;
  background:
    repeating-linear-gradient(5deg, #ededdd17 0 1px, transparent 1px 3px),
    repeating-linear-gradient(0deg, #cdf91a9c 0 2px, transparent 2px 6px) 14% 0 / 1px 100% no-repeat,
    repeating-linear-gradient(0deg, #cdf91a9c 0 2px, transparent 2px 6px) 86% 0 / 1px 100% no-repeat,
    url('/assets/logo.svg') center bottom 4.5cqi / 57% auto no-repeat,
    linear-gradient(90deg, #0b0e11, #2a2e30 20%, #212627 87%, #161a1c);
  box-shadow: inset 0 0 0 1px #121512, inset 0 0 0 3px #ffffff20;
}
.lanyard i {
  display: block;
  width: 120%;
  height: 6cqi;
  margin: -2.6cqi -10% 0;
  position: relative;
  border-radius: 1.1cqi;
  background: linear-gradient(#e9f1f0, #656d6d 24%, #1a2022 31%, #8e9694 44%, #eef5f1 78%, #737879 95%);
  box-shadow: 0 2px 3px #08080b80;
}
.lanyard i::after {
  content: '';
  position: absolute;
  inset: 12% 32%;
  border-radius: 50%;
  background: radial-gradient(at 66% 75%, #a8acab, #2a2e2e 59%, #edefeb 69%, #3b4146 78%);
}
@media (max-width: 680px) {
  .container { gap: 70px; }
  .lanyard span { height: 11cqi; max-height: 50px; border-radius: 4px; }
}
@media (prefers-reduced-motion: no-preference) {
  .final-cta-section .pass {
    transition: transform .6s var(--ease-out-quint), rotate .72s var(--ease-out-quint), translate .64s var(--ease-out-quint);
    transform-origin: 33% 0;
  }
}
</style>
