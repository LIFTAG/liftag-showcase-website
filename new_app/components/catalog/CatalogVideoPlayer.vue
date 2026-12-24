<script setup lang="ts">
/**
 * Exercise hero media, mirroring the app's Focus header: photo first, one tap
 * morphs it into the instruction video. Desktop hover plays a muted preview
 * the same way catalog tiles do on /exercises. Handles HLS playlists (hls.js
 * where MSE is needed), plain files, and YouTube embeds.
 */
import type Hls from 'hls.js'
import { CATALOG_VIDEOS_ENABLED, catalogMediaAspectRatio } from '~/utils/catalogVideo'
import { en, sk } from '~/i18n/messages/catalogMedia'
import { canUseNativeHls } from '~/utils/exerciseVideoLanguage'
import { exerciseHlsConfig, exerciseHlsRequestUrl } from '~/utils/exerciseHls'

const props = defineProps<{
  videoUrl: string | null
  poster: string | null
  name: string
}>()

const { locale } = useSiteLocale()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const language = useVideoLanguage(locale)

const enabledVideoUrl = computed(() => (CATALOG_VIDEOS_ENABLED ? props.videoUrl : null))

const emit = defineEmits<{
  playing: [value: boolean]
}>()

const playing = ref(false)
const playbackFailed = ref(false)
const ended = ref(false)
const posterFailed = ref(false)
const posterRatio = shallowRef<number | null>(null)
const posterRef = useTemplateRef<HTMLImageElement>('poster')
const cinemaViewport = ref(false)
const cinemaDismissed = ref(false)
const videoRef = ref<HTMLVideoElement | null>(null)
const previewRef = ref<HTMLVideoElement | null>(null)
const previewMounted = ref(false)
const previewVisible = ref(false)
const previewCapable = ref(false)
const hovering = ref(false)
const showMuteHint = computed(() =>
  previewCapable.value && Boolean(enabledVideoUrl.value) && !playing.value && hovering.value,
)
let hls: Hls | null = null
let previewHls: Hls | null = null
let cinemaQuery: MediaQueryList | null = null
let pointerQuery: MediaQueryList | null = null
let motionQuery: MediaQueryList | null = null
let playbackRequest = 0
let previewRequest = 0
let previewLeaveTimer: ReturnType<typeof setTimeout> | null = null

function clearPreviewLeaveTimer() {
  if (!previewLeaveTimer) return
  clearTimeout(previewLeaveTimer)
  previewLeaveTimer = null
}

watch(() => props.poster, () => {
  posterFailed.value = false
  posterRatio.value = null
})

function applyPosterRatio(img: HTMLImageElement) {
  posterRatio.value = catalogMediaAspectRatio(img.naturalWidth, img.naturalHeight)
}

function onPosterLoad(event: Event) {
  const img = event.currentTarget
  if (img instanceof HTMLImageElement) applyPosterRatio(img)
}

watch(posterRef, (img) => {
  if (img?.complete) applyPosterRatio(img)
}, { immediate: true })

const mediaStyle = computed<Record<string, string> | undefined>(() => {
  const ratio = posterRatio.value
  if (ratio == null) return undefined
  return { '--media-ar': String(ratio) }
})

/** Native Fullscreen needs a fresh gesture after rotation. Use a CSS cinema
 *  view only for phone-shaped coarse-pointer viewports, never desktop. */
const isCinema = computed(() => playing.value && cinemaViewport.value && !cinemaDismissed.value)

function syncCinemaViewport() {
  cinemaViewport.value = Boolean(cinemaQuery?.matches)
  if (!cinemaViewport.value) cinemaDismissed.value = false
}

function setCinemaLock(on: boolean) {
  if (!import.meta.client) return
  document.documentElement.classList.toggle('cat-player-cinema', on)
}

watch(isCinema, setCinemaLock)

function exitCinema() {
  cinemaDismissed.value = true
}

function stopPreview() {
  clearPreviewLeaveTimer()
  previewRequest += 1
  previewVisible.value = false

  const video = previewRef.value
  if (video) language.unbind(video)
  video?.pause()
  previewHls?.destroy()
  previewHls = null

  if (video) {
    video.removeAttribute('src')
    video.load()
  }

  previewMounted.value = false
}

function syncHoverCapability() {
  previewCapable.value = Boolean(pointerQuery?.matches && !motionQuery?.matches)
  if (!previewCapable.value || playing.value) stopPreview()
}

function stop() {
  playbackRequest += 1
  stopPreview()
  const video = videoRef.value

  if (video) language.unbind(video)
  video?.pause()
  hls?.destroy()
  hls = null

  if (video) {
    video.removeAttribute('src')
    video.load()
  }

  playing.value = false
  ended.value = false
  cinemaDismissed.value = false
  emit('playing', false)
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && isCinema.value) exitCinema()
}

