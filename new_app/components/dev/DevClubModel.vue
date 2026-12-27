<script setup lang="ts">
import type { DevClub } from '~/composables/useDevClub'

const props = defineProps<{ club: DevClub }>()
defineEmits<{ tour: [service: number] }>()
const text = useDevText()
const ready = useDevReady()
const canvas = useTemplateRef<HTMLCanvasElement>('camera')
const topView = useTemplateRef<HTMLImageElement>('topView')
const { overhead, moving, requested, plate, busy, failed, preload, change } = useClubCamera(canvas, topView)
const current = shallowRef(0)
const inspected = shallowRef(false)
const hover = shallowRef<number>()
const zone = computed(() => hover.value ?? (inspected.value || overhead.value ? current.value : -1))
// Footprints in the 1000 × 748 camera plane. Unlike a CSS perspective
// transform these follow the actual studio and lanes in each projection.
const perimeters = [
  ['M377 510 517 566 553 542 414 486Z', 'M494 630 728 630 728 551 494 551Z'],
  ['M536 461 753 549 918 440 701 352Z', 'M583 403 948 403 948 47 583 47Z'],
  ['M478 591 608 644 710 576 580 523Z', 'M726 711 945 711 945 492 726 492Z'],
] as const
// Each anchor comes from the same world point projected by render-club.py.
// The last two coordinates are the ends of the leader lines on the cutaway.
const rooms = [
  { title: 'overview', label: 'deskTag', service: 1, model: [45.18, 62.15, 20, 77], plan: [59.24, 79.62] },
  { title: 'memberView', label: 'bookingTag', service: 0, model: [76.43, 58.02, 84, 18], plan: [84.93, 33.78] },
  { title: 'entryView', label: 'entryTag', service: 3, model: [57.73, 70.82, 81, 87], plan: [80.2, 79.38] },
] as const
const selection = computed(() => rooms[current.value]!)
const value = computed(() => {
  const snapshot = props.club.snapshot.value
  if (current.value === 2) return text(snapshot.pass === 'idle' ? 'idlePass' : snapshot.pass === 'valid' ? 'passOk' : 'passHold')
  if (current.value === 1) return text(snapshot.booked ? 'booked' : 'freeSeat')
  return text('booking') + ' · ' + snapshot.occupied + '/12'
})
function choose(i: number) {
  current.value = i
  inspected.value = true
}
const next = (delta: number) => choose((current.value + delta + rooms.length) % rooms.length)
function inspect(i: number, event: PointerEvent) {
  if (event.pointerType === 'mouse') hover.value = i
}
let x = 0
let y = 0
function start(e: TouchEvent) {
  x = e.touches[0]!.clientX
  y = e.touches[0]!.clientY
}
function finish(e: TouchEvent) {
  const dx = e.changedTouches[0]!.clientX - x
  const dy = e.changedTouches[0]!.clientY - y
  if (e.touches.length || Math.abs(dx) < Math.max(48, Math.abs(dy) * 1.6)) return
  if (e.cancelable) e.preventDefault()
  next(dx > 0 ? -1 : 1)
}
</script>

