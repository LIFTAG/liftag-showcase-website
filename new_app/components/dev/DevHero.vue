<script setup lang="ts">
import type { DevClub } from '~/composables/useDevClub'

defineProps<{ intro: string, club: DevClub }>()
defineEmits<{ tour: [service: number] }>()
const text = useDevText()
</script>

<template>
  <section class="dv-hero" aria-labelledby="dev-title">
    <div class="dv-container dv-hero__inside">
      <div class="dv-message">
        <h1 id="dev-title"><span>{{ text('heroFirst') + ' ' }}</span><span>{{ text('heroMiddle') + ' ' }}</span><em>{{ text('heroSecond') }}</em></h1>
        <p>{{ intro }}</p>
        <div class="dv-actions">
          <a class="dv-button" href="#brief">{{ text('start') }} <DevArrow /></a>
          <a class="dv-see" href="#services" @click="$emit('tour', 0)">
            {{ text('explore') }} <DevArrow />
          </a>
        </div>
      </div>
      <div class="dv-room">
        <div class="dv-legend">
          <svg width="20" height="18" viewBox="0 0 20 18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="m1 5 9-4 9 4-9 4zm0 4 9 4 9-4M1 13l9 4 9-4" />
          </svg>
          River Club <span>{{ text('exampleClub') }}</span>
        </div>
        <DevClubModel :club="club" @tour="$emit('tour', $event)" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-hero { position: relative; overflow: clip; isolation: isolate; }
.dv-hero__inside {
  min-height: clamp(650px, min(64vw, 100svh - var(--dv-bar)), 1030px);
  display: grid;
  grid-template-columns: 41% 59%;
  align-items: center;
  padding-block: clamp(40px, 3.2vw, 64px) clamp(44px, 4vw, 76px);
}
.dv-message { position: relative; z-index: 1; pointer-events: none; }
.dv-message > * { pointer-events: auto; }
.dv-hero h1 {
  font: 555 clamp(4.5rem, 6.96vw, 7.73rem)/.99 var(--dv-display);
  letter-spacing: -.055em;
  word-spacing: .028em;
  margin-left: -.047em;
  width: max-content;
}
.dv-hero h1 span, .dv-hero h1 em { display: block; }
.dv-hero h1 em { color: var(--dv-accent); font-style: normal; }
.dv-hero h1:lang(sk) { font-size: clamp(4.15rem, 6.48vw, 7.3rem); line-height: 1.055; letter-spacing: -.049em; }
.dv-message p {
  max-width: min(94%, 44ch);
  font-size: clamp(1.055rem, 1.345vw, 1.37rem);
  line-height: 1.55;
  letter-spacing: -.019em;
  color: oklch(82.5% .007 141);
  margin-top: clamp(25px, 2.45vw, 46px);
}
.dv-actions { display: flex; align-items: center; flex-wrap: wrap; margin-top: clamp(29px, 2.75vw, 48px); gap: clamp(22px, 2.3vw, 44px); }
.dv-see {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-height: 48px;
  text-decoration: none;
  font-size: .965rem;
  font-weight: 550;
  letter-spacing: -.028em;
}
.dv-see .dv-arrow { width: 18px; transform: rotate(90deg); }
.dv-room { width: 111%; margin-left: -5.2%; position: relative; }
.dv-legend {
  position: absolute;
  left: 7%;
  top: calc(3% + 17px);
  transform: translateY(-50%);
  display: flex;
  gap: 9px;
  align-items: center;
  z-index: 1;
  font: 555 .88rem/1.35 var(--dv-display);
  letter-spacing: -.022em;
}
.dv-legend svg { color: var(--dv-accent); width: 17px; }
.dv-legend span { font-size: .8rem; color: var(--dv-muted); font-weight: 450; padding-left: 9px; border-left: 1px solid var(--dv-line); }
@media (hover: hover) and (pointer: fine) {
  .dv-see:hover { color: var(--dv-accent); }
}
@media (min-width: 1001px) and (min-aspect-ratio: 5/3) {
  .dv-hero__inside { padding-block: 22px 30px; min-height: max(580px, 100svh - var(--dv-bar)); }
  .dv-room { margin-left: auto; margin-right: -4%; width: min(107%, max(101svh, 684px)); }
}
@media (max-width: 1140px) {
  .dv-room { margin-left: -3%; width: 110%; }
  .dv-message p { max-width: 96%; }
  .dv-message .dv-button { gap: 15px; padding-inline: 18px; }
  .dv-actions { gap: 17px; }
  .dv-see { gap: 7px; }
}
@media (max-width: 1000px) {
  .dv-hero h1 { font-size: 6.96vw; }
  .dv-hero h1:lang(sk) { font-size: 6.54vw; }
  .dv-legend { top: 19px; }
  .dv-legend span { display: none; }
  .dv-message .dv-button, .dv-see { font-size: .9rem; }
  .dv-message .dv-button { gap: 9px; min-height: 49px; padding-inline: 15px; }
  .dv-hero__inside { min-height: 575px; }
}
@media (max-width: 850px) {
  .dv-hero__inside { grid-template-columns: 1fr; min-height: 0; gap: 42px; padding-block: clamp(37px, 7vw, 56px) 36px; }
  .dv-message, .dv-room { width: min(100%, 550px); margin-inline: auto; }
  .dv-message p { max-width: 46ch; font-size: clamp(1rem, 3.5vw, 1.16rem); margin-top: 21px; line-height: 1.5; }
  .dv-hero h1 { font-size: min(11.9vw, 4.45rem); letter-spacing: -.052em; line-height: 1.055; }
  .dv-hero h1:lang(sk) { font-size: min(11.82vw, 4.48rem); line-height: 1.09; }
  .dv-hero h1 span { display: inline; }
  .dv-hero h1 { text-wrap: initial; width: auto; }
  .dv-hero h1 em { display: inline; }
  .dv-actions { margin-top: 24px; gap: 6vw; }
  .dv-room .dv-legend { left: 0; top: 18px; }
  .dv-legend span { display: inline; }
}
@media (max-width: 465px) {
  .dv-legend { gap: 6px; font-size: .83rem; }
  .dv-legend span { padding-left: 6px; font-size: .7rem; }
  .dv-actions { gap: 18px; }
  .dv-message .dv-button { padding-inline: 16px; }
}
@media (max-width: 395px) {
  .dv-legend span { display: none; }
  .dv-message .dv-button, .dv-see { font-size: .84rem; }
}
@media (max-width: 355px) {
  .dv-actions { gap: 14px; }
  .dv-message .dv-button { padding-inline: 12px; }
  .dv-see .dv-arrow { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-see .dv-arrow { transition: transform .24s var(--dv-ease); }
  @media (hover: hover) and (pointer: fine) {
    .dv-see:hover .dv-arrow { transform: translateY(3px) rotate(90deg); }
  }
  .dv-message { animation: dv-type-in .54s var(--ease-out-quint) both; }
  .dv-room { animation: dv-arrive .72s var(--ease-out-quint) both; }
}
@keyframes dv-type-in { from { opacity: .35; transform: translateY(14px); } }
@keyframes dv-arrive { from { opacity: .45; transform: translateY(24px); } }
</style>
