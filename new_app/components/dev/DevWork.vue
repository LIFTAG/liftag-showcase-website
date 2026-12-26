<script setup lang="ts">
import type { DevService } from '~/content/dev/service'

const props = defineProps<{ items: DevService['proof'] }>()
const { href } = useSiteLocale()
const text = useDevText()
const active = shallowRef(1)
const media = [
  { src: '/assets/videos/gym-scan-flow.mp4', poster: '/assets/screens/qr-scan-560.webp' },
  { src: '/images/dev/dashboard.mp4', poster: '/images/dev/dashboard.webp' },
  { src: '/images/dev/coach.mp4', poster: '/images/dev/coach.webp' },
]
const example = computed(() => props.items[active.value]!)
const recording = computed(() => media[active.value]!)
const player = useTemplateRef<HTMLVideoElement>('player')
const started = shallowRef(false)
const failed = shallowRef(false)

function select(index: number) {
  if (index === active.value) return
  player.value?.pause()
  active.value = index
  started.value = false
  failed.value = false
}

async function play() {
  const video = player.value
  if (!video) return
  failed.value = false
  started.value = true
  try {
    video.src = recording.value.src
    await video.play()
    if (video === player.value) video.focus({ preventScroll: true })
  } catch {
    if (video === player.value) {
      started.value = false
      failed.value = true
    }
  }
}
</script>

<template>
  <section id="work" class="dv-section dv-work dv-light" aria-labelledby="work-title">
    <div class="dv-container">
      <div class="dv-work__title dv-reveal">
        <p class="dv-eyebrow">{{ text('work') }}</p>
        <h2 id="work-title" class="dv-heading">{{ text('proofTitle') }}</h2>
      </div>
      <p class="dv-body">{{ text('proofIntro') }}</p>

      <div class="dv-showcase">
        <div class="dv-choices" role="group" :aria-label="text('proofLabel')">
          <button v-for="(item, i) of items" :key="item.title" type="button" :aria-pressed="active === i" @click="select(i)">
            {{ item.title }}
          </button>
        </div>
        <div class="dv-media" :class="{ 'is-phone': active === 0 }">
          <div class="dv-viewer">
            <template v-if="active === 0">
              <img src="/assets/screens/active-session-360.webp" loading="lazy" alt="" width="360" height="781" />
              <img src="/assets/screens/log-set-360.webp" loading="lazy" alt="" width="360" height="781" />
            </template>
            <div :key="active" class="dv-window">
              <video ref="player" :poster="recording.poster" preload="none" :controls="started"
                playsinline muted :aria-label="example.title" :aria-describedby="'proof-' + active" />
              <button v-if="!started" class="dv-run" type="button" :aria-label="text('play') + ' · ' + example.title" @click="play">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M5 3.8a1 1 0 0 1 1.53-.85l14 8.2a1 1 0 0 1 0 1.7l-14 8.2A1 1 0 0 1 5 20.2z" />
                </svg>
              </button>
            </div>
          </div>
          <p v-if="failed" role="alert">{{ text('recordingFailed') }}</p>
          <p v-else class="dv-recording">{{ text('recording') }}</p>
        </div>
        <div class="dv-example" aria-live="polite">
          <div v-for="(item, i) in items" v-show="active === i" :key="item.path">
            <h3>{{ item.title }}</h3>
            <p :id="'proof-' + i" class="dv-body">{{ item.body }}</p>
            <a class="dv-link" :href="href(item.path)">{{ item.link }} <DevArrow /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-work { --dv-bg: var(--liftag-primary); --dv-muted: oklch(31% .03 120); }