<template>
  <div class="dv-scene" role="group" :aria-label="text('screens')">
    <div class="model" :class="{ 'is-moving': moving, 'is-plan': overhead }">
      <div class="model-switch" role="group" :aria-label="text('modelView')" :aria-busy="busy"
        @pointerenter="preload">
        <button type="button" :disabled="!ready" :aria-pressed="!requested" @click="change(false, !$event.detail)">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
            <path d="M10 1.6 18 6v8l-8 4.4L2 14V6zM2 6l8 4.4L18 6M10 10.4v8"/>
          </svg>{{ text('model') }}
        </button>
        <button type="button" :disabled="!ready" :aria-pressed="requested" @click="change(true, !$event.detail)">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="M3 3h14v14H3zM3 11h6m3 0h5M9 3v4m0 2v2m3 0v6"/>
          </svg>{{ text('plan') }}
        </button>
      </div>
      <p v-if="failed" class="model-fail" role="alert">{{ text('planFailed') }}</p>
      <div class="plate">
        <button class="dv-device" :disabled="!ready" :aria-label="text('next') + ' · ' + text(selection.title)"
          type="button" @click="next(1)" @touchstart.passive="start" @touchend="finish">
          <img class="cutaway" src="/images/dev/river-club.webp" width="1984" height="1484"
            fetchpriority="high" :alt="text('modelAlt')" />
          <img v-if="plate" ref="topView" class="overhead" src="/images/dev/river-plan.webp" width="1360" height="1017" alt="" />
          <canvas ref="camera" class="orbit" aria-hidden="true" />
        </button>
        <svg class="footprints" viewBox="0 0 1000 748" aria-hidden="true">
          <path v-for="(pair, i) of perimeters" :key="i" :d="pair[overhead ? 1 : 0]"
            :class="{ 'lit': i === zone }" />
        </svg>
        <svg class="leaders" viewBox="0 0 1000 748" aria-hidden="true" fill="none">
          <path v-for="({ model: [px, py, ex, ey] }, i) in rooms" :key="i" :class="{ selected: current === i }"
            :d="'M' + (px * 10) + ' ' + (py * 7.48) + ' V' + ((ey > py ? ey - 4 : ey + 6) * 7.48) + ' L' + (ex * 10) + ' ' + (ey * 7.48)" />
        </svg>
        <button v-for="({ label, title, model, plan }, i) in rooms" :key="title" type="button" :disabled="!ready"
          class="pin" :class="'room-' + i" :aria-pressed="current === i"
          :aria-label="text(label) + ' · ' + text(title)" aria-controls="model-detail"
          @pointerenter="inspect(i, $event)" @pointerleave="hover = undefined"
          @focus="hover = i" @blur="hover = undefined"
          :style="{ '--px': model[0], '--py': model[1], '--ex': model[2], '--ey': model[3],
            '--ax': plan[0], '--ay': plan[1] }" @click="choose(i)">
          <span class="pin-centre" aria-hidden="true"><i /></span>
          <span class="pin-name">{{ text(label) }}</span>
        </button>
      </div>
    </div>
    <div id="model-detail" class="dv-picker">
      <button type="button" :disabled="!ready" :aria-label="text('previous')" @click="next(-1)"><DevArrow /></button>
      <a class="dv-caption" href="#club-example" :title="text('testZone')" @click="$emit('tour', selection.service)">
        <span aria-live="polite" aria-atomic="true">
          <strong>{{ text(selection.title) }}</strong>
          <span>{{ value }}</span>
        </span>
        <DevArrow />
      </a>
      <button type="button" :disabled="!ready" :aria-label="text('next')" @click="next(1)"><DevArrow /></button>
    </div>
  </div>
</template>