const youTubeId = computed(() => {
  if (!enabledVideoUrl.value) return null
  const match = enabledVideoUrl.value.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/,
  )
  return match?.[1] ?? null
})

const isHlsSource = computed(() => Boolean(enabledVideoUrl.value && /\.m3u8(\?|$)/i.test(enabledVideoUrl.value)))

function markPreviewVisible(request: number) {
  if (request === previewRequest && previewMounted.value) previewVisible.value = true
}

async function startPreview() {
  const source = enabledVideoUrl.value
  if (!source || !previewCapable.value || previewMounted.value || playing.value) return

  const request = ++previewRequest
  previewMounted.value = true

  // YouTube previews autoplay muted in an isolated iframe; its load event is
  // the closest reliable readiness signal available cross-origin.
  if (youTubeId.value) return

  await nextTick()
  const video = previewRef.value
  if (!video || request !== previewRequest || !previewMounted.value) return

  if (isHlsSource.value && !canUseNativeHls(video)) {
    const HlsCtor = (await import('hls.js')).default
    if (request !== previewRequest || !previewMounted.value) return
    if (!HlsCtor.isSupported()) {
      stopPreview()
      return
    }
    previewHls = new HlsCtor(exerciseHlsConfig)
    previewHls.loadSource(source)
    previewHls.attachMedia(video)
    language.bind(video, previewHls)
  }
  else {
    video.src = exerciseHlsRequestUrl(source)
    language.bind(video)
  }

  video.play().catch(() => stopPreview())
}

function onPointerEnter() {
  hovering.value = true
  clearPreviewLeaveTimer()
  startPreview()
  if (previewMounted.value && !playing.value) previewVisible.value = true
}

function onPointerLeave() {
  hovering.value = false
  if (playing.value) return
  previewVisible.value = false
  clearPreviewLeaveTimer()
  previewLeaveTimer = setTimeout(() => {
    previewLeaveTimer = null
    if (!hovering.value && !playing.value) stopPreview()
  }, 400)
}

function onRootClick(event: MouseEvent) {
  if (playing.value || !enabledVideoUrl.value || !previewCapable.value) return
  const target = event.target
  if (!(target instanceof Element)) return
  if (target.closest('.cat-player__cta') || target.closest('.cat-player__close')) return
  play()
}

function failPlayback() {
  if (!playing.value) return
  stop()
  playbackFailed.value = true
}

async function play() {
  const source = enabledVideoUrl.value
  if (!source || playing.value) return
  stopPreview()
  playbackFailed.value = false
  const request = ++playbackRequest
  playing.value = true
  emit('playing', true)
  if (youTubeId.value) return
  await nextTick()
  const video = videoRef.value
  if (!video || request !== playbackRequest || !playing.value) return

  try {
    if (isHlsSource.value && !canUseNativeHls(video)) {
      const HlsCtor = (await import('hls.js')).default
      if (request !== playbackRequest || !playing.value) return
      if (!HlsCtor.isSupported()) { failPlayback(); return }
      hls = new HlsCtor(exerciseHlsConfig)
      hls.on(HlsCtor.Events.ERROR, (_, data) => {
        if (data.fatal && request === playbackRequest) failPlayback()
      })
      hls.loadSource(source)
      hls.attachMedia(video)
      language.bind(video, hls)
    } else {
      video.src = exerciseHlsRequestUrl(source)
      language.bind(video)
    }
    video.play().catch(error => {
      if (request === playbackRequest && error.name === 'NotSupportedError') failPlayback()
    })
  } catch { if (request === playbackRequest) failPlayback() }
}

function onEnded() {
  ended.value = true
}

function onPlaybackResume() {
  ended.value = false
}

function replay() {
  ended.value = false
  const video = videoRef.value
  if (!video) return
  try {
    video.currentTime = 0
  }
  catch {
    // Some HLS attachments reject a seek before the first fragment lands.
  }
  video.play().catch(() => {})
}

watch(enabledVideoUrl, async () => {
  playbackFailed.value = false
  const resume = playing.value
  stop()
  syncHoverCapability()
  if (resume && enabledVideoUrl.value) await play()
})

