<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'
import {
  DASHBOARD_CHAPTERS,
  DASHBOARD_COACH_CHAPTER,
  DASHBOARD_HANDOFF_END,
  DASHBOARD_TRAINERS_AT,
  clamp01,
  dashboardChapterStart,
  mapDashboardJourney,
} from '../utils/dashboardScroll'
import type { DashboardAct } from '../utils/dashboardScroll'
import type { ScreenVideoSource } from '../utils/screenVideo'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })

const sectionRef = ref<HTMLElement | null>(null)
const pinRef = ref<HTMLElement | null>(null)
const layerRef = ref<HTMLElement | null>(null)
const gymStageRef = ref<HTMLElement | null>(null)
const coachStageRef = ref<HTMLElement | null>(null)
const gymRigRef = ref<HTMLElement | null>(null)
const coachRigRef = ref<HTMLElement | null>(null)

const openProgress = ref(0)
const zoomProgress = ref(0)
const blendProgress = ref(0)
const chapterIndex = ref(0)
const gymActive = ref(true)
const coachActive = ref(false)
const playbackActive = ref(false)
const armCoachVideo = ref(false)
const clipDone = ref(false)

// Reduced motion releases the pin and stacks the two acts as ordinary blocks,
// which the one shared WebGL laptop cannot follow, so each act shows a still of
// its own dashboard instead. The server and first paint start there too.
const showStills = ref(true)

// Which rig the laptop's rest pose is aligned to: right of the gym copy in act
// 1, left of the coach copy in act 2. See tick() for why the swap is invisible.
const alignEl = ref<HTMLElement | null>(null)

// AV1 first, H.264 as the universal fallback. Same 1440x904 master; the AV1
// encode is roughly half the bytes, so only browsers without AV1 decode (older
// Safari, Intel Macs) pay for the larger file.
const DASHBOARD_VIDEO_SOURCES: ScreenVideoSource[] = [
  { src: '/assets/videos/macbook-dashboard.av1.mp4', type: 'video/mp4; codecs="av01.0.08M.08"' },
  { src: '/assets/videos/macbook-dashboard.mp4', type: 'video/mp4; codecs="avc1.640028"' },
]

// Second act's footage. Same 1440x904 encode settings and the same browser
// window position on screen, which is what lets the cross-fade read as a page
// navigation inside one window rather than a cut between two recordings.
const COACH_VIDEO_SOURCES: ScreenVideoSource[] = [
  { src: '/assets/videos/macbook-coach.av1.mp4', type: 'video/mp4; codecs="av01.0.08M.08"' },
  { src: '/assets/videos/macbook-coach.mp4', type: 'video/mp4; codecs="avc1.640028"' },
]

const DASHBOARD_POSTER = '/assets/screens/dashboard-web.webp'
const COACH_POSTER = '/assets/screens/coach-dashboard-web.webp'

function stillSrcset(src: string) {
  const base = src.replace('.webp', '')
  return `${base}-360.webp 360w, ${base}-560.webp 560w, ${base}-640.webp 640w, ${src} 1440w`
}

// Phones show less than half of the screen's width, so their camera follows the
// subject. Each entry is a stretch of footage in seconds and what the frame's
// left edge lines up with, as a fraction of the screen's width (1 means as far
// right as it goes). Between entries the edge sits just past the sidebar.
const PAST_SIDEBAR = 1 / 6
const FOOTAGE_FOCUS: Record<DashboardAct, [from: number, to: number, left: number][]> = {
  gym: [[0, 1.5, 0.1], [12.1, 14.5, 0.41], [41.8, 44.2, 0.44], [44.2, 47.6, 1]],
  coach: [[9.2, 11.1, 1], [12.5, 14.5, 1], [16.6, 21, 1]],
}
const focusLeft = ref(PAST_SIDEBAR)

// Every re-lock restarts the clip clock from zero, so the footage has to restart
// with it - otherwise a chapter that already ran stays parked on its tail frame
// while the meter claims a fresh take. Bumping `key` re-arms the same slice in
// the segment controller, which seeks back to the chapter's start. Segment
// identity churn is safe: Macbook3D forwards it to setSegment(), which compares
// tokens rather than identity and never tears the element down.
const replayKey = ref(0)

watch(playbackActive, (active) => {
  if (active) replayKey.value += 1
})

const gymVideoSegment = computed(() => ({
  ...DASHBOARD_CHAPTERS[Math.min(chapterIndex.value, DASHBOARD_COACH_CHAPTER - 1)].footage,
  key: replayKey.value,
}))

const coachVideoSegment = computed(() => ({
  ...DASHBOARD_CHAPTERS[Math.max(chapterIndex.value, DASHBOARD_COACH_CHAPTER)].footage,
  key: replayKey.value,
}))

const chapters = computed(() => (
  (tm('marketing.dashboard.chapters') as Array<{ tag: string, title: string }>)
    .map(item => ({ tag: rt(item.tag), title: rt(item.title) }))
))

const railActs = computed(() => [
  { name: t('marketing.dashboard.gymDashboard'), from: 0, to: DASHBOARD_COACH_CHAPTER },
  { name: t('marketing.dashboard.coachDashboard'), from: DASHBOARD_COACH_CHAPTER, to: chapters.value.length },
].map(act => ({
  ...act,
  open: chapterIndex.value >= act.from && chapterIndex.value < act.to,
  chapters: chapters.value.slice(act.from, act.to).map((chapter, i) => ({ tag: chapter.tag, index: act.from + i })),
})))

