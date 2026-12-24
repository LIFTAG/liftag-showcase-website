<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { locale } = useSiteLocale()
const sticker = computed(() => `/assets/training/sticker${locale.value === 'sk' ? '-sk' : ''}.png`)

const film = useTemplateRef<HTMLElement>('film')
const video = useTemplateRef<HTMLVideoElement>('video')
const scanning = shallowRef(false)
const playing = shallowRef(false)
const elapsed = shallowRef(0)
function measureClip() {
  const clip = video.value
  if (clip?.duration) elapsed.value = Math.round(27 * clip.currentTime / clip.duration)
}
const open = shallowRef(false)
// The exercise name waits, dimmed, until the first scan finds it.
const armed = shallowRef(false)
const found = shallowRef(false)
let cut: ReturnType<typeof setTimeout> | undefined
let observer: IntersectionObserver | undefined

function play() {
  found.value = true
  // A blocked or failed clip leaves the wide shot and the button in place.
  video.value?.play().catch(() => { scanning.value = false })
}

// The beam crosses the tag, then the camera pushes in from the machine to the rep.
function scan(delay = 720) {
  if (scanning.value || !video.value) return
  scanning.value = true
  video.value.preload = 'auto'
  cut = setTimeout(play, delay)
}

function toggle() {
  if (playing.value) video.value?.pause()
  else if (open.value) play()
  else scan(matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : undefined)
}

onMounted(() => {
  let played = matchMedia('(prefers-reduced-motion: reduce)').matches
  armed.value = !played
  observer = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) {
      clearTimeout(cut)
      scanning.value = false
      video.value?.pause()
    }
    else if (!played) {
      played = true
      scan()
    }
  }, { threshold: .6 })
  if (film.value) observer.observe(film.value)
})
onBeforeUnmount(() => {
  clearTimeout(cut)
  observer?.disconnect()
})
</script>

