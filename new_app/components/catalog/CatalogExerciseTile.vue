<script setup lang="ts">
/**
 * Catalog plate: a 4:3 photo with the name and muscle captioned below, and a
 * lazy desktop hover preview when video exists.
 */
import type Hls from 'hls.js'
import { CATALOG_VIDEOS_ENABLED } from '~/utils/catalogVideo'
import { catalogChrome } from '~/utils/catalogCopy'
import { canUseNativeHls } from '~/utils/exerciseVideoLanguage'
import { exerciseHlsConfig, exerciseHlsRequestUrl } from '~/utils/exerciseHls'

const props = defineProps<{
  to: string
  name: string
  imageUrl: string | null
  label?: string | null
  hasVideo?: boolean
  previewVideoUrl?: string | null
  /** Above-the-fold lead photo: fetch it now instead of lazily. */
  priority?: boolean
}>()

const { locale } = useSiteLocale()
const language = useVideoLanguage(locale)
const videoPreviewTitle = computed(() => catalogChrome(locale.value).videoPreview(props.name))

const showVideo = computed(() => CATALOG_VIDEOS_ENABLED && Boolean(props.hasVideo))
const previewUrl = computed(() => (CATALOG_VIDEOS_ENABLED ? props.previewVideoUrl : null))

const previewRef = ref<HTMLVideoElement | null>(null)
const previewMounted = ref(false)
const previewVisible = ref(false)
const previewCapable = ref(false)
let pointerQuery: MediaQueryList | null = null
let motionQuery: MediaQueryList | null = null
let hls: Hls | null = null
let previewRequest = 0

const youTubeId = computed(() => {
  if (!previewUrl.value) return null
  const match = previewUrl.value.match(
    /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/,
  )
  return match?.[1] ?? null
})

function stopPreview() {
  previewRequest += 1
  previewVisible.value = false

  const video = previewRef.value
  if (video) language.unbind(video)
  video?.pause()
  hls?.destroy()
  hls = null

  if (video) {
    video.removeAttribute('src')
    video.load()
  }

  previewMounted.value = false
}

function syncPreviewCapability() {
  previewCapable.value = Boolean(
    previewUrl.value
    && pointerQuery?.matches
    && !motionQuery?.matches,
  )
  if (!previewCapable.value) stopPreview()
}

function markPreviewVisible(request: number) {
  if (request === previewRequest && previewMounted.value) previewVisible.value = true
}

async function startPreview() {
  const source = previewUrl.value
  if (!source || !previewCapable.value || previewMounted.value) return

  const request = ++previewRequest
  previewMounted.value = true

  // YouTube previews autoplay muted in an isolated iframe; its load event is
  // the closest reliable readiness signal available cross-origin.
  if (youTubeId.value) return

  await nextTick()
  const video = previewRef.value
  if (!video || request !== previewRequest || !previewMounted.value) return

  if (/\.m3u8(\?|$)/i.test(source) && !canUseNativeHls(video)) {
    const HlsCtor = (await import('hls.js')).default
    if (request !== previewRequest || !previewMounted.value) return
    if (!HlsCtor.isSupported()) {
      stopPreview()
      return
    }
    hls = new HlsCtor(exerciseHlsConfig)
    hls.loadSource(source)
    hls.attachMedia(video)
    language.bind(video, hls)
  }
  else {
    video.src = exerciseHlsRequestUrl(source)
    language.bind(video)
  }

  video.play().catch(() => stopPreview())
}

watch(previewUrl, () => {
  stopPreview()
  syncPreviewCapability()
})

onMounted(() => {
  pointerQuery = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)')
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  syncPreviewCapability()
  pointerQuery.addEventListener('change', syncPreviewCapability)
  motionQuery.addEventListener('change', syncPreviewCapability)
})

onBeforeUnmount(() => {
  pointerQuery?.removeEventListener('change', syncPreviewCapability)
  motionQuery?.removeEventListener('change', syncPreviewCapability)
  pointerQuery = null
  motionQuery = null
  stopPreview()
})
</script>