function features(key: string) {
  return (tm(key) as Array<{ title: string, body: string }>)
    .map(item => ({ title: rt(item.title), body: rt(item.body) }))
}
const gymFeatures = computed(() => features('marketing.dashboardFeatures'))
const coachFeatures = computed(() => features('marketing.dashboardCoachFeatures'))

// ── Fitting the laptop to the layout ────────────────────────────────────────
//
// The CSS grid decides where the laptop belongs and how big it may be; this
// turns each act's stage box into a camera rig. Macbook3D reads its horizontal
// position and distance off the rig, and the layer's CSS transform adds the
// vertical position, plus a little scale where the canvas is too short to fill
// the stage. The rigs live inside that transformed layer so the laptop and its
// target always move together, whatever the zoom is when Macbook3D measures.

// The open laptop's footprint in Macbook3D's rest pose, in canvas heights, with
// the start camera at its base distance. Height covers the lid mid-swing.
const POSE_WIDTH = 0.74
const POSE_HEIGHT = 0.45
const POSE_CENTER = -0.11
// Beyond this the upscaled canvas looks soft on 1x displays.
const MAX_REST_SCALE = 1.25
// MACBOOK_PHONE_LAYOUT_QUERY and MACBOOK_PHONE_START_DISTANCE_SCALE. Importing
// them from macbookScreen would bring three.js into the server bundle.
const PHONE_LAYOUT_QUERY = '(max-width: 620px)'
const PHONE_START_DISTANCE_SCALE = 0.74

function fitLaptop(act: DashboardAct, stage: HTMLElement | null, rig: HTMLElement | null) {
  const section = sectionRef.value
  const pin = pinRef.value
  const layer = layerRef.value
  if (!section || !pin || !layer || !stage || !rig) return

  const canvasH = layer.offsetHeight
  const box = stage.getBoundingClientRect()
  const pinBox = pin.getBoundingClientRect()
  if (canvasH < 1 || box.width < 1 || box.height < 1) return

  const wanted = Math.min(box.width / POSE_WIDTH, box.height / POSE_HEIGHT)
  const scale = Math.max(1, Math.min(MAX_REST_SCALE, wanted / canvasH))
  const size = Math.min(wanted, canvasH * scale)
  const x = box.left + box.width / 2 - pinBox.left - (layer.offsetLeft + layer.offsetWidth / 2)
  const y = box.top + box.height / 2 - pinBox.top - (layer.offsetTop + canvasH / 2)
  const distanceScale = window.matchMedia(PHONE_LAYOUT_QUERY).matches ? PHONE_START_DISTANCE_SCALE : 1

  rig.style.left = `calc(50% + ${(x / scale).toFixed(2)}px)`
  rig.style.height = `${(size / scale * distanceScale).toFixed(2)}px`
  section.style.setProperty(`--${act}-scale`, scale.toFixed(4))
  section.style.setProperty(`--${act}-y`, `${(y - POSE_CENTER * size).toFixed(2)}px`)
}

function fitLaptops() {
  fitLaptop('gym', gymStageRef.value, gymRigRef.value)
  fitLaptop('coach', coachStageRef.value, coachRigRef.value)
}

// During the second gym chapter, so the ~1MB coach encode has a whole beat
// of scrolling to arrive before the footage actually swaps.
const ARM_COACH_AT = dashboardChapterStart(1)

let motionQuery: MediaQueryList | null = null
let visibilityObserver: IntersectionObserver | null = null
let resizeObserver: ResizeObserver | null = null
let rafId = 0
let isVisible = false
let lastTickKey = ''
let idleFrames = 0
let runwayPx = 1
let clipChapter = -1
let clipStart = 0
let clipRaf = 0

function writeClipProgress(value: number) {
  sectionRef.value?.style.setProperty('--clip-p', String(value))
}

function tickClip() {
  clipRaf = 0
  if (clipChapter < 0) return

  const { act, footage } = DASHBOARD_CHAPTERS[clipChapter]
  const duration = Math.max(0.001, footage.end - footage.start)
  const elapsed = Math.min(duration, (performance.now() - clipStart) / 1000)
  const at = footage.start + elapsed
  writeClipProgress(elapsed / duration)
  focusLeft.value = FOOTAGE_FOCUS[act].find(([from, to]) => at >= from && at <= to)?.[2] ?? PAST_SIDEBAR

  if (elapsed < duration) clipRaf = requestAnimationFrame(tickClip)
  else clipDone.value = true
}

function startClip(chapter: number) {
  clipChapter = chapter
  clipStart = performance.now()
  clipDone.value = false
  writeClipProgress(0)
  if (!clipRaf) clipRaf = requestAnimationFrame(tickClip)
}

function stopClip() {
  cancelAnimationFrame(clipRaf)
  clipRaf = 0
  clipChapter = -1
  clipDone.value = false
  focusLeft.value = PAST_SIDEBAR
  writeClipProgress(0)
}