<style scoped>
.dv-scene { position: relative; min-width: 0; isolation: isolate; }
.model { position: relative; }
.model::before {
  content: '';
  position: absolute;
  pointer-events: none;
  z-index: -2;
  inset: -14% -13% -7%;
  background: radial-gradient(ellipse at 56% 48%, oklch(38% .012 145 / .64), transparent 66%);
}
.model::after {
  content: '';
  position: absolute;
  z-index: -1;
  inset: -18% -16%;
  background-image: linear-gradient(30deg, transparent 49.65%, rgb(213 230 221 / .07) 49.7% 50.3%, transparent 50.35%),
                    linear-gradient(-30deg, transparent 49.65%, rgb(213 230 221 / .07) 49.7% 50.3%, transparent 50.35%);
  background-size: 80px 46.2px;
  mask-image: radial-gradient(ellipse at center, currentColor 32%, transparent 71%);
}
.model-switch {
  position: absolute;
  z-index: 4;
  top: 3%;
  right: 4.7%;
  display: flex;
  padding: 3px;
  border: 1px solid var(--dv-line);
  border-radius: 9px;
  background: var(--dv-bg);
  gap: 1px;
}
.model-switch button {
  position: relative;
  display: flex;
  gap: 7px;
  align-items: center;
  font-size: .79rem;
  font-weight: 525;
  letter-spacing: -.024em;
  min-height: 34px;
  padding: 6px 12px;
  background: none;
  border: none;
  border-radius: 6px;
  color: var(--dv-muted);
}
.model-switch button::after { content: ''; position: absolute; inset: -5px 0; }
.model-switch button[aria-pressed=true] { color: var(--dv-fg); background: oklch(27.5% .007 144); }
.model-switch button[aria-pressed=true] svg { color: var(--dv-accent); }
.model-switch[aria-busy=true] button { cursor: progress; }
.model-fail { position: absolute; z-index: 3; right: 5%; top: 11%; font-size: .9rem; }
.plate {
  position: relative;
  container-type: inline-size;
  aspect-ratio: 1000/748;
}
.dv-device {
  position: absolute;
  inset: 0;
  padding: 0;
  border: none;
  background: none;
  width: 100%;
  touch-action: pan-y pinch-zoom;
  filter: drop-shadow(0 26px 23px rgb(3 5 4 / .53));
}
.dv-device > *, .leaders, .footprints { position: absolute; inset: 0; width: 100%; height: 100%; user-select: none; -webkit-user-drag: none; }
.footprints { pointer-events: none; fill: rgb(204 255 0 / .15); stroke: var(--dv-accent); stroke-width: 2; stroke-linejoin: round; }
.footprints path, .is-moving .footprints { opacity: 0; }
.footprints .lit { opacity: 1; }
.dv-device > * { pointer-events: none; }
.dv-device:focus-visible { outline-offset: -9px; border-radius: 24px; }
.overhead, .orbit, .is-plan .cutaway, .is-moving :is(.cutaway, .overhead) { visibility: hidden; }
.is-plan:not(.is-moving) .overhead, .is-moving .orbit { visibility: visible; }
.is-plan .plate { transform: scale(.83); transform-origin: center 78%; }
.is-moving .plate { transform: none; }
.leaders { stroke: rgb(237 242 230 / .85); stroke-width: 1.3; pointer-events: none; filter: drop-shadow(0 0 2px rgb(8 10 8 / .7)); }
.leaders .selected { stroke: var(--dv-accent); stroke-width: 1.8; }
.pin {
  --pin-color: var(--dv-fg);
  position: absolute;
  left: calc(var(--px) * 1%);
  top: calc(var(--py) * 1%);
  transform: translate(-50%, -50%);
  display: grid;
  place-items: center;
  padding: 0;
  width: 46px;
  height: 46px;
  border: none;
  background: transparent;
  border-radius: 50%;
  color: var(--dv-fg);
}
.pin[aria-pressed=true], .pin:focus-visible { --pin-color: var(--dv-accent); }
.pin-centre {
  display: grid;
  place-items: center;
  width: clamp(26px, 3.65cqw, 38px);
  aspect-ratio: 1;
  color: var(--pin-color);
  background: oklch(16% .005 144 / .85);
  border: 1px solid currentColor;
  box-shadow: 0 0 0 4px rgb(4 7 3 / .15), 0 2px 6px rgb(9 11 8 / .42);
  border-radius: 50%;
}
.pin-centre i, .pin-centre i::after { display: block; width: 11px; height: 1.5px; background: currentColor; }
.pin-centre i::after { content: ''; transform: rotate(90deg); }
.pin[aria-pressed=true] .pin-centre {
  background: var(--dv-accent);
  color: var(--dv-bg);
  box-shadow: 0 0 0 5px rgb(204 255 0 / .24), 0 1px 5px rgb(0 8 3 / .4);
}
.pin[aria-pressed=true] i { width: 8px; height: 8px; border-radius: 50%; }
.pin[aria-pressed=true] i::after { display: none; }
.pin-name {
  position: absolute;
  top: calc(50% + (var(--ey) - var(--py)) * .748cqw);
  left: calc(50% + (var(--ex) - var(--px)) * 1cqw);
  transform: translate(-50%, -50%);
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 34px;
  padding: 0 12px;
  border-radius: 6px;
  font-size: clamp(.78rem, 1.5cqw, .97rem);
  line-height: 1.2;
  font-weight: 550;
  letter-spacing: -.018em;
  white-space: nowrap;
  color: var(--pin-color);
  background: oklch(14.4% .004 124);
  box-shadow: 0 0 0 1px var(--dv-line), 0 4px 16px rgb(0 6 3 / .22);
}
.pin-name::after { content: ''; position: absolute; inset: -6px 0; }
.pin[aria-pressed=true] .pin-name { box-shadow: 0 0 0 1px rgb(204 255 0 / .56); }
.is-plan .pin { left: calc(var(--ax) * 1%); top: calc(var(--ay) * 1%); }
.is-plan .pin-centre { transform: scale(1.17); }
.is-plan :is(.pin-name, .leaders), .is-moving :is(.pin, .leaders) { opacity: 0; pointer-events: none; }
.dv-picker { position: relative; display: flex; align-items: center; justify-content: center; gap: clamp(13px, 1.5vw, 30px); }
.dv-picker button {
  width: 44px;
  height: 44px;
  border: 1px solid rgb(226 231 226 / .32);
  background: none;
  color: var(--dv-fg);
  border-radius: 100%;
  display: grid;
  place-items: center;
}
.dv-picker button:first-child .dv-arrow { transform: rotate(180deg); }
.dv-caption { display: flex; align-items: center; text-decoration: none; justify-content: space-between; gap: 16px; }
.dv-caption > span:first-child { display: grid; min-width: 159px; gap: 4px; }
.dv-caption strong { font-size: .96rem; font-weight: 530; }
.dv-caption > span:first-child span { color: var(--dv-muted); font: 440 .78rem/1.35 var(--liftag-font-body); }
.dv-caption .dv-arrow { transform: rotate(45deg); color: var(--dv-accent); }
@media (hover: hover) and (pointer: fine) {
  .dv-picker button:hover { border-color: var(--dv-fg); }
  .dv-caption:hover strong, .pin:hover, .model-switch button:hover { --pin-color: var(--dv-accent); color: var(--dv-accent); }
}
@media (max-width: 1000px) {
  .model-switch button { font-size: .75rem; min-height: 33px; gap: 6px; padding-inline: 8px; }
  .model-switch { top: 0; }
  .pin-name { min-height: 29px; padding: 0 9px; font-size: .72rem; }
}
@media (max-width: 850px) {
  .dv-scene { width: 112%; margin-left: -6%; }
  .model-switch { right: 6%; }
  .dv-picker { margin-top: 6px; }
}
@media (max-width: 590px) {
  .model { padding-top: 22px; }
  .model-switch { right: 5.6%; top: -2px; }
  .model-switch button { min-height: 32px; padding: 0 9px; }
  .model-switch svg { display: none; }
  .pin-name { font-size: .69rem; min-height: 27px; padding-inline: 7px; }
  .pin-centre { width: 24px; }
  .dv-caption { gap: 5px; }
  .dv-caption > span:first-child { gap: 2px; }
  .dv-picker { gap: 14px; }
  .dv-picker button { width: 40px; height: 40px; }
  .dv-caption strong { font-size: .9rem; }
  .dv-caption > span:first-child span { font-size: .76rem; }
}
@media (max-width: 370px) {
  .model { padding-top: 29px; }
  .dv-picker { gap: 10px; }
  .dv-caption .dv-arrow { display: none; }
  .dv-caption > span:first-child { min-width: 148px; }
}
@media (prefers-reduced-motion: no-preference) {
  .footprints path { transition: opacity .16s; }
  .pin-centre, .pin-name, .dv-picker button, .model-switch button {
    transition: color .15s, background-color .15s, border-color .2s, box-shadow .22s, transform .24s var(--dv-ease);
  }
  .pin:active .pin-centre, .dv-picker button:active { scale: .933; }
  @media (hover: hover) and (pointer: fine) {
    .pin:hover .pin-centre { scale: 1.1; }
  }
}
</style>