onMounted(() => {
  cinemaQuery = window.matchMedia(
    '(orientation: landscape) and (max-width: 1024px) and (max-height: 600px) and (pointer: coarse)',
  )
  pointerQuery = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)')
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncCinemaViewport()
  syncHoverCapability()
  cinemaQuery.addEventListener('change', syncCinemaViewport)
  pointerQuery.addEventListener('change', syncHoverCapability)
  motionQuery.addEventListener('change', syncHoverCapability)
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  cinemaQuery?.removeEventListener('change', syncCinemaViewport)
  pointerQuery?.removeEventListener('change', syncHoverCapability)
  motionQuery?.removeEventListener('change', syncHoverCapability)
  cinemaQuery = null
  pointerQuery = null
  motionQuery = null
  window.removeEventListener('keydown', onKeydown)
  setCinemaLock(false)
  clearPreviewLeaveTimer()
  stopPreview()
  if (videoRef.value) language.unbind(videoRef.value)
  hls?.destroy()
  hls = null
})
</script>

<template>
  <div
    class="cat-player"
    :class="{
      'is-playing': playing,
      'is-cinema': isCinema,
      'is-previewing': previewVisible,
      'has-video': Boolean(enabledVideoUrl),
      'is-mute-hint': showMuteHint,
    }"
    :style="mediaStyle"
    @pointerenter="onPointerEnter"
    @pointerleave="onPointerLeave"
    @pointercancel="onPointerLeave"
    @click="onRootClick"
  >
    <template v-if="playing && enabledVideoUrl">
      <iframe
        v-if="youTubeId"
        class="cat-player__frame"
        :src="`https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&rel=0`"
          :title="t('instructions', { name })"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen
      />
      <video
        v-else
        ref="videoRef"
        class="cat-player__video"
        :poster="poster ?? undefined"
        :controls="!ended"
        playsinline
        preload="auto"
        :aria-label="t('instructions', { name })"
        @error="failPlayback"
        @ended="onEnded"
        @play="onPlaybackResume"
      />
      <button
        v-if="ended && !youTubeId"
        type="button"
        class="cat-player__cta"
        :aria-label="t('replay', { name })"
        @click="replay"
      >
        <span class="cat-player__cta-ring">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z" />
          </svg>
        </span>
        <span class="cat-player__cta-label">{{ t('replayLabel') }}</span>
      </button>
    </template>

    <template v-else>
      <img
        v-if="poster && !posterFailed"
        ref="poster"
        class="cat-player__poster"
        :src="poster"
        :alt="name"
        fetchpriority="high"
        decoding="async"
        @load="onPosterLoad"
        @error="posterFailed = true"
      >
      <span v-else class="cat-player__placeholder" aria-hidden="true">{{ name.slice(0, 1) }}</span>
      <div v-if="previewMounted" class="cat-player__preview-stage">
        <iframe
          v-if="youTubeId"
          class="cat-player__preview"
          :src="`https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${youTubeId}&rel=0`"
          :title="t('instructions', { name })"
          tabindex="-1"
          allow="autoplay; encrypted-media"
          @load="markPreviewVisible(previewRequest)"
        />
        <video
          v-else
          ref="previewRef"
          class="cat-player__preview"
          muted
          loop
          playsinline
          preload="none"
          aria-hidden="true"
          @playing="markPreviewVisible(previewRequest)"
          @error="stopPreview"
        />
      </div>
      <Transition name="cat-mute-hint">
        <p v-if="showMuteHint" class="cat-player__mute-hint" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M3 9.2v5.6h3.3L12 19.5V4.5L6.3 9.2H3Z" />
            <path fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" d="M16.2 9.2 21 14M21 9.2l-4.8 4.8" />
          </svg>
          {{ t('mutedPreview') }}
        </p>
      </Transition>
      <p v-if="playbackFailed" class="cat-player__failure" role="status">{{ t('unavailable') }}</p>
      <button
        v-if="enabledVideoUrl"
        type="button"
        class="cat-player__cta"
        :aria-label="playbackFailed ? t('retry') : showMuteHint ? t('mutedHint') : t('watch', { name })"
        @click="play"
      >
        <span class="cat-player__cta-ring">
          <svg width="14" height="16" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true">
            <path d="M0 0.9c0-.7.8-1.2 1.4-.8l8 5.1c.6.4.6 1.2 0 1.6l-8 5.1c-.6.4-1.4-.1-1.4-.8V.9Z" />
          </svg>
        </span>
        <span class="cat-player__cta-label">{{ t(playbackFailed ? 'retry' : 'watchLabel') }}</span>
      </button>
    </template>

    <button
      v-if="playing"
      type="button"
      class="cat-player__close"
      :aria-label="t('close')"
      @click="stop"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  </div>
</template>

<style scoped>
.cat-player {
  position: relative;
  overflow: hidden;
  /* Stills report --media-ar from the poster bitmap. Catalog photos are a mix
     of ~16:9 and 4:3; a fixed box + contain left grey pillarboxes. */
  aspect-ratio: var(--media-ar, 1.7778);
  border-radius: 4px;
  background: #000;
}