// Begin lifting the lid while the stage enters the viewport. The six
// chapter boundaries still use the pinned section's original coordinates.
function getScrollProgress() {
  const section = sectionRef.value
  if (!section) return { runway: 0, approach: 0 }
  const rect = section.getBoundingClientRect()
  const viewportH = useStableViewportHeight() || window.innerHeight
  runwayPx = Math.max(1, rect.height - viewportH)
  return {
    runway: clamp01(-rect.top / runwayPx),
    approach: clamp01((.93 - rect.top / viewportH) / .86),
  }
}

function openChapter(index: number) {
  const section = sectionRef.value
  if (!section) return

  // The chapter already on screen plays again from its start.
  if (index === clipChapter) {
    replayKey.value += 1
    startClip(index)
  }

  const viewportH = useStableViewportHeight() || window.innerHeight
  const rect = section.getBoundingClientRect()
  const available = Math.max(1, rect.height - viewportH)
  const target = index === DASHBOARD_COACH_CHAPTER ? DASHBOARD_TRAINERS_AT : dashboardChapterStart(index)
  window.scrollTo({
    // One pixel past the boundary: scroll positions round down, which would
    // otherwise land on the previous chapter's last frame.
    top: Math.ceil(window.scrollY + rect.top + target * available) + 1,
    left: 0,
    behavior: 'auto',
  })
}

// Re-arms a parked loop. Self-coalescing: once rafId is set, further events
// are no-ops until tick() parks again, so this stays cheap on a scroll storm.
function onWake() {
  if (!isVisible || rafId !== 0) return
  rafId = requestAnimationFrame(tick)
}

// Synchronous, because Macbook3D re-reads the rigs on the frame after a resize.
function onResize() {
  fitLaptops()
  onWake()
}

function tick() {
  if (!isVisible) {
    rafId = 0
    return
  }

  // Quantized to roughly one scroll pixel, not to a fixed fraction, so the
  // handover line stays smooth however long the runway is, and an unchanged
  // frame still parks.
  const { runway, approach } = getScrollProgress()
  const steps = Math.max(200, Math.round(runwayPx))
  const p = Math.round(runway * steps) / steps
  const tickKey = p === 0 ? 'lid' + Math.round(approach * 900) : String(p)

  if (tickKey === lastTickKey) {
    // Park after a couple of identical frames; onWake() re-arms the loop.
    idleFrames += 1
    rafId = idleFrames >= 2 ? 0 : requestAnimationFrame(tick)
    return
  }

  idleFrames = 0
  rafId = requestAnimationFrame(tick)

  const mapped = mapDashboardJourney(p)
  openProgress.value = .74 * approach + .26 * mapped.open
  zoomProgress.value = mapped.zoom
  blendProgress.value = mapped.blend
  chapterIndex.value = mapped.chapter
  gymActive.value = mapped.chrome > 0.5
  coachActive.value = mapped.coach > 0.5

  const locked = mapped.zoom > 0.98
  playbackActive.value = locked
  if (locked) {
    if (mapped.chapter !== clipChapter) startClip(mapped.chapter)
  } else if (clipChapter !== -1) {
    stopClip()
  }

  // Start fetching the coach footage during the second gym chapter rather than
  // on an observer: by the time the first coach beat lands the file has to be
  // decodable, and that is a whole chapter of scrolling away from here.
  if (p >= ARM_COACH_AT) armCoachVideo.value = true

  // Re-anchor the rest pose while the camera is fully inside the screen. At
  // zoom 1 the camera sits on the zoom rig and the start rig contributes
  // nothing to its position, so the swap is invisible - and the un-zoom then
  // travels out to act 2's rig instead of act 1's for free. Scrolling back up
  // crosses the same boundary at the same locked zoom, so it reverses cleanly.
  alignEl.value = mapped.chapter >= DASHBOARD_COACH_CHAPTER ? coachRigRef.value : gymRigRef.value

  // Linear, unlike the eased `blend` it accompanies: the line is a physical
  // object crossing the frame, so a constant speed is what makes it read as
  // wiping the footage over rather than as a dissolve that happens to move.
  const swapStart = dashboardChapterStart(DASHBOARD_COACH_CHAPTER)
  const sweep = clamp01((p - swapStart) / (DASHBOARD_HANDOFF_END - swapStart))

  const section = sectionRef.value
  if (section) {
    lastTickKey = tickKey
    section.style.setProperty('--zoom-p', String(mapped.zoom))
    section.style.setProperty('--chrome-p', String(mapped.chrome))
    section.style.setProperty('--spine-p', String(mapped.spine))
    section.style.setProperty('--sweep-p', String(sweep))
    section.style.setProperty('--coach-p', String(mapped.coach))
  }
}

function start() {
  fitLaptops()
  alignEl.value = gymRigRef.value

  window.addEventListener('scroll', onWake, { passive: true })
  window.addEventListener('resize', onResize, { passive: true })

  // Web fonts and language changes move the stages without a window resize.
  resizeObserver = new ResizeObserver(fitLaptops)
  for (const el of [layerRef.value, gymStageRef.value, coachStageRef.value]) {
    if (el) resizeObserver.observe(el)
  }

  visibilityObserver = new IntersectionObserver((entries) => {
    isVisible = entries[entries.length - 1].isIntersecting
    onWake()
  }, { threshold: 0 })
  if (sectionRef.value) visibilityObserver.observe(sectionRef.value)
}