<template>
  <section id="scan" class="scan" data-studio aria-labelledby="scan-title">
    <div class="container">
      <h2 class="display reveal" id="scan-title">{{ t('marketing.scan.title') }} <span>{{ t('marketing.scan.action') }}</span></h2>

      <div id="demo" class="scene" :class="{ scanning, open, armed, found }">
        <div class="tag">
          <div class="inlay" aria-hidden="true">
            <img data-travel="32" src="/assets/training/props/coil.webp" width="360" height="360" loading="lazy" alt="">
          </div>
          <div class="sticker" @click="toggle">
            <img :src="sticker" :alt="t('marketing.scan.tagAlt')" width="827" height="874" loading="lazy" decoding="async" draggable="false">
          </div>
          <button type="button" :class="{ opened: open }" @click="toggle">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path v-if="playing" d="M8 5v14M16 5v14" />
              <path v-else-if="open" d="m7 4 12 8-12 8z" />
              <path v-else d="M3 8V3h5m8 0h5v5m0 8v5h-5m-8 0H3v-5m0-4h18" />
            </svg>
            {{ t(`marketing.scan.${playing ? 'pause' : open ? 'play' : 'scan'}`) }}
          </button>
          <p>{{ t('marketing.scan.tag') }}</p>
        </div>

        <div ref="film" class="film">
          <img class="shot" src="/assets/img/lat-pulldown.webp" :alt="t('marketing.scan.machineAlt')" width="600" height="335" loading="lazy" decoding="async" draggable="false">
          <video
            ref="video"
            class="shot"
            muted playsinline disablepictureinpicture
            preload="none"
            aria-hidden="true"
            @playing="playing = open = true; scanning = false"
            @pause="playing = false"
            @timeupdate="measureClip"
            @ended="playing = open = false"
          >
            <source src="/assets/training/lat-pulldown.mp4" type="video/mp4">
            <source src="/assets/training/lat-pulldown.webm" type="video/webm">
          </video>
          <div class="film-scale" aria-hidden="true"><i v-for="i in 27" :key="i" :class="{ lit: i <= elapsed }" /></div>
          <span class="wire" aria-hidden="true" />
          <img class="mounted" :src="sticker" alt="" width="827" height="874" loading="lazy" decoding="async" draggable="false">
        </div>

        <div class="match">
          <h3>{{ t('marketing.scan.exercise') }}</h3>
          <p>{{ t('marketing.scan.opens') }}</p>
          <p>{{ t('marketing.scan.gymVideo') }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.scan {
  /* The film blends into this background, so nothing between the two may
     create a stacking context. */
  isolation: isolate;
  overflow: clip;
  padding-top: clamp(64px, 6.4vw, 96px);
  color: var(--liftag-chalk);
  background: radial-gradient(ellipse at 42% 65%, #1b2428, var(--liftag-ink) 57%);
}
.scene {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  margin-top: clamp(24px, 2.6vw, 40px);
}
p {
  margin: 0;
  font: 400 clamp(16px, 1.25vw, 18px)/1.5 var(--liftag-font-body);
  color: color-mix(in oklab, var(--liftag-chalk) 76%, transparent);
  text-wrap: pretty;
}

.tag { grid-area: 1 / 1 / 2 / 4; position: relative; z-index: 1; }
.sticker {
  position: relative;
  width: clamp(190px, 19.4vw, 280px);
  overflow: hidden;
  cursor: pointer;
  border-radius: 9% / 8.5%;
  transform: perspective(900px) rotateX(2deg) rotateY(13deg);
  transform-origin: left;
  box-shadow: 1px 1px #4a4d45, 2px 2px #34362f, 4px 4px #1d1f1a, 26px 38px 56px #000c;
  transition: transform .5s var(--ease-out-expo);
}
.sticker:active { transform: perspective(900px) rotateX(1deg) rotateY(4deg) scale(.985); }
.sticker img { width: 100%; height: auto; }
.sticker::after {
  content: '';
  position: absolute;
  inset: 0 0 auto;
  height: 34%;
  transform: translateY(-110%);
  border-bottom: 2px solid var(--liftag-primary);
  background: linear-gradient(transparent, rgb(204 255 0 / .3));
}
/* Above the shadow the sticker throws. */
.tag :is(p, button) { position: relative; z-index: 1; }
.tag p { margin-top: 18px; max-width: 19em; }
button {
  display: inline-flex;
  align-items: center;
  gap: .7em;
  min-height: 52px;
  margin-top: 24px;
  padding: 0 22px;
  border: 0;
  border-radius: 12px;
  color: var(--liftag-ink);
  background: var(--liftag-primary);
  box-shadow: inset 0 1px #ffffff80, inset 0 -1px #0005;
  font: 650 17px/1.1 var(--liftag-font-body);
  font-stretch: 112%;
  white-space: nowrap;
  transition: color .2s, background-color .2s, transform .3s var(--ease-out-expo);
}
button.opened { color: var(--liftag-chalk); background: #30322b; box-shadow: inset 0 1px #ffffff2e, inset 0 -1px #0007; }
button:active { transform: translateY(2px); }
button:focus-visible { outline: 2px solid var(--liftag-chalk); outline-offset: 4px; }
@media (hover: hover) {
  button:hover { color: var(--liftag-ink); background: var(--liftag-chalk); }
  .sticker:hover:not(:active) { transform: perspective(900px) rotateX(1deg) rotateY(5deg); }
}
svg { flex: none; width: 20px; fill: none; stroke: currentColor; stroke-width: 2; }

.film { grid-area: 1 / 3 / 2 / 11; position: relative; aspect-ratio: 600 / 335; }
.shot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  mix-blend-mode: lighten;
  mask-image:
    linear-gradient(90deg, transparent 3%, black 22% 84%, transparent),
    linear-gradient(transparent, black 9% 82%, transparent);
  mask-composite: intersect;
  /* The lifter is 1.73 times larger in the video. Scaling both shots around
     this point keeps the same person in the same place through the cut. */
  transform-origin: 49% 57%;
}
video { opacity: 0; pointer-events: none; transform: scale(.578); }
.open video { opacity: 1; transform: none; }
.open img.shot { transform: scale(1.73); }
.open :is(img.shot, .wire, .mounted) { opacity: 0; }
.wire {
  position: absolute;
  top: 44%;
  left: 7%;
  right: 67%;
  height: 1px;
  background: color-mix(in oklab, var(--liftag-chalk) 45%, transparent);
}
.wire::after {
  content: '';
  position: absolute;
  inset: -.5px 0;
  background: var(--liftag-primary);
  transform: scaleX(0);
  transform-origin: left;
}
.mounted {
  position: absolute;
  top: 44%;
  left: 34.7%;
  width: 2.7%;
  height: auto;
  transform: translate(-50%, -50%);
  border-radius: 9% / 8.5%;
  outline: 1px solid color-mix(in oklab, var(--liftag-chalk) 70%, transparent);
  outline-offset: 3px;
}
.scanning .mounted { outline-color: var(--liftag-primary); }

.match { grid-area: 1 / 9 / 2 / 13; align-self: end; position: relative; }
h3 {
  margin: 0 0 22px;
  font: 900 clamp(44px, 5.9vw, 88px)/.86 var(--liftag-font-display);
  font-stretch: 76%;
  letter-spacing: -.015em;
  text-transform: uppercase;
}
h3:lang(sk) { font-size: clamp(40px, 5.1vw, 75px); }
/* The scan carries on through the name. The padding keeps Slovak accents
   inside the painted box. */
.armed h3 {
  padding-block: .2em;
  margin-block: -.2em calc(22px - .2em);
  color: color-mix(in oklab, var(--liftag-chalk) 55%, var(--liftag-ink));
}
.armed.found h3 { color: var(--liftag-chalk); }
.match p + p { margin-top: 12px; }

@media (prefers-reduced-motion: no-preference) {
  .scanning .sticker::after { animation: beam .62s cubic-bezier(.45, 0, .3, 1); }
  .scanning .wire::after { animation: carry .26s .36s cubic-bezier(.6, 0, .8, .2) both; }
  .scanning .mounted { animation: read .5s .6s var(--ease-out-expo) both; }
  .shot { transition: transform .85s cubic-bezier(.7, 0, .15, 1), opacity .34s .2s; }
  :is(.wire, .mounted) { transition: opacity .3s .55s; }
  .open :is(.wire, .mounted) { transition: opacity .12s; }
  .armed.found h3 { transition: color .9s cubic-bezier(.45, 0, .2, 1); }
}
@keyframes beam { to { transform: translateY(300%); } }
@keyframes carry { to { transform: scaleX(1); } }
@keyframes read { from { outline-offset: 16px; } }

@media (max-width: 860px) {
  .scene { grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); column-gap: clamp(18px, 5vw, 40px); }
  .tag { display: contents; }
  .sticker { grid-area: 1 / 1 / 3 / 2; align-self: start; width: 100%; max-width: 280px; z-index: 1; }
  .tag p { grid-area: 1 / 2; margin: 0; align-self: end; }
  button { grid-area: 2 / 2; align-self: start; justify-content: center; min-height: 50px; margin-top: 14px; padding: 0 12px; gap: .5em; font-size: 16px; }
  /* Wider than the screen: the section trims the empty sides of the shot. */
  .film { grid-area: 3 / 1 / 4 / 3; justify-self: center; width: min(136vw, 800px); margin-top: 8px; }
  .wire { display: none; }
  .match { grid-area: 4 / 1 / 5 / 3; margin-top: clamp(-56px, -9vw, -28px); }
  .match p { max-width: 32em; }
  h3, h3:lang(sk) { margin-bottom: 16px; font-size: clamp(38px, 13.4vw, 92px); }
  .armed h3 { margin-bottom: calc(16px - .2em); }
}
h2 { font-size: clamp(56px, 8.7vw, 135px); font-stretch: 66%; line-height: .96; }
h2 span { color: var(--liftag-primary); }
h2:lang(sk) { font-size: clamp(49px, 7.3vw, 116px); }
.inlay {
  position: absolute;
  top: -6%;
  left: min(13.5vw, 200px);
  width: min(10vw, 145px);
  pointer-events: none;
  filter: drop-shadow(1px 15px 11px #0307098c);
}
.inlay img { width: 100%; height: auto; }
.film-scale {
  display: flex;
  gap: 1.15%;
  position: absolute;
  align-items: end;
  justify-content: center;
  inset: auto 24% 1.5%;
  opacity: 0;
}
.film-scale i { width: 1.6%; height: 6px; background: #e5e8e452; }
.film-scale i:nth-child(3n + 1) { height: 13px; }
.film-scale .lit { background: var(--liftag-primary); }
.open .film-scale { opacity: 1; }
@media (prefers-reduced-motion: no-preference) {
  .film-scale, .inlay { transition: opacity .4s, transform .6s var(--ease-out-expo); }
  .scene:is(.open, .scanning) .inlay { transform: translate(21%, -8%) rotate(18deg); }
  .scene:has(.sticker:hover) .inlay { transform: translate(26%, -8%) rotate(12deg); }
}
@media (max-width: 860px) {
  h2, h2:lang(sk) { font-size: clamp(42px, 12vw, 84px); }
  h2 span { display: block; }
  .scene { position: relative; margin-top: 40px; }
  .inlay { width: min(18vw, 114px); top: -27px; left: min(26%, 186px); }
  .film-scale { inset: auto 34% 10%; }
}
</style>
