<script setup lang="ts">
defineProps<{ intro: string }>()
const text = useDevText()
const { locale } = useSiteLocale()
const screens = [
  { title: 'overview', file: 'ops' },
  { title: 'memberView', file: 'member' },
  { title: 'entryView', file: 'access' },
] as const
const current = shallowRef(0)
const screenTitle = computed(() => text(screens[current.value]!.title))
let touchX = 0
let touchY = 0

function step(direction: number) {
  current.value = (current.value + direction + screens.length) % screens.length
}
function onTouch(event: TouchEvent) {
  touchX = event.touches[0]!.clientX
  touchY = event.touches[0]!.clientY
}
function onSwipe(event: TouchEvent) {
  const delta = event.changedTouches[0]!.clientX - touchX
  const vertical = event.changedTouches[0]!.clientY - touchY
  if (!event.touches.length && Math.abs(delta) > Math.max(40, Math.abs(vertical))) {
    if (event.cancelable) event.preventDefault()
    step(delta < 0 ? 1 : -1)
  }
}
</script>

<template>
  <section class="dv-hero" aria-labelledby="dev-title">
    <div class="dv-container dv-hero__inside">
      <div class="dv-message">
        <p class="dv-eyebrow">{{ text('heroTag') }}</p>
        <h1 id="dev-title">
          <span>{{ text('heroFirst') + ' ' }}</span>
          <em>{{ text('heroSecond') }}</em>
        </h1>
        <p class="dv-intro">{{ intro }}</p>
        <div class="dv-actions">
          <a class="dv-button" href="#brief">{{ text('start') }} <DevArrow /></a>
          <a class="dv-see" href="#work">
            <span class="dv-play"><svg viewBox="0 0 16 16" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M4 2.8a.7.7 0 0 1 1.06-.6l8.4 5.2a.7.7 0 0 1 0 1.2l-8.4 5.2A.7.7 0 0 1 4 13.2z"/></svg></span>
            {{ text('see') }}
          </a>
        </div>
      </div>
      <a class="dv-explore" href="#services"><DevArrow />{{ text('explore') }}</a>
    </div>

    <div class="dv-scene" role="group" :aria-label="text('screens')">
      <div class="dv-photo">
        <img class="dv-backdrop" src="/images/dev/gym-floor.webp" width="1672" height="941"
          fetchpriority="high" :alt="text('phoneAlt')" />
        <button class="dv-device" type="button" :aria-label="text('next') + ' · ' + screenTitle"
          @click="step(1)" @touchstart.passive="onTouch" @touchend="onSwipe">
          <img v-for="(screen, i) in screens" :key="screen.file" class="dv-screen"
            :class="{ 'is-on': i === current, 'is-behind': i === (current + screens.length - 1) % screens.length }"
            :src="'/images/dev/' + screen.file + '-' + locale + '.webp'" width="640" height="1390"
            :fetchpriority="i ? 'low' : 'high'" alt="" />
        </button>
      </div>
      <div class="dv-picker">
        <button type="button" :aria-label="text('previous')" @click="step(-1)"><DevArrow /></button>
        <div class="dv-caption" aria-live="polite" aria-atomic="true">
          <span class="dv-count">0{{ current + 1 }}<span> / 03</span></span>
          <span class="dv-caption__name">{{ screenTitle }}</span>
        </div>
        <button type="button" :aria-label="text('next')" @click="step(1)"><DevArrow /></button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-hero {
  --stage: clamp(638px, min(59vw, calc(100svh - var(--dv-bar) - 1px)), 1050px);
  position: relative;
  overflow: clip;
  isolation: isolate;
  background: var(--dv-bg);
}
.dv-hero__inside {
  min-height: var(--stage);
  display: grid;
  align-items: center;
  position: relative;
  pointer-events: none;
  padding-block: 74px 96px;
}
.dv-message { width: fit-content; pointer-events: auto; }
.dv-eyebrow { color: var(--dv-fg); }
.dv-hero h1 {
  margin: clamp(24px, 2.3vw, 42px) 0 clamp(22px, 2.15vw, 40px);
  font: 700 clamp(4.7rem, 7.72vw, 9rem)/.99 var(--dv-display);
  letter-spacing: -.01em;
  text-transform: uppercase;
}
.dv-hero h1 span, .dv-hero h1 em { display: block; }
.dv-hero h1 em {
  color: var(--dv-accent);
  font-style: normal;
  transform-origin: bottom left;
  transform: skew(-9deg);
  margin-left: -.018em;
}
.dv-hero h1:lang(sk) { font-size: clamp(4.5rem, 7.52vw, 9rem); line-height: 1.08; }
.dv-intro { max-width: min(41vw, 510px); font-size: clamp(1.05rem, 1.38vw, 1.35rem); line-height: 1.52; color: oklch(86% .004 124); text-wrap: balance; }
.dv-actions { display: flex; align-items: center; flex-wrap: wrap; margin-top: clamp(28px, 2.9vw, 50px); gap: clamp(22px, 2.2vw, 44px); }
.dv-actions a, .dv-explore { pointer-events: auto; }
.dv-see, .dv-explore { display: inline-flex; align-items: center; font-weight: 610; gap: 12px; text-decoration: none; }
.dv-see { min-height: 48px; }
.dv-play {
  display: grid;
  place-items: center;
  width: 39px;
  height: 39px;
  border: 1px solid rgb(236 243 235 / .48);
  border-radius: 50%;
  transition: color .18s ease-out, border-color .18s ease-out;
}
.dv-explore {
  position: absolute;
  bottom: 3.8%;
  left: 0;
  font: 600 .68rem var(--liftag-font-mono);
  text-transform: uppercase;
  letter-spacing: .13em;
  color: var(--dv-muted);
  min-height: 44px;
}
.dv-explore svg { transform: rotate(90deg); color: var(--dv-accent); }
.dv-scene {
  position: absolute;
  z-index: -1;
  inset: auto 0 0 auto;
  height: var(--stage);
  aspect-ratio: 1672 / 941;
}
.dv-photo, .dv-backdrop { width: 100%; height: 100%; }
.dv-photo::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(90deg, var(--dv-bg) 0%, rgb(10 11 10 / .64) 31%, transparent 60%),
    linear-gradient(0deg, rgb(5 6 6 / .94), transparent 16%);
  pointer-events: none;
}
.dv-photo { position: relative; }
.dv-device {
  /* Match the photographed display in 1672 × 941 coordinates. The two
     basis vectors follow its top and left edges, even when the image scales. */
  position: absolute;
  top: 7.33%;
  left: 66.09%;
  width: 19.74%;
  height: 75.98%;
  padding: 0;
  background: var(--dv-bg);
  border: none;
  border-radius: 13% / 6%;
  overflow: hidden;
  transform-origin: 0 0;
  transform: matrix(1,.104,-.1215,1,0,0);
  isolation: isolate;
  touch-action: pan-y pinch-zoom;
}
.dv-device::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(122deg, rgb(249 250 250 / .07), transparent 36%);
  pointer-events: none;
}
.dv-screen {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity .16s ease-out;
}
.dv-screen.is-on { opacity: 1; }
.dv-picker {
  position: absolute;
  bottom: 3.8%;
  left: 72.9%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 20px;
}
.dv-picker button {
  width: 44px;
  height: 44px;
  background: rgb(9 11 11 / .3);
  border: 1px solid rgb(238 240 235 / .4);
  border-radius: 50%;
  color: var(--dv-fg);
  display: grid;
  place-items: center;
  transition: color .16s ease-out, background-color .16s ease-out;
}
.dv-picker button:first-child svg { transform: rotate(180deg); }
.dv-caption { white-space: nowrap; display: flex; align-items: center; gap: 16px; }
.dv-count { color: var(--dv-accent); font: 600 .78rem var(--liftag-font-mono); }
.dv-count span { color: var(--dv-muted); }
.dv-caption__name { min-width: 7.8em; font-weight: 580; font-size: .9rem; }
.dv-caption__name:lang(sk) { min-width: 11em; }
@media (hover: hover) and (pointer: fine) {
  .dv-see:hover .dv-play { border-color: var(--dv-accent); color: var(--dv-accent); }
  .dv-picker button:hover { color: var(--dv-bg); background: var(--dv-fg); }
}
@media (prefers-reduced-motion: no-preference) {
  @media (hover: hover) and (pointer: fine) {
    .dv-device::before {
      content: '';
      position: absolute;
      z-index: 1;
      pointer-events: none;
      inset: -5% -45%;
      background: linear-gradient(110deg, transparent 38%, rgb(245 249 242 / .12) 48%, transparent 58%);
      transform: translateX(-85%);
    }
    .dv-device:hover::before { transform: translateX(85%); transition: transform 650ms var(--ease-out-quart); }
  }
  .dv-message > *, .dv-hero h1 span { animation: dv-appear .6s var(--ease-out-quint) backwards; }
  .dv-hero h1 { animation-delay: 50ms; }
  .dv-intro { animation-delay: .12s; }
  .dv-actions { animation-delay: .18s; }
  .dv-screen { transform: translateX(14%); transition: opacity .16s ease-out, transform .26s var(--ease-out-quart); }
  .dv-screen.is-behind { transform: translateX(-14%); }
  .dv-screen.is-on { transform: none; }
  @supports (animation-timeline: view()) {
    .dv-hero { view-timeline-name: --hero; }
    .dv-photo { animation: dv-depth linear both; animation-timeline: --hero; animation-range: exit 0% exit 100%; transform-origin: 73% 45%; }
  }
}
@keyframes dv-appear { from { opacity: .15; transform: translateY(14px); } }
@keyframes dv-depth { to { transform: translateY(12%) scale(1.065); } }
@media (min-width: 1840px) {
  .dv-scene { right: calc(50% - 930px); mask-image: linear-gradient(90deg, black 84%, transparent); }
}
@media (min-width: 901px) and (max-width: 1110px) {
  .dv-hero { --stage: 58vw; }
  .dv-hero__inside { padding-block: 48px 80px; }
  .dv-hero h1 { font-size: 7.65vw; }
  .dv-intro { font-size: 1rem; }
  .dv-picker { gap: 12px; bottom: 2%; }
  .dv-caption { gap: 8px; }
}
@media (max-width: 900px) {
  .dv-hero { display: flex; flex-direction: column; --stage: clamp(393px, 99vw, 590px); }
  .dv-hero__inside { min-height: auto; padding-block: clamp(38px, 7vw, 66px) 0; }
  .dv-hero h1 { margin-block: 22px 18px; font-size: 13vw; }
  .dv-hero h1:lang(sk) { font-size: 12.7vw; }
  .dv-intro { max-width: 32rem; font-size: clamp(1rem, 2.8vw, 1.25rem); }
  .dv-actions { margin-top: 24px; }
  .dv-explore { display: none; }
  .dv-scene { position: relative; align-self: center; margin-top: 18px; width: 100%; overflow: hidden; }
  .dv-photo { position: absolute; width: auto; aspect-ratio: 1672 / 941; right: min(0px, calc(50% - 189px)); }
  .dv-photo::after { background: linear-gradient(0deg, var(--dv-bg) 0%, transparent 19%, transparent 88%, var(--dv-bg)); }
  .dv-picker { left: max(50%, calc(100% - 284px)); gap: 15px; bottom: 1.5%; }
  .dv-caption { gap: 12px; }
  .dv-caption__name, .dv-count { font-size: .78rem; }
}
@media (max-width: 530px) {
  .dv-hero h1, .dv-hero h1:lang(sk) { font-size: 12.95vw; }
  .dv-intro { line-height: 1.46; text-wrap: pretty; }
  .dv-actions { gap: 18px; }
  .dv-actions .dv-button { font-size: .9rem; padding: 0 18px; gap: 12px; min-height: 50px; }
  .dv-see { gap: 9px; font-size: .88rem; }
  .dv-play { width: 32px; height: 32px; }
}
@media (max-width: 360px) {
  .dv-hero h1, .dv-hero h1:lang(sk) { font-size: 12.55vw; }
  .dv-picker { gap: 8px; }
  .dv-caption { flex-direction: column; gap: 2px; text-align: center; }
  .dv-actions { gap: 13px; }
  .dv-actions .dv-button { padding: 0 14px; gap: 7px; }
  .dv-see { font-size: .8rem; }
}
</style>