function stop() {
  window.removeEventListener('scroll', onWake)
  window.removeEventListener('resize', onResize)
  resizeObserver?.disconnect()
  visibilityObserver?.disconnect()
  resizeObserver = null
  visibilityObserver = null
  cancelAnimationFrame(rafId)
  rafId = 0
  isVisible = false
  lastTickKey = ''
  playbackActive.value = false
  stopClip()
}

function applyMotionPreference() {
  stop()
  showStills.value = motionQuery?.matches ?? false
  if (!showStills.value) start()
}

onMounted(() => {
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  motionQuery.addEventListener('change', applyMotionPreference)
  applyMotionPreference()
})

onBeforeUnmount(() => {
  motionQuery?.removeEventListener('change', applyMotionPreference)
  stop()
})
</script>

<template>
  <section
    id="dashboard"
    ref="sectionRef"
    class="dashboard-section"
    :class="{
      'is-coach-screen': chapterIndex >= DASHBOARD_COACH_CHAPTER,
      'is-coach-active': coachActive,
    }"
    :style="{ '--trainers-at': DASHBOARD_TRAINERS_AT }"
    aria-labelledby="dashboard-title"
  >
    <!-- `#trainers` is the first coach chapter, not TrainersSection. Native hash
         scroll can only land at the section's start; JS then seeks the chapter. -->
    <span id="trainers" class="dashboard-trainers-anchor" aria-hidden="true"></span>

    <div ref="pinRef" class="dashboard-pin">
      <div class="dashboard-backdrop" aria-hidden="true">
        <div class="light-table" />
      </div>

      <div ref="layerRef" class="dashboard-laptop" aria-hidden="true">
        <div
          class="dashboard-camera"
          :class="{ 'is-locked': playbackActive }"
          :style="{ '--focus-left': focusLeft }"
        >
          <ClientOnly>
            <!-- Not merely hidden under reduced motion: the progress watchers
                 force a lazy init on their first non-zero value, so leaving it
                 mounted would spin up a WebGL context nobody will ever see. -->
            <Macbook3D
              v-if="!showStills"
              :screenshot-src="DASHBOARD_POSTER"
              :screenshot-src-b="COACH_POSTER"
              :video-sources="DASHBOARD_VIDEO_SOURCES"
              :video-sources-b="COACH_VIDEO_SOURCES"
              :video-segment="gymVideoSegment"
              :video-segment-b="coachVideoSegment"
              :screen-blend="blendProgress"
              :arm-secondary="armCoachVideo"
              :playback-active="playbackActive"
              :open-progress="openProgress"
              :zoom-progress="zoomProgress"
              :align-el="alignEl"
            />
          </ClientOnly>
          <span ref="gymRigRef" class="dashboard-rig"></span>
          <span ref="coachRigRef" class="dashboard-rig"></span>
        </div>
      </div>

      <div class="container dashboard-act gym-act">
        <div class="dashboard-copy">
          <h2 id="dashboard-title" class="display dashboard-title">{{ t('marketing.dashboard.title') }}</h2>
          <p class="dashboard-lead">{{ t('marketing.dashboard.lead') }}</p>
          <button
            v-if="!showStills"
            type="button"
            class="play-key"
            :inert="!gymActive"
            @click="openChapter(0)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.8Q6 2 7.7 3L21 11q1.6 1 0 2L7.7 21Q6 22 6 20Z" /></svg>
            {{ t('marketing.dashboard.playDemo') }}
          </button>
        </div>

        <div
          ref="gymStageRef"
          class="dashboard-stage"
          :role="showStills ? undefined : 'img'"
          :aria-label="showStills ? undefined : t('marketing.dashboard.alt')"
        >
          <img
            v-if="showStills"
            :src="DASHBOARD_POSTER"
            :srcset="stillSrcset(DASHBOARD_POSTER)"
            sizes="(max-width: 620px) 200vw, 820px"
            :alt="t('marketing.dashboard.alt')"
            width="1440"
            height="904"
            loading="lazy"
            decoding="async"
            class="dashboard-still"
          />
        </div>

        <ul class="dashboard-features">
          <li v-for="feature in gymFeatures" :key="feature.title">
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.body }}</p>
          </li>
        </ul>
      </div>

      <!-- Act 2: the same laptop, re-framed around the coach dashboard. -->
      <div id="coach-dashboard" class="container dashboard-act coach-act">
        <div class="dashboard-copy coach-copy-head">
          <h2 class="display dashboard-title">{{ t('marketing.dashboard.coachTitle') }}</h2>
          <p class="dashboard-lead">{{ t('marketing.dashboard.coachLead') }}</p>
          <button
            v-if="!showStills"
            type="button"
            class="play-key"
            :inert="!coachActive"
            @click="openChapter(DASHBOARD_COACH_CHAPTER)"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.8Q6 2 7.7 3L21 11q1.6 1 0 2L7.7 21Q6 22 6 20Z" /></svg>
            {{ t('marketing.dashboard.playDemo') }}
          </button>
        </div>

        <div
          ref="coachStageRef"
          class="dashboard-stage"
          :role="showStills ? undefined : 'img'"
          :aria-label="showStills ? undefined : t('marketing.dashboard.coachAlt')"
        >
          <img
            v-if="showStills"
            :src="COACH_POSTER"
            :srcset="stillSrcset(COACH_POSTER)"
            sizes="(max-width: 620px) 200vw, 820px"
            :alt="t('marketing.dashboard.coachAlt')"
            width="1440"
            height="904"
            loading="lazy"
            decoding="async"
            class="dashboard-still"
          />
        </div>

        <ul class="dashboard-features">
          <li v-for="feature in coachFeatures" :key="feature.title">
            <h3>{{ feature.title }}</h3>
            <p>{{ feature.body }}</p>
          </li>
        </ul>
      </div>

      <div class="dashboard-handover" aria-hidden="true"></div>

      <nav class="dashboard-rail" :aria-label="t('marketing.dashboard.demoChapters')" :inert="!playbackActive">
        <div class="container">
          <p :key="chapterIndex" class="rail-title">{{ chapters[chapterIndex].title }}</p>
          <div v-for="act in railActs" :key="act.from" class="rail-act" :class="{ 'is-open': act.open }">
            <button
              type="button"
              class="rail-act-name"
              :aria-current="act.open ? 'true' : undefined"
              @click="openChapter(act.from)"
            >
              {{ act.name }}
            </button>
            <ol>
              <li v-for="chapter in act.chapters" :key="chapter.index">
                <button
                  type="button"
                  class="rail-chapter"
                  :class="{ 'is-done': chapter.index < chapterIndex }"
                  :aria-current="chapter.index === chapterIndex ? 'step' : undefined"
                  @click="openChapter(chapter.index)"
                >
                  <span class="frame-number" aria-hidden="true">0{{ chapter.index + 1 }}</span>{{ chapter.tag }}
                  <svg
                    v-if="clipDone && chapter.index === chapterIndex"
                    class="rail-replay"
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  ><path d="M3 8a5 5 0 1 0 1.6-3.7M4.4 1.6v3h3" /></svg>
                </button>
              </li>
            </ol>
          </div>
        </div>
      </nav>
    </div>
  </section>