.dv-work__title + p { max-width: 46ch; margin-top: 20px; }
.dv-showcase { display: grid; grid-template-columns: 1.68fr 1fr; column-gap: 7%; align-items: center; }
.dv-choices {
  grid-column: 1 / -1;
  display: flex;
  gap: clamp(32px, 3.5vw, 72px);
  border-bottom: 1px solid var(--dv-line);
  margin: clamp(22px, 3.3vw, 56px) 0 clamp(36px, 4vw, 70px);
}
.dv-choices button {
  position: relative;
  color: var(--dv-muted);
  font-size: clamp(.95rem, 1.35vw, 1.4rem);
  font-weight: 580;
  letter-spacing: -.03em;
  background: none;
  border: none;
  padding: 18px 0;
}
.dv-choices button::after {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  height: 3px;
  background: currentColor;
  opacity: 0;
  transform-origin: left center;
}
.dv-choices button[aria-pressed=true] { color: var(--dv-fg); }
.dv-choices button[aria-pressed=true]::after { opacity: 1; }
.dv-viewer { position: relative; display: grid; place-items: center; aspect-ratio: 1.82; }
.dv-window {
  position: relative;
  display: flex;
  width: 100%;
  border-radius: 2.3% / 4.2%;
  overflow: hidden;
  border: clamp(4px, .7vw, 10px) solid oklch(13% .005 124);
  box-shadow: 0 0 0 1px rgb(240 245 238 / .5), 0 0 0 2px var(--dv-fg), 0 28px 42px -24px rgb(20 30 4 / .48);
  background: var(--dv-fg);
}
.dv-window video { width: 100%; aspect-ratio: 1440 / 772; object-fit: cover; }
.is-phone .dv-window { width: 26.5%; border-radius: 13% / 6%; border-width: clamp(3px,.41vw,7px); }
.is-phone video { aspect-ratio: 620 / 1344; }
.dv-viewer img {
  position: absolute;
  width: 23%;
  height: auto;
  border-radius: 13% / 6%;
  box-shadow: 0 0 0 2px var(--dv-fg), 0 20px 30px -14px rgb(20 30 4 / .37);
}
.dv-viewer img:first-child { transform: translateX(-119%) rotate(-7deg); }
.dv-viewer img:nth-child(2) { transform: translateX(119%) rotate(7deg); }
.dv-run {
  position: absolute;
  inset: 0;
  margin: auto;
  width: clamp(54px, 5.2vw, 90px);
  aspect-ratio: 1;
  height: fit-content;
  border-radius: 50%;
  border: 0;
  padding: 0;
  display: grid;
  place-items: center;
  background: var(--dv-bg);
  color: var(--dv-fg);
  box-shadow: 0 10px 24px rgb(2 5 2 / .4);
}
.dv-run:focus-visible { outline: 3px solid var(--dv-bg); }
.dv-media p { margin-top: 24px; color: var(--dv-muted); font: 550 .69rem/1.45 var(--liftag-font-mono); text-align: center; }
.dv-example h3 { font: 700 clamp(2.5rem, 4.25vw, 5.5rem)/1.08 var(--dv-display); letter-spacing: -.015em; text-transform: uppercase; }
.dv-example p { margin: 20px 0; max-width: 37ch; color: var(--dv-fg); }
.dv-example a { text-decoration: underline; }
@media (max-width: 800px) {
  .dv-showcase { grid-template-columns: 1fr; }
  .dv-choices { justify-content: space-between; gap: 12px; }
  .dv-choices button { font-size: clamp(.78rem, 2.65vw, 1rem); }
  .dv-example { margin-top: 34px; }
  .dv-example p { max-width: 56ch; margin-block: 12px; }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-window { animation: dv-frame-in .36s var(--ease-out-quart); }
  .dv-example > div { animation: dv-text-in .3s var(--ease-out-quart); }
  .dv-viewer > img { animation: dv-spread .46s var(--ease-out-quint); }
  .dv-run { transition: transform 230ms var(--ease-out-quart); }
  .dv-choices button::after { transform: scaleX(.72); transition: transform 210ms var(--ease-out-quart), opacity 150ms ease-out; }
  .dv-choices button[aria-pressed=true]::after { transform: scaleX(1); }
  @media (hover: hover) and (pointer: fine) {
    .dv-run:hover { transform: scale(1.09); }
    .dv-choices button:not([aria-pressed=true]):hover::after { opacity: .35; }
  }
}
@keyframes dv-frame-in { from { opacity: .4; transform: scale(.967); } }
@keyframes dv-text-in { from { opacity: .25; transform: translateY(10px); } }
@keyframes dv-spread { from { opacity: .25; transform: translateX(0) rotate(0); } }
</style>