<template>
  <NuxtLink
    :to="to"
    class="ex-tile"
    :class="{ 'is-previewing': previewVisible }"
    @pointerenter="startPreview"
    @pointerleave="stopPreview"
    @pointercancel="stopPreview"
  >
    <span class="ex-tile__media">
      <img
        v-if="imageUrl"
        :src="imageUrl"
        :alt="name"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : undefined"
        decoding="async"
      >
      <span v-else class="ex-tile__placeholder" aria-hidden="true">{{ name.slice(0, 1) }}</span>
      <iframe
        v-if="previewMounted && youTubeId"
        class="ex-tile__preview"
        :src="`https://www.youtube-nocookie.com/embed/${youTubeId}?autoplay=1&mute=1&controls=0&playsinline=1&loop=1&playlist=${youTubeId}&rel=0`"
        :title="videoPreviewTitle"
        tabindex="-1"
        allow="autoplay; encrypted-media"
        @load="markPreviewVisible(previewRequest)"
      />
      <video
        v-else-if="previewMounted"
        ref="previewRef"
        class="ex-tile__preview"
        muted
        loop
        playsinline
        preload="none"
        aria-hidden="true"
        @playing="markPreviewVisible(previewRequest)"
        @error="stopPreview"
      />
      <span v-if="showVideo" class="ex-tile__play" aria-hidden="true">
        <svg width="10" height="12" viewBox="0 0 10 12" fill="currentColor">
          <path d="M0 0.9c0-.7.8-1.2 1.4-.8l8 5.1c.6.4.6 1.2 0 1.6l-8 5.1c-.6.4-1.4-.1-1.4-.8V.9Z" />
        </svg>
      </span>
    </span>
    <span class="ex-tile__body">
      <span class="ex-tile__name">{{ name }}</span>
      <span v-if="label" class="ex-tile__label">{{ label }}</span>
    </span>
  </NuxtLink>
</template>

<style scoped>
/* A plate and its caption, not a card: the studio photos carry their own black
   ground, so a box around them only adds a second edge. */
.ex-tile {
  display: flex;
  flex-direction: column;
  min-width: 0;
  color: var(--liftag-chalk);
  text-decoration: none;
  cursor: pointer;
}

.ex-tile:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--liftag-primary);
  outline-offset: 4px;
}

/* 4:3 trims the empty sides of the 16:9 originals, so the lifter or the
   machine reads larger at the same tile width. */
.ex-tile__media {
  position: relative;
  display: block;
  flex: 0 0 auto;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 4px;
  background: #000;
}

.ex-tile__media::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 3;
  height: 4px;
  background: var(--liftag-primary);
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
}

.ex-tile__media img {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.ex-tile:focus-visible .ex-tile__media::after {
  transform: scaleX(1);
}

/* Touch browsers hold :hover after a tap. */
@media (hover: hover) {
  .ex-tile:hover .ex-tile__media::after {
    transform: scaleX(1);
  }

  .ex-tile:hover .ex-tile__media img {
    transform: scale(1.03);
  }
}

.ex-tile__preview {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  object-fit: cover;
  opacity: 0;
  pointer-events: none;
  transition: opacity 180ms ease;
}

.ex-tile.is-previewing .ex-tile__preview {
  opacity: 1;
}

.ex-tile.is-previewing .ex-tile__media img {
  transform: none;
}

.ex-tile__placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: color-mix(in oklab, var(--liftag-chalk) 34%, transparent);
  font-family: var(--liftag-font-display);
  font-size: 56px;
  font-stretch: 76%;
  font-weight: 900;
}

.ex-tile__play {
  position: absolute;
  right: 10px;
  bottom: 12px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  padding-left: 2px;
  border-radius: 4px;
  background: color-mix(in oklab, var(--liftag-ink) 78%, transparent);
  color: var(--liftag-chalk);
  transition: opacity 160ms ease;
}

.ex-tile.is-previewing .ex-tile__play {
  opacity: 0;
}

.ex-tile__body {
  display: grid;
  gap: 2px;
  padding: 12px 0 0;
}

.ex-tile__name {
  font-family: var(--liftag-font-body);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.25;
  overflow-wrap: break-word;
}

.ex-tile__label {
  color: color-mix(in oklab, var(--liftag-chalk) 66%, transparent);
  font-family: var(--liftag-font-body);
  font-size: 14px;
  line-height: 1.4;
}

@media (max-width: 768px) {
  .ex-tile__body {
    padding-top: 9px;
  }

  .ex-tile__name {
    font-size: 15px;
  }

  .ex-tile__label {
    font-size: 13px;
  }

  .ex-tile__play {
    right: 6px;
    bottom: 6px;
    width: 26px;
    height: 26px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ex-tile__media::after,
  .ex-tile__media img,
  .ex-tile__preview,
  .ex-tile__play {
    transition: none;
  }

  .ex-tile:hover .ex-tile__media img {
    transform: none;
  }
}
</style>