</template>

<style scoped>
.dashboard-section {
  /* Written from tick(). The defaults are act 1 at rest, for SSR. */
  --zoom-p: 0;
  --chrome-p: 1;
  --spine-p: 0;
  --sweep-p: 0;
  --coach-p: 0;
  --clip-p: 0;
  /* Written from fitLaptop(). */
  --rest-y: var(--gym-y, 0px);
  --rest-scale: var(--gym-scale, 1);
  /* The pinned box, and the part of it that is on screen while a phone's
     toolbars are showing. */
  --pin-h: calc(100vh - var(--liftag-nav-h));
  --view-h: var(--pin-h);
  --rail-h: clamp(96px, 12vh, 132px);
  /* Rendered width of the recording at full zoom: whichever of the canvas's
     width and height limits it. See containScreenDistance(). */
  /* The zoomed screen fills 1 / --zoom-fill of the canvas, so this rests its
     foot on the rail and nothing in the dashboard is hidden behind it. */
  --canvas-h: calc((var(--view-h) - var(--rail-h)) * 1.04);
  --crop: 1;
  --zoom-fill: 1.08;
  --screen-ratio: 1440 / 861;
  --screen-w: calc(min(100vw * var(--crop), var(--canvas-h) * var(--screen-ratio)) / var(--zoom-fill));
  --column-gap: clamp(24px, 3.4vw, 56px);
  position: relative;
  /* Two acts share one pin: the lid, the punch-in, six chapters, the un-zoom
     and the coach copy. */
  min-height: 440vh;
  background: var(--liftag-ink);
  border-top: 1px solid var(--liftag-rule);
}

/* Swaps at the same locked zoom as the rig in tick(), where --rest-* is unused. */
.dashboard-section.is-coach-screen {
  --rest-y: var(--coach-y, 0px);
  --rest-scale: var(--coach-scale, 1);
}

.dashboard-trainers-anchor {
  position: absolute;
  /* First coach chapter of the pinned runway (section minus one viewport).
     Native `#trainers` scroll then lands on the gym → coach switch; JS seeks
     the same Y so a late layout pass can still correct. */
  top: calc(var(--trainers-at) * (100% - var(--liftag-stable-vh, 100vh)));
  left: 0;
  width: 1px;
  height: 1px;
  overflow: hidden;
  pointer-events: none;
}

.dashboard-pin {
  position: sticky;
  top: var(--liftag-nav-h);
  height: var(--pin-h);
  overflow: hidden;
  overflow: clip;
  /* Both acts occupy one cell, so the second can fade in over the first. */
  display: grid;
  grid-template-columns: minmax(0, 1fr);
}

/* One neutral light behind the laptop, so its dark aluminium keeps an edge
   against the ink. It goes out while the screen fills the frame. */
.dashboard-backdrop::before,
.dashboard-backdrop::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 44% 62% at var(--light-x) 44%, oklch(31% 0.012 210), transparent);
}
.dashboard-backdrop::before {
  --light-x: 69%;
  opacity: calc((1 - var(--coach-p)) * (1 - var(--zoom-p)));
}
.dashboard-backdrop::after {
  --light-x: 31%;
  opacity: var(--coach-p);
}

