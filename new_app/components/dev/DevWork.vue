<script setup lang="ts">
import type { DevService } from '~/content/dev/service'

const props = defineProps<{ items: DevService['proof'] }>()
const { href } = useSiteLocale()
const text = useDevText()
const ready = useDevReady()
const active = shallowRef(1)
const media = [
  { src: '/assets/videos/gym-scan-flow.mp4', poster: '/assets/screens/qr-scan-560.webp', length: '0:06' },
  { src: '/images/dev/dashboard.mp4', poster: '/images/dev/dashboard.webp', length: '0:22' },
  { src: '/images/dev/coach.mp4', poster: '/images/dev/coach.webp', length: '0:18' },
]
const example = computed(() => props.items[active.value]!)
const recording = computed(() => media[active.value]!)
const player = useTemplateRef<HTMLVideoElement>('player')
const started = shallowRef(false)
const replay = shallowRef(false)
const failed = shallowRef(false)

function select(index: number) {
  if (index === active.value) return
  player.value?.pause()
  active.value = index
  replay.value = false
  started.value = false
  failed.value = false
}

async function play() {
  const video = player.value
  if (!video) return
  failed.value = false
  started.value = true
  try {
    if (!video.hasAttribute('src')) video.src = recording.value.src
    if (replay.value) video.currentTime = 0
    replay.value = false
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
  <section id="work" class="dv-section dv-work" aria-labelledby="work-title">
    <div class="dv-container dv-showcase">
      <div class="dv-work__title dv-reveal">
        <p class="dv-eyebrow">{{ text('work') }}</p>
        <h2 id="work-title" class="dv-heading">{{ text('proofTitle') }}</h2>
        <p class="dv-body">{{ text('proofIntro') }}</p>
      </div>
      <div class="dv-choices" role="group" :aria-label="text('proofLabel')">
        <button v-for="(item, i) of items" :key="item.path" type="button" :aria-pressed="active === i"
          aria-controls="work-video" :disabled="!ready" @click="select(i)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
            <g v-if="i === 0"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/></g>
            <g v-else-if="i === 1"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M12 17v3m-4 0h8M5.5 13l4-4 3 2 5-4"/></g>
            <g v-else><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a7 5 0 0 1 14 0v1M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5v1"/></g>
          </svg>
          {{ item.title }} <span>{{ media[i]!.length }}</span><DevArrow />
        </button>
      </div>
      <div id="work-video" class="dv-media" :class="{ 'is-phone': active === 0 }">
        <div class="dv-viewer">
          <template v-if="active === 0">
            <img src="/assets/screens/active-session-360.webp" loading="lazy" alt="" width="360" height="781" />
            <img src="/assets/screens/log-set-360.webp" loading="lazy" alt="" width="360" height="781" />
          </template>
          <div :key="active" class="dv-window">
            <video ref="player" :poster="recording.poster" preload="none" :controls="started"
              playsinline muted :aria-label="example.title" :aria-describedby="'proof-' + active"
              @ended="replay = true" @playing="replay = false" />
            <component :is="ready ? 'button' : 'a'" v-if="!started || replay" class="dv-run"
              :type="ready ? 'button' : undefined" :href="ready ? undefined : recording.src"
              :aria-label="text(replay ? 'replay' : 'play') + ' · ' + example.title" @click="ready && play()">
              <svg v-if="replay" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg>
              <svg v-else width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6 4a1 1 0 0 1 1.53-.85l13 8a1 1 0 0 1 0 1.7l-13 8A1 1 0 0 1 6 20z" />
              </svg>
            </component>
          </div>
        </div>
        <div class="dv-example" aria-live="polite">
          <p v-if="failed" role="alert">{{ text('recordingFailed') }}</p>
          <p v-else class="dv-recording">{{ text('recording') }}</p>
          <div v-for="(item, i) in items" v-show="active === i" :key="item.path">
            <p :id="'proof-' + i">{{ item.body }}</p>
            <a class="dv-link" :href="href(item.path)">{{ item.link }} <DevArrow /></a>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-work { background: oklch(20% .006 144); overflow: clip; }
.dv-showcase {
  display: grid;
  grid-template-columns: minmax(0, .87fr) minmax(0, 1.53fr);
  column-gap: clamp(44px, 7vw, 134px);
  align-content: center;
}
.dv-work__title { align-self: end; }
.dv-work__title h2 { font-size: clamp(3rem, 4.9vw, 5.65rem); }
.dv-work__title .dv-body { margin-top: 21px; max-width: 46ch; }
.dv-choices { margin-top: clamp(32px, 3.6vw, 66px); border-top: 1px solid var(--dv-line); }
.dv-choices button {
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.1vw, 24px);
  width: 100%;
  text-align: left;
  color: var(--dv-muted);
  font: 520 clamp(1.02rem, 1.34vw, 1.5rem)/1.3 var(--dv-display);
  letter-spacing: -.033em;
  background: none;
  border: none;
  border-bottom: 1px solid var(--dv-line);
  padding: clamp(17px, 1.7vw, 32px) 5px clamp(17px, 1.7vw, 32px) 0;
}
.dv-choices svg { flex: none; }
.dv-choices span { margin-left: auto; font: var(--dv-fine); letter-spacing: 0; }
.dv-choices .dv-arrow { opacity: .46; transform: rotate(45deg); }
.dv-choices button[aria-pressed=true] { color: var(--dv-fg); }
.dv-choices button[aria-pressed=true] svg { color: var(--dv-accent); opacity: 1; transform: none; }
.dv-media { grid-area: 1/2/3/3; align-self: center; min-width: 0; }
.dv-viewer { position: relative; display: grid; place-items: center; aspect-ratio: 1.815; isolation: isolate; }
.dv-viewer::before {
  content: '';
  position: absolute;
  inset: -23% -20%;
  z-index: -1;
  background: radial-gradient(ellipse at 60% 48%, oklch(63% .039 121 / .33), transparent 67%);
}
.dv-window {
  position: relative;
  display: flex;
  width: 100%;
  border-radius: 2% / 3.6%;
  overflow: hidden;
  border: clamp(5px, .7vw, 11px) solid oklch(12% .005 124);
  box-shadow: 0 0 0 1px rgb(240 245 238 / .42), 0 0 0 2px rgb(10 11 12 / .83), 0 30px 42px -24px rgb(2 5 2 / .62);
  background: var(--dv-bg);
}
.dv-window video { width: 100%; aspect-ratio: 1440 / 772; object-fit: cover; }
.is-phone .dv-window { width: 26.5%; border-radius: 13% / 6%; border-width: clamp(3px,.41vw,7px); }
.is-phone video { aspect-ratio: 620 / 1344; }
.dv-viewer img {
  position: absolute;
  width: 23%;
  height: auto;
  border-radius: 13% / 6%;
  box-shadow: 0 0 0 1px rgb(235 241 235 / .44), 0 20px 30px -14px rgb(4 7 3 / .46);
}
.dv-viewer img:first-child { transform: translateX(-119%) rotate(-7deg); }
.dv-viewer img:nth-child(2) { transform: translateX(119%) rotate(7deg); }
.dv-run {
  position: absolute;
  inset: 0;
  margin: auto;
  width: clamp(54px, 5.15vw, 86px);
  aspect-ratio: 1;
  height: fit-content;
  border-radius: 50%;
  border: 0;
  padding: 0;
  display: grid;
  place-items: center;
  background: var(--dv-accent);
  color: var(--dv-bg);
  box-shadow: 0 4px 16px rgb(2 5 2 / .37);
}
.dv-run:focus-visible { outline: 3px solid var(--dv-fg); }
.dv-example { margin-top: clamp(24px, 2.6vw, 46px); position: relative; }
.dv-example > p { font: var(--dv-fine); color: var(--dv-sub); }
.dv-example > div { margin-top: 8px; display: flex; align-items: start; gap: 5%; justify-content: space-between; }
.dv-example > div p { font-size: clamp(.94rem, 1.06vw, 1.125rem); line-height: 1.52; max-width: 48ch; }
.dv-example .dv-link { font-size: .88rem; flex-shrink: 0; margin-top: -9px; }
@media (max-width: 1100px) {
  .dv-showcase { column-gap: 5%; grid-template-columns: 1fr 1.44fr; }
  .dv-example > div { display: block; }
  .dv-example .dv-link { margin-top: 8px; }
  .dv-work__title h2 { font-size: 4.83vw; }
}
@media (max-width: 850px) {
  .dv-showcase { display: flex; flex-direction: column; }
  .dv-work__title { align-self: stretch; }
  .dv-work__title .dv-body { max-width: 58ch; }
  .dv-work__title h2 { font-size: clamp(2.4rem, 9.84vw, 4.5rem); }
  .dv-media { margin-top: 35px; width: 100%; }
  .dv-example > div p { max-width: 58ch; }
  .dv-choices { margin-top: 25px; }
  .dv-choices button { padding-block: 14px; }
}
@media (hover: hover) and (pointer: fine) {
  .dv-choices button:hover { color: var(--dv-fg); }
  .dv-run:hover { background: var(--dv-fg); }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-window { animation: dv-frame-in .25s var(--ease-out-quart); }
  .dv-example > div { animation: dv-text-in .23s var(--ease-out-quart); }
  .dv-viewer > img { animation: dv-spread .4s var(--ease-out-quint); }
  .dv-run, .dv-choices .dv-arrow { transition: transform 230ms var(--ease-out-quart); }
  @media (hover: hover) and (pointer: fine) {
    .dv-run:hover { transform: scale(1.055); }
  }
}
@keyframes dv-frame-in { from { opacity: .34; transform: translateY(8px) scale(.99); } }
@keyframes dv-text-in { from { opacity: .3; transform: translateY(4px); } }
@keyframes dv-spread { from { opacity: .75; transform: translateX(0); } }
</style>
