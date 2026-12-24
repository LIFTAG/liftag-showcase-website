<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const ready = useControlsReady()
const duration = 90
const left = shallowRef(duration)
const running = shallowRef(false)
const seconds = computed(() => String(left.value % 60).padStart(2, '0'))
const time = computed(() => Math.floor(left.value / 60) + ':' + seconds.value)
let timer: ReturnType<typeof setTimeout> | undefined
let remaining = duration * 1000
let end = 0

function reset() {
  clearTimeout(timer)
  running.value = false
  left.value = duration
  remaining = duration * 1000
}

// Schedule the next change of digit against a fixed deadline. Background
// timer throttling mustn't add time to a rest interval.
function tick() {
  remaining = Math.max(0, end - Date.now())
  left.value = Math.ceil(remaining / 1000)
  if (remaining > 0) timer = setTimeout(tick, remaining - (left.value - 1) * 1000)
  else running.value = false
}

function toggle() {
  if (running.value) {
    clearTimeout(timer)
    remaining = Math.max(0, end - Date.now())
    left.value = Math.ceil(remaining / 1000)
    running.value = false
  } else {
    if (!remaining) reset()
    end = Date.now() + remaining
    running.value = true
    tick()
  }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="merge-bench" :class="{ finished: left === 0 }">
    <img src="/assets/training/props/timer.webp" width="352" height="352" data-travel="25" loading="lazy" alt="">
    <div role="timer" class="timer-display" :aria-label="time">
      <template v-for="(digit, i) of time" :key="i">
        <b v-if="digit === ':'">:</b>
        <span v-else :key="digit">{{ digit }}</span>
      </template>
    </div>
    <button type="button" class="start" :disabled="!ready" :aria-label="t(running ? 'marketing.merge.pause' : 'marketing.merge.start')" @click="toggle">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path v-if="running" d="M5 4h5v16H5zm9 0h5v16h-5z" />
        <path v-else d="M6 3l15 9-15 9z" />
      </svg>
    </button>
    <button type="button" :disabled="!running && left === duration" :aria-label="t('marketing.merge.reset')" @click="reset">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2.3" d="M4 10a8.6 8.6 0 1 1 1 7M3.5 3v7.5h7" /></svg>
    </button>
    <span class="sr-only" role="status">{{ !left ? t('marketing.merge.done') : '' }}</span>
  </div>
</template>

<style scoped>
.merge-bench { display: flex; align-items: center; margin: 22px 0; gap: clamp(5px, .75vw, 12px); }
.merge-bench img { width: clamp(70px, 6.7vw, 110px); height: auto; }
.timer-display {
  display: flex;
  align-items: center;
  font: 800 clamp(32px, 3.5vw, 56px)/1 var(--liftag-font-display);
  font-variant-numeric: tabular-nums;
  color: var(--liftag-primary);
  gap: .09em;
}
.timer-display span {
  position: relative;
  padding: .18em .15em .12em;
  background: linear-gradient(#33393a, #161919);
  box-shadow: inset 0 1px #ffffff38, 0 2px 4px #030607;
  border-radius: .1em;
}
.timer-display span::after { content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: #07080838; }

button { display: grid; place-items: center; padding: 0; width: 44px; height: 44px; border: 0; border-radius: 50%; color: var(--liftag-chalk); background: #2a3133; }
button.start { background: var(--liftag-primary); color: var(--liftag-ink); margin-left: .4em; }
button:hover:enabled { color: var(--liftag-ink); background: var(--liftag-chalk); }
button:active:enabled { scale: .94; }
button:focus-visible { outline: 2px solid var(--liftag-chalk); outline-offset: 4px; }
button:disabled { opacity: .46; }
svg { width: 22px; fill: currentColor; }
.finished .timer-display { color: var(--liftag-chalk); }
@media (prefers-reduced-motion: no-preference) {
  .timer-display span { animation: flip .28s var(--ease-out-quint); }
}
@keyframes flip { from { transform: perspective(90px) rotateX(-64deg); } }
@media (max-width: 980px), (max-height: 700px) {
  .merge-bench { margin: 12px 0 0; }
  .merge-bench img { width: 50px; }
  .timer-display { font-size: 30px; }
}
</style>