.dashboard-laptop {
  position: absolute;
  inset: 0 0 auto;
  height: var(--canvas-h);
  z-index: 1;
  pointer-events: none;
  transform:
    translate3d(0, calc(var(--rest-y) * (1 - var(--zoom-p))), 0)
    scale(calc(1 + (var(--rest-scale) - 1) * (1 - var(--zoom-p))));
  will-change: transform;
}
/* The canvas stops above the rail, so its foot fades out while the camera
   travels and the keyboard would otherwise be cut off in a straight line. */
.dashboard-laptop::before {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  z-index: 1;
  height: 25%;
  background: linear-gradient(transparent, var(--liftag-ink));
  opacity: clamp(0, 4 * var(--zoom-p) * (1 - var(--zoom-p)), 1);
}
/* Around the zoomed screen, the laptop's desk shadow and keyboard end in hard
   edges. This covers them, from just outside the bezel. */
.dashboard-laptop::after {
  --screen-h: calc(var(--screen-w) / (var(--screen-ratio)));
  --edge: calc(50% - var(--screen-w) * 0.516);
  --bezel: calc(50% - var(--screen-w) * 0.51);
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(transparent calc(50% + var(--screen-h) * 0.505), var(--liftag-ink) calc(50% + var(--screen-h) * 0.52)),
    linear-gradient(90deg, var(--liftag-ink) var(--edge), transparent var(--bezel)),
    linear-gradient(270deg, var(--liftag-ink) var(--edge), transparent var(--bezel));
  opacity: clamp(0, (var(--zoom-p) - 0.85) / 0.15, 1);
}
.dashboard-camera {
  position: absolute;
  inset: 0;
}
.dashboard-rig {
  position: absolute;
  top: 0;
  left: 50%;
  width: 2px;
  height: 100%;
  margin-left: -1px;
}

.dashboard-act {
  grid-area: 1 / 1;
  position: relative;
  z-index: 2;
  width: 100%;
  height: var(--view-h);
  display: grid;
  grid-template-rows: minmax(0, 1fr) auto;
  column-gap: var(--column-gap);
  padding-block: clamp(12px, 3vh, 36px) clamp(16px, 3.4vh, 40px);
}
.gym-act {
  grid-template-areas: 'copy stage' 'features features';
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
}
/* Mirrored: the un-zoom carries the laptop across to the other side. */
.coach-act {
  grid-template-areas: 'stage copy' 'features features';
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  /* Stacked over act 1, so untouchable until it is the one on screen. */
  pointer-events: none;
}
.is-coach-active .coach-act { pointer-events: auto; }