.cat-player.is-playing:not(.is-cinema) {
  aspect-ratio: 16 / 9;
}

.cat-player.has-video:not(.is-playing) {
  cursor: pointer;
}

.cat-player__poster,
.cat-player__video,
.cat-player__frame {
  display: block;
  width: 100%;
  height: 100%;
  border: none;
}

.cat-player__poster {
  object-fit: cover;
}

.cat-player__video {
  object-fit: contain;
}

.cat-player__preview-stage {
  position: absolute;
  inset: 0;
  z-index: 1;
  overflow: hidden;
  pointer-events: none;
  background: #000;
  opacity: 0;
  transition: opacity 320ms ease;
}

.cat-player.is-previewing .cat-player__preview-stage {
  opacity: 1;
}

.cat-player__preview {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  object-fit: cover;
}

.cat-player__placeholder {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: color-mix(in oklab, var(--liftag-chalk) 34%, transparent);
  font-family: var(--liftag-font-display);
  font-size: 140px;
  font-stretch: 76%;
  font-weight: 900;
}

.cat-player__failure {
  position: absolute;
  z-index: 4;
  inset: 16px 16px auto;
  margin: 0;
  padding: 12px 16px;
  border-radius: 4px;
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
  font-size: 15px;
  line-height: 1.45;
}

.cat-player__mute-hint {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  margin: 0;
  padding: 7px 12px 7px 9px;
  border-radius: 4px;
  background: color-mix(in oklab, var(--liftag-ink) 84%, transparent);
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  font-size: 14px;
  font-weight: 600;
  pointer-events: none;
}

.cat-mute-hint-enter-active,
.cat-mute-hint-leave-active {
  transition: opacity 220ms ease;
}

.cat-mute-hint-enter-from,
.cat-mute-hint-leave-to {
  opacity: 0;
}

.cat-player__cta {
  position: absolute;
  z-index: 2;
  bottom: 16px;
  left: 16px;
  display: inline-flex;
  gap: 10px;
  align-items: center;
  min-height: 48px;
  padding: 0 20px 0 16px;
  border: 0;
  border-radius: 4px;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  font-family: var(--liftag-font-body);
  font-size: 16px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition:
    background-color 160ms ease,
    padding 280ms cubic-bezier(0.16, 1, 0.3, 1),
    gap 280ms cubic-bezier(0.16, 1, 0.3, 1);
}

.cat-player__cta:hover {
  background: var(--liftag-chalk);
}

.cat-player__cta:focus-visible {
  outline: 2px solid var(--liftag-chalk);
  outline-offset: 3px;
}

.cat-player.is-mute-hint .cat-player__cta {
  gap: 0;
  padding: 0 16px;
}

.cat-player__cta-label {
  overflow: hidden;
  max-width: 18rem;
  line-height: 1.3;
  white-space: nowrap;
  transition:
    max-width 280ms cubic-bezier(0.16, 1, 0.3, 1),
    opacity 180ms ease;
}

.cat-player.is-mute-hint .cat-player__cta-label {
  max-width: 0;
  opacity: 0;
}

.cat-player__cta-ring {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
}

.cat-player.is-cinema {
  position: fixed;
  inset: 0;
  z-index: 1000;
  width: 100vw;
  width: 100dvw;
  max-width: none;
  height: 100vh;
  height: 100dvh;
  max-height: none;
  aspect-ratio: auto;
  border-radius: 0;
  background: #000;
}

.cat-player.is-cinema .cat-player__video,
.cat-player.is-cinema .cat-player__frame {
  object-fit: contain;
}

.cat-player__close {
  position: absolute;
  top: max(12px, var(--liftag-safe-top));
  right: max(12px, var(--liftag-safe-right));
  z-index: 3;
  display: none;
  place-items: center;
  width: 44px;
  height: 44px;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: color-mix(in oklab, var(--liftag-ink) 84%, transparent);
  color: var(--liftag-chalk);
  cursor: pointer;
}

.cat-player.is-cinema .cat-player__close {
  display: grid;
}

.cat-player__close:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: 2px;
}

@media (max-width: 768px) and (orientation: portrait) {
  .cat-player.is-playing:not(.is-cinema) .cat-player__close {
    display: grid;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cat-player__preview-stage,
  .cat-player__cta,
  .cat-player__cta-label,
  .cat-mute-hint-enter-active,
  .cat-mute-hint-leave-active {
    transition: none;
  }
}

:global(html.cat-player-cinema),
:global(html.cat-player-cinema body) {
  overflow: hidden;
  overscroll-behavior: none;
}

:global(html.cat-player-cinema .site-nav) {
  visibility: hidden;
  pointer-events: none;
}
</style>
