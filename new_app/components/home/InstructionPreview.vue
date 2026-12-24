<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'

const props = defineProps<{ active: boolean, autoplay: boolean }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const video = useTemplateRef<HTMLVideoElement>('video')
const tapping = shallowRef(false)
const playing = shallowRef(false)
const revealed = shallowRef(false)
const progress = shallowRef(0)
let cue: ReturnType<typeof setTimeout> | undefined

function cancelTap() {
  clearTimeout(cue)
  tapping.value = false
}

function play() {
  // If the browser blocks muted playback the same button remains usable.
  video.value?.play().catch(() => { tapping.value = false })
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
  <div class="instruction" :class="{ tapping, playing, revealed }">
    <img src="/assets/img/lat-pulldown.webp" alt="" width="600" height="335" draggable="false">
    <!-- One silent rep from the lat-pulldown catalog video, 7.92–12.92 s. -->
    <video
      v-if="active"
      ref="video"
      muted playsinline disablepictureinpicture
      :preload="autoplay ? 'auto' : 'none'"
      aria-hidden="true"
      @playing="playing = revealed = true"
      @pause="playing = false"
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
        <circle v-if="playing" cx="16" cy="16" r="14" pathLength="1" :stroke-dashoffset="1 - progress" />
        <path v-if="playing" d="M11 10h3.5v12H11zM17.5 10H21v12h-3.5z" />
        <path v-else d="M9 5.6q0-2 2-1l17 10.1q1.9 1.3 0 2.6L11 27.4q-2 1-2-1z" />
      </svg>
      <span>{{ t('training.watchInstructions') }}</span>
    </button>
    <i v-if="tapping" aria-hidden="true" @animationend.self="tapping = false" />
  </div>
</template>

<style scoped>
.instruction { position: relative; height: 51cqw; }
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
button {
  position: absolute;
  top: 1.5cqw;
  right: 4cqw;
  height: 16cqw;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid #ffffff59;
  padding: 0 4cqw;
  border-radius: 12cqw;
  background: #080a0dcc;
  color: white;
  font: 650 5.4cqw/1 var(--liftag-font-headline);
  letter-spacing: -.025em;
  white-space: nowrap;
}
button::before { content: ''; position: absolute; inset: -2cqw -3cqw -4cqw; }
button:focus-visible { outline: 2px solid var(--liftag-primary); outline-offset: 2px; }
button:active { scale: .92; }
svg { width: 7cqw; fill: currentColor; }
span { margin-inline: 1cqw 1.5cqw; }
.playing button { width: 16cqw; padding: 0; border-color: transparent; }
.playing span { display: none; }
.playing svg { width: 13cqw; }
circle {
  fill: none;
  stroke: var(--liftag-primary);
  stroke-width: 2;
  stroke-dasharray: 1;
  transform-origin: center;
  transform: rotate(-90deg);
}
@media (prefers-reduced-motion: no-preference) {
  img, video { transition: opacity .24s; }
  circle { transition: stroke-dashoffset .24s linear; }
  .tapping:not(.playing) button { animation: press .32s .82s ease-in-out; }
  i, i::before {
    position: absolute;
    border-radius: 50%;
    pointer-events: none;
  }
  i {
    width: 10cqw;
    aspect-ratio: 1;
    top: 4.5cqw;
    right: 20cqw;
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