.dashboard-copy {
  grid-area: copy;
  align-self: center;
}
.dashboard-title {
  font-size: clamp(38px, min(5.2vw, 10.4vh), 84px);
  font-stretch: 68%;
}
.dashboard-lead {
  max-width: 36ch;
  margin: clamp(14px, 3vh, 28px) 0 0;
  color: var(--liftag-fg-mid);
  font-size: clamp(17px, 1.35vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}

/* Sizes the 3D laptop, which paints on the layer behind. See fitLaptop(). */
.dashboard-stage {
  grid-area: stage;
  position: relative;
  min-height: 0;
}
.dashboard-still {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.dashboard-features {
  grid-area: features;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: var(--column-gap);
  margin: 0;
  padding: clamp(14px, 2.4vh, 24px) 0 0;
  list-style: none;
  border-top: 1px solid var(--liftag-rule);
}
.dashboard-features h3 {
  margin: 0;
  font-size: clamp(16px, 1.3vw, 19px);
  font-weight: 650;
  line-height: 1.25;
}
.dashboard-features p {
  max-width: 46ch;
  margin: 6px 0 0;
  color: var(--liftag-fg-mid);
  font-size: 15px;
  line-height: 1.45;
  text-wrap: pretty;
}

.gym-act :is(.dashboard-copy, .dashboard-features) {
  opacity: var(--chrome-p);
  transform: translate3d(0, calc((1 - var(--chrome-p)) * -16px), 0);
}
.coach-act :is(.dashboard-copy, .dashboard-features, .dashboard-still) {
  opacity: var(--coach-p);
  transform: translate3d(0, calc((1 - var(--coach-p)) * 16px), 0);
}

/* Crosses the screen once, as the gym recording becomes the coach's. */
.dashboard-handover {
  position: absolute;
  inset: 0 auto 0 0;
  z-index: 3;
  width: 3px;
  background: var(--liftag-primary);
  pointer-events: none;
  opacity: min(1, 8 * var(--sweep-p) * (1 - var(--sweep-p)));
  transform: translate3d(calc(var(--sweep-p) * 100vw), 0, 0);
}

/* ── Chapter rail ── */
.dashboard-rail {
  /* Arrives as the camera settles and is gone before it pulls away, so it is
     never half-transparent over the laptop. */
  --rail-p: clamp(0, (var(--spine-p) - 0.85) / 0.13, 1);
  position: absolute;
  inset-inline: 0;
  bottom: calc(var(--pin-h) - var(--view-h));
  z-index: 4;
  min-height: var(--rail-h);
  display: grid;
  align-items: center;
  background: var(--liftag-ink);
  border-top: 1px solid var(--liftag-rule);
  opacity: var(--rail-p);
  transform: translate3d(0, calc((1 - var(--rail-p)) * 24px), 0);
}
.dashboard-rail .container {
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 8fr) repeat(2, minmax(0, 7fr));
  column-gap: var(--column-gap);
  align-items: center;
}
.dashboard-rail button {
  border: 0;
  background: none;
  color: var(--liftag-fg-mid);
  font: 600 14px/1.2 var(--liftag-font-body);
  text-align: left;
  cursor: pointer;
  transition: color 200ms ease-out;
}
.dashboard-rail button[aria-current] { color: var(--liftag-chalk); }
.dashboard-rail button:focus-visible {
  outline: 2px solid var(--liftag-chalk);
  outline-offset: 2px;
}
.rail-title {
  margin: 0;
  color: var(--liftag-chalk);
  font: 900 clamp(20px, 2.1vw, 32px)/1.08 var(--liftag-font-display);
  font-stretch: 72%;
  text-transform: uppercase;
  text-wrap: balance;
  animation: rail-title-in 360ms var(--ease-out-quint);
}
.rail-title:lang(sk) { line-height: 1.16; }
@keyframes rail-title-in {
  from { opacity: 0; transform: translate3d(0, 8px, 0); }
}
.dashboard-rail .rail-act-name {
  display: block;
  min-height: 28px;
  padding: 0;
  font-weight: 500;
}
.rail-act { align-self: start; }
.rail-act ol {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dashboard-rail .rail-chapter {
  position: relative;
  display: block;
  width: 100%;
  min-height: 48px;
  /* The right side is kept free for the replay mark. */
  padding: 16px 18px 12px 0;
}
/* The bar fills as the chapter's recording plays. Watched chapters stay chalk,
   so the only lime in the rail is where you are. */
.rail-chapter::before,
.rail-chapter::after {
  content: '';
  position: absolute;
  top: 4px;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--liftag-rule);
  transition: background-color 200ms ease-out;
}
.rail-chapter.is-done::before { background: var(--liftag-fg-dim); }
.rail-chapter::after {
  background: var(--liftag-primary);
  transform: scaleX(0);
  transform-origin: left;
}
.rail-chapter[aria-current]::after { transform: scaleX(var(--clip-p)); }
.rail-replay {
  position: absolute;
  top: 17px;
  right: 2px;
  width: 14px;
  height: 14px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.75;
}
@media (hover: hover) {
  .dashboard-rail button:hover { color: var(--liftag-chalk); }
  .rail-chapter:hover::before { background: var(--liftag-fg-mid); }
}

/* Phone and tablet toolbars come and go, so the pin is sized to the stable
   viewport and everything in it to the smallest one. */
@media (max-width: 980px) {
  .dashboard-section {
    --pin-h: calc(var(--liftag-stable-vh) - var(--liftag-nav-h));
    min-height: var(--liftag-stable-vh-470);
  }
  @supports (height: 100svh) {
    .dashboard-section { --view-h: calc(100svh - var(--liftag-nav-h)); }
  }
}

/* ── Stacked ── */
@media (max-width: 860px) and (max-aspect-ratio: 1/1), (max-width: 620px) {
  .dashboard-section {
    --rail-h: calc(126px + var(--liftag-safe-bottom));
    --canvas-h: calc(var(--view-h) - var(--rail-h));
    /* A whole 1440px screen shrunk to a phone's width is unreadable, so the
       punch-in overfills the frame and the camera pans to what matters. */
    --crop: 1.5;
    --pan-max: max(0px, var(--screen-w) / 2 - 50vw);
  }
  .dashboard-camera {
    inset-inline: calc((1 - var(--crop)) * 50%);
    transition: transform 900ms var(--ease-out-quint);
  }
  /* See FOOTAGE_FOCUS. */
  .dashboard-camera.is-locked {
    transform: translate3d(clamp(-1 * var(--pan-max), var(--screen-w) * (0.5 - var(--focus-left)) - 50vw, var(--pan-max)), 0, 0);
  }

  .dashboard-backdrop { --light-x: 50%; }
  .dashboard-backdrop::before,
  .dashboard-backdrop::after { background: radial-gradient(ellipse 80% 36% at 50% 52%, oklch(31% 0.012 210), transparent); }

  .gym-act,
  .coach-act {
    grid-template-areas: 'copy' 'stage' 'features';
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr) auto;
    padding-block: clamp(16px, 3.4svh, 40px) 12px;
  }
  .dashboard-title { font-size: clamp(36px, min(11.4vw, 7svh), 72px); }
  .dashboard-lead {
    max-width: 44ch;
    margin-top: 12px;
    font-size: clamp(16px, 2.3vw, 19px);
    line-height: 1.4;
  }
  .dashboard-stage { margin-block: 12px; }
  .dashboard-features {
    grid-template-columns: minmax(0, 1fr);
    padding: 0;
    border: 0;
  }
  .dashboard-features li {
    padding-block: clamp(7px, 1.3svh, 12px);
    border-top: 1px solid var(--liftag-rule);
  }
  .dashboard-features p { display: none; }

  .dashboard-rail {
    align-items: start;
    padding-bottom: var(--liftag-safe-bottom);
  }
  /* The two dashboards become tabs, over the chapters of the open one. */
  .dashboard-rail .container {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 8px;
  }
  .rail-act { display: contents; }
  .dashboard-rail .rail-act-name {
    grid-row: 1;
    min-height: 44px;
    margin-top: -1px;
    border-top: 2px solid transparent;
    font-size: 15px;
  }
  .dashboard-rail .rail-act-name[aria-current] { border-color: var(--liftag-chalk); }
  .rail-title {
    grid-area: 2 / 1 / auto / -1;
    font-size: clamp(19px, 5.4vw, 28px);
  }
  .rail-act ol {
    display: none;
    grid-area: 3 / 1 / auto / -1;
    margin-top: 8px;
  }
  .rail-act.is-open ol { display: grid; }
}

