<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'

const props = defineProps<{ active: boolean, autoplay: boolean }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const video = useTemplateRef<HTMLVideoElement>('video')
const tapping = shallowRef(false)
const playing = shallowRef(false)
const revealed = shallowRef(false)
const loading = shallowRef(false)
const progress = shallowRef(0)
let cue: ReturnType<typeof setTimeout> | undefined

function cancelTap() {
  clearTimeout(cue)
  tapping.value = false
}

function play() {
  // If the browser blocks muted playback the same button remains usable.
  loading.value = true
  video.value?.play().catch(() => { tapping.value = loading.value = false })
}

function toggle() {
  cancelTap()
  if (video.value?.paused) play()
  else video.value?.pause()
}

// Begin the gesture only once the glass has settled. Unmounting the
// media between visits also resets the rep when the film wraps around.
watch([() => props.active, () => props.autoplay], ([active, autoplay], _, onCleanup) => {
  if (!active) {
    video.value?.pause()
    revealed.value = false
    playing.value = false
    loading.value = false
    progress.value = 0
    return
  }
  if (!autoplay) {
    video.value?.pause()
    return
  }
  tapping.value = true
  cue = setTimeout(play, 1000)
  onCleanup(cancelTap)
})

function updateProgress() {
  const clip = video.value
  progress.value = clip?.duration && !clip.ended ? clip.currentTime / clip.duration : 0
}
</script>

<template>
  <div class="instruction" :class="{ tapping, playing, revealed, loading }">
    <img src="/assets/img/lat-pulldown.webp" alt="" width="600" height="335" draggable="false">
    <!-- One silent rep from the lat-pulldown catalog video, 7.92–12.92 s. -->
    <video
      v-if="active"
      ref="video"
      muted playsinline disablepictureinpicture
      :preload="autoplay ? 'auto' : 'none'"
      aria-hidden="true"
      @playing="playing = revealed = true; loading = false"
      @waiting="loading = true"
      @pause="playing = loading = false"
      @ended="playing = revealed = false"
      @timeupdate="updateProgress"
    >
      <source src="/assets/training/lat-pulldown.mp4" type="video/mp4">
      <source src="/assets/training/lat-pulldown.webm" type="video/webm">
    </video>
    <button
      type="button"
      :aria-label="t(playing ? 'training.pauseInstructions' : 'training.watchInstructions')"
      @click="toggle"
    >
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <!-- The ring stays while paused, so the button never moves under a finger. -->
        <circle v-if="revealed || loading" cx="16" cy="16" r="15" pathLength="1" :stroke-dashoffset="loading ? .75 : 1 - progress" />
        <path v-if="playing" d="M11.4 10.6h3.2v10.8h-3.2zM17.4 10.6h3.2v10.8h-3.2z" />
        <path v-else d="M12.4 10.4q0-1.5 1.3-.8l8.9 5.4q1.2 1 0 2l-8.9 5.4q-1.3.7-1.3-.8z" />
      </svg>
      <span>{{ t('training.watchInstructions') }}</span>
    </button>
    <i v-if="tapping" aria-hidden="true" @animationend.self="tapping = false" />
  </div>
</template>

<style scoped>
.instruction { position: relative; height: 51cqw; --disc: 17cqw; --top: 4cqw; }
img, video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  mask-image: linear-gradient(transparent, black 12%, black 62%, transparent);
}
video { opacity: 0; pointer-events: none; }
.revealed video { opacity: 1; }
.revealed img { opacity: 0; }
/* In the dark beside the machine, clear of the lift it explains. */
button {
  position: absolute;
  inset: 0 0 auto auto;
  width: 36cqw;
  padding: var(--top) 0 2cqw;
  display: grid;
  justify-items: center;
  gap: 1.8cqw;
  border: 0;
  background: none;
  color: white;
  font: 600 4.3cqw/1.12 var(--liftag-font-headline);
  letter-spacing: -.02em;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
}
svg {
  width: var(--disc);
  height: var(--disc);
  overflow: visible;
  border-radius: 50%;
  fill: currentColor;
  background: #15181be6;
  box-shadow: inset 0 0 0 .4cqw #ffffff61;
}
span { width: min-content; }
.revealed span { opacity: 0; }
button:focus-visible { outline: none; }
button:focus-visible svg { outline: .8cqw solid var(--chalk); outline-offset: 1cqw; }
@media (hover: hover) { button:hover svg { background: var(--chalk); color: var(--ink); } }
circle {
  fill: none;
  stroke: var(--liftag-primary);
  stroke-width: 2;
  stroke-dasharray: 1;
  transform-origin: center;
  transform: rotate(-90deg);
}
@media (prefers-reduced-motion: no-preference) {
  img, video, span { transition: opacity .24s; }
  svg { transition: color .2s, background-color .2s, scale .3s var(--ease); }
  button:active svg { scale: .9; transition-duration: .05s; }
  circle { transition: stroke-dashoffset .24s linear; }
  .loading circle { animation: seek .9s linear infinite; }
  .tapping:not(.playing) svg { animation: press .32s .82s ease-in-out; }
  i, i::before {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }
  i {
    width: 10cqw;
    aspect-ratio: 1;
    top: calc(var(--top) + var(--disc) / 2 - 5cqw);
    right: 13cqw;
    background: white;
    box-shadow: 0 0 0 1.4cqw #ffffff4d, 0 1cqw 3cqw #0009;
    animation: tap .84s .56s both;
  }
  i::before {
    content: '';
    inset: -1cqw;
    border: 1.1cqw solid var(--liftag-primary);
    animation: ripple .42s .96s both;
  }
}
@media (max-width: 760px), (max-aspect-ratio: 1/1) {
  .instruction { --disc: 25cqw; --top: 5cqw; height: 48cqw; }
  button { padding-bottom: 6cqw; }
  span { display: none; }
}
@keyframes seek { to { transform: rotate(270deg); } }
@keyframes press {
  50% { transform: scale(.9); background: var(--liftag-primary); color: var(--ink); }
}
@keyframes tap {
  0% { opacity: 0; transform: translate(11cqw, 21cqw) scale(1.35); }
  36% { opacity: .9; transform: translate(0) scale(1); }
  50% { opacity: 1; transform: scale(.64); }
  100% { opacity: 0; transform: scale(1.3); }
}
@keyframes ripple {
  from { opacity: 1; transform: scale(.55); }
  to { opacity: 0; transform: scale(3.35); }
}
</style>