@media (max-width: 620px) {
  .dashboard-section {
    /* The left and right ends of the pan then cover the whole dashboard between
       them, with nothing lost in the middle. */
    --crop: 2.6;
    --zoom-fill: 1.14;
  }
}

/* Landscape phones and very short windows: the laptop and headline keep the
   height, and the features give up their second line. */
@media (max-height: 540px) and (min-aspect-ratio: 1/1) {
  .dashboard-section { --rail-h: 64px; }
  .dashboard-title { font-size: clamp(28px, min(5.2vw, 11vh), 48px); }
  .dashboard-lead {
    margin-top: 10px;
    font-size: 15px;
    line-height: 1.35;
  }
  .dashboard-features p,
  .dashboard-rail .rail-act-name { display: none; }
  .rail-title { font-size: 19px; }
  .rail-act { display: block; }
  .rail-act ol {
    display: grid;
    margin: 0;
  }
  .dashboard-rail .rail-chapter { font-size: 13px; }
}

/* Reduced motion drops the camera performance. The pin is released and the two
   acts stack as ordinary blocks, each with a still of its own dashboard. */
@media (prefers-reduced-motion: reduce) {
  .dashboard-section { min-height: 0; }
  .dashboard-pin {
    position: static;
    display: block;
    height: auto;
    overflow: visible;
  }
  .dashboard-backdrop,
  .dashboard-laptop,
  .dashboard-handover,
  .dashboard-rail { display: none; }

  .dashboard-act {
    height: auto;
    row-gap: clamp(32px, 4vw, 56px);
    padding-block: clamp(56px, 8vw, 112px);
    grid-template-rows: none;
    pointer-events: auto;
  }
  .dashboard-act :is(.dashboard-copy, .dashboard-features, .dashboard-still) {
    opacity: 1;
    transform: none;
  }
  .dashboard-stage {
    margin: 0;
    aspect-ratio: var(--screen-ratio);
    overflow: hidden;
    border-radius: 12px;
  }
  /* The same crop as the lid makes: see FOOTAGE_HEIGHT in Macbook3D. */
  .dashboard-still {
    height: 105%;
    object-fit: cover;
    object-position: 0 0;
  }
  .dashboard-features p { display: block; }
}
@media (prefers-reduced-motion: reduce) and (max-width: 620px) {
  /* Same crop as the camera makes: the content, without the sidebar. */
  .dashboard-stage { aspect-ratio: 4 / 5; }
  .dashboard-still { object-position: 33% 0; }
}
/* Studio floor under the resting laptop, fading out as the screen fills the frame. */
.light-table {
  position: absolute;
  inset: auto -20% -26% -20%;
  height: 66%;
  transform: perspective(520px) rotateX(58deg);
  transform-origin: 50% 30%;
  background:
    repeating-linear-gradient(90deg, transparent 0 8.3%, #cbd9df1a 8.3% calc(8.3% + 1px)),
    repeating-linear-gradient(transparent 0 39px, #cbd9df1a 39px 40px);
  mask-image: radial-gradient(ellipse 42% 48% at calc(64% - var(--coach-p) * 28%) 28%, black, transparent);
  opacity: calc(1 - var(--zoom-p));
}
.play-key {
  display: inline-flex;
  gap: 12px;
  align-items: center;
  margin-top: clamp(15px, 3vh, 30px);
  border: 0;
  border-radius: 12px;
  padding: 0 22px;
  min-height: 50px;
  color: var(--liftag-ink);
  background: var(--liftag-primary);
  font: 680 17px/1 var(--liftag-font-body);
  box-shadow: inset 0 2px #f4ffa2, 0 4px #859d13, 0 10px 24px #02050840;
  cursor: pointer;
}
.play-key svg { width: 18px; fill: currentColor; }
.play-key:focus-visible { outline: 2px solid var(--liftag-chalk); outline-offset: 6px; }
.play-key:active { transform: translateY(3px); box-shadow: 0 1px #859d13; }
.frame-number { margin-right: 7px; font-size: .82em; opacity: .78; font-variant-numeric: tabular-nums; }
@media (max-width: 1150px), (max-height: 660px) {
  .frame-number { display: none; }
}
@media (max-width: 980px), (max-height: 710px) {
  .play-key { min-height: 44px; padding-inline: 16px; font-size: 15px; margin-top: 12px; }
}
@media (max-height: 570px) { .play-key { display: none; } }
@media (prefers-reduced-motion: no-preference) {
  .play-key svg { transition: transform .42s var(--ease-out-quint); }
  .play-key:hover svg { transform: translateX(4px); }
}
</style>
