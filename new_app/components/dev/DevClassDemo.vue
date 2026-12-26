<script setup lang="ts">
const active = defineModel<number>('active', { required: true })
const text = useDevText()
const booked = shallowRef(false)
const missed = shallowRef(false)
const pass = shallowRef<'idle' | 'valid' | 'expired'>('idle')
const views = ['memberApp', 'staff', 'scheduler', 'gate'] as const
const gate = computed(() => active.value === 3)
const attention = computed(() => gate.value ? pass.value === 'expired' : active.value === 2 && missed.value)
const confirmed = computed(() => gate.value ? pass.value === 'valid' : booked.value)
const nextView = computed(() => (active.value + 1) % views.length)
const viewLabel = computed(() => text(views[active.value]!))
const action = computed(() => {
  if (gate.value) return text(pass.value === 'idle' ? 'reader' : pass.value === 'valid' ? 'swapPass' : 'tryValid')
  if (booked.value) return text('again')
  return text(active.value === 0 ? 'claim' : 'simulate')
})

const status = computed(() => {
  if (gate.value) return text(pass.value === 'idle' ? 'idlePass' : pass.value === 'valid' ? 'passOk' : 'passHold')
  if (active.value === 1) return text(booked.value ? 'full' : 'open')
  if (active.value === 2) return text(missed.value ? 'missed' : booked.value ? 'synced' : 'pending')
  return text(booked.value ? 'booked' : 'freeSeat')
})

function advance() {
  if (gate.value) {
    pass.value = pass.value === 'valid' ? 'expired' : 'valid'
    return
  }
  booked.value = !booked.value
  missed.value = false
  pass.value = 'idle'
}
</script>

<template>
  <div class="dv-sample" role="group" :aria-label="text('scenario')">
    <div class="dv-stamp"><span>{{ text('scenario') }}</span><span>{{ text('sample') }}</span></div>

    <div class="dv-pass" :class="{ 'is-booked': confirmed, 'is-missed': attention }">
      <div class="dv-pass__cover">
        <img :src="gate ? '/images/dev/club-entry.webp' : '/images/dev/strength-class.webp'" width="1280" height="720" alt="" loading="lazy" />
        <div class="dv-session">
          <div>{{ text('booking') }} <small>{{ text('location') }}</small></div>
          <time datetime="18:00">18:00</time>
        </div>
      </div>
      <div class="dv-pass__body">
        <div :key="active" class="dv-pass__role">{{ viewLabel }}</div>
        <div class="dv-pass__status" role="status" aria-atomic="true">
          <span class="dv-indicator" aria-hidden="true">
            <span v-if="attention">!</span>
            <svg v-else-if="confirmed" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.1">
              <path d="m3 8 3.2 3.2L13 4.5" />
            </svg>
          </span>
          <span :key="status">{{ status }}</span>
        </div>

        <div v-if="gate" class="dv-gate">
          <svg width="68" height="44" viewBox="0 0 68 44" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <rect x="3" y="3" width="9" height="38" rx="3" /><rect x="56" y="3" width="9" height="38" rx="3" />
            <path d="M12 23h19" /><path d="M56 23H37" />
          </svg>
          <p>{{ text('entryNote') }}</p>
        </div>
        <div v-else-if="active === 2">
          <div class="dv-route">
            <span v-for="(key, index) in views.slice(0, 3)" :key="key">
              <DevArrow v-if="index" />{{ text(key) }}
            </span>
          </div>
          <button v-if="booked" type="button" class="dv-outage" @click="missed = !missed">
            {{ text(missed ? 'restore' : 'interrupt') }}
          </button>
        </div>
        <div v-else class="dv-capacity">
          <div aria-hidden="true" class="dv-seats"><i v-for="i in 12" :key="i" /></div>
          <div class="dv-capacity__legend">
            <span>{{ text('capacity') }}</span>
            <strong>{{ booked ? 12 : 11 }} / 12</strong>
          </div>
          <div v-if="active === 1" class="dv-capacity__legend">
            <span>{{ text('waitlist') }}</span><strong>{{ booked ? 2 : 3 }}</strong>
          </div>
        </div>
      </div>
      <div class="dv-perf" />
      <div class="dv-pass__action">
        <button type="button" class="dv-button" @click="advance">
          {{ action }}
          <svg v-if="confirmed" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M3 11a9 9 0 1 1 2 7M3 4v7h7" />
          </svg>
          <DevArrow v-else />
        </button>
      </div>
    </div>
    <button class="dv-switch" type="button" @click="active = nextView">
      {{ text('nextView') }} <strong>{{ text(views[nextView]!) }}</strong> <DevArrow />
    </button>
  </div>
</template>

<style scoped>
.dv-sample {
  --pass: oklch(21% .006 132);
  --paper: oklch(16.7% .004 124);
  position: relative;
  padding: clamp(72px, 7vw, 110px) 25px clamp(12px, 2.4vw, 52px);
  display: grid;
  place-items: center;
  border-radius: 6px;
  background-color: var(--paper);
  background-image: radial-gradient(circle, rgb(238 245 230 / .13) .75px, transparent .95px);
  background-size: 15px 15px;
}
.dv-stamp {
  position: absolute;
  top: clamp(16px, 2.2vw, 32px);
  inset-inline: clamp(14px, 2.25vw, 34px);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  text-transform: uppercase;
  font: 550 clamp(.54rem, .69vw, .75rem)/1.4 var(--liftag-font-mono);
  letter-spacing: .075em;
  color: var(--dv-muted);
}
.dv-stamp span:first-child { color: var(--dv-accent); }
.dv-stamp span + span { text-align: right; }
.dv-pass {
  width: min(100%, 390px);
  border-radius: 20px;
  overflow: hidden;
  color: var(--dv-fg);
  background: var(--pass);
  box-shadow: 0 22px 50px -14px rgb(3 5 4 / .65), 0 0 0 1px var(--dv-line);
}
.dv-pass__cover { position: relative; }
.dv-pass__cover img { width: 100%; height: auto; aspect-ratio: 2.35; object-fit: cover; }
.dv-session {
  display: flex;
  justify-content: space-between;
  align-items: end;
  position: absolute;
  inset: auto 0 0;
  background: linear-gradient(0deg, rgb(6 7 6 / .95), transparent);
  padding: 48px 6% 20px;
  gap: 8px;
  font-size: clamp(1.05rem, 1.65vw, 1.42rem);
  font-weight: 650;
  letter-spacing: -.04em;
}
.dv-session small, .dv-pass__role {
  display: block;
  font: 600 .65rem/1.5 var(--liftag-font-mono);
  text-transform: uppercase;
  letter-spacing: .1em;
  color: var(--dv-muted);
}
.dv-session small { margin-top: 5px; }
.dv-session time { font: 700 2.8rem/1 var(--dv-display); }
.dv-pass__body { padding: 24px 6%; min-height: 193px; }
.dv-gate { display: flex; align-items: center; gap: 20px; margin-top: 21px; font-size: .82rem; line-height: 1.5; color: var(--dv-muted); }
.dv-gate svg { flex-shrink: 0; stroke-linecap: round; }
.dv-gate path:first-of-type { transform-origin: 12px 23px; }
.dv-gate path + path { transform-origin: 56px 23px; }
.is-booked .dv-gate path { transform: rotate(-80deg); stroke: var(--dv-accent); }
.is-booked .dv-gate path + path { transform: rotate(80deg); }
.is-missed .dv-gate path { stroke: #ffce75; }
.dv-pass__status { display: flex; align-items: center; gap: .55em; margin-top: 9px; font-size: clamp(1rem, 1.4vw, 1.25rem); font-weight: 620; }
.dv-indicator { display: grid; place-items: center; flex: 0 0 auto; width: 1.15em; height: 1.15em; color: var(--dv-bg); border: 2px solid var(--dv-accent); border-radius: 50%; }
.is-booked .dv-indicator { background: var(--dv-accent); }
.is-missed .dv-indicator { background: #ffce75; border-color: #ffce75; }
.is-missed .dv-indicator span { line-height: 1; font-weight: 800; font-size: .85em; }
.dv-switch, .dv-outage {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  min-height: 44px;
  font-size: .85rem;
  color: var(--dv-muted);
  border: 0;
  background: none;
  padding: 0;
}
.dv-switch { margin-top: 16px; gap: .44em; flex-wrap: wrap; }
.dv-switch strong, .dv-switch svg { color: var(--dv-fg); }
.dv-outage { text-underline-offset: .25em; text-decoration: underline; }
.dv-switch:hover strong, .dv-switch:hover svg, .dv-outage:hover { color: var(--dv-accent); }
.dv-capacity, .dv-route { margin-top: 22px; }
.dv-seats { display: flex; gap: 4px; }
.dv-seats i { flex: 1; background: var(--dv-accent); border-radius: 2px; height: 12px; }
.dv-seats i:last-child { background: var(--dv-line); transition: background-color .18s ease-out; }
.is-booked .dv-seats i:last-child { background: var(--dv-accent); }
.dv-capacity__legend { display: flex; justify-content: space-between; margin-top: 10px; font-size: .82rem; color: var(--dv-muted); }
.dv-capacity__legend strong { color: var(--dv-fg); font: 600 .83rem var(--liftag-font-mono); }
.dv-route { display: flex; align-items: center; justify-content: space-between; font-size: .77rem; text-align: center; line-height: 1.4; }
.dv-route span { display: flex; gap: 5px; align-items: center; padding: 0 2px; min-width: 0; }
.dv-route svg { color: var(--dv-muted); width: 16px; }
.is-booked .dv-route svg { color: var(--dv-accent); }
.is-missed .dv-route span:last-child svg { color: #ffce75; }
.dv-perf { position: relative; border-top: 2px dashed var(--dv-line); }
.dv-perf::before, .dv-perf::after {
  content: '';
  position: absolute;
  inset: -11px auto auto -10px;
  width: 20px;
  height: 20px;
  background: var(--paper);
  border-radius: 50%;
}
.dv-perf::after { left: auto; right: -10px; }
.dv-pass__action { padding: 19px 6%; }
.dv-pass__action button { width: 100%; font-size: .94rem; min-height: 48px; }
.is-booked .dv-pass__action button { background: var(--dv-line); color: var(--dv-fg); }
@media (max-width: 470px) {
  .dv-sample { padding: 56px 14px 10px; }
  .dv-pass__body { min-height: 180px; }
  .dv-route { font-size: .7rem; }
  .dv-session time { font-size: 2.3rem; }
  .dv-indicator { width: 1.1em; height: 1.1em; }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-gate path { transition: transform 450ms var(--ease-out-quart); }
  .dv-pass__role, .dv-pass__status > span + span, .dv-capacity, .dv-route { animation: dv-update 280ms var(--ease-out-quart); }
  .is-booked .dv-seats i:last-child { transform-origin: left; animation: dv-fill 360ms var(--ease-out-quart); }
  .is-booked .dv-indicator svg path { stroke-dasharray: 20; animation: dv-check 430ms var(--ease-out-quart); }
  .dv-indicator, .dv-route svg { transition: transform 230ms var(--ease-out-quart); }
  .is-booked .dv-indicator { transform: scale(1.08); }
  .is-booked .dv-route svg { transform: translateX(3px); }
  .is-booked .dv-route span:last-child svg { transition-delay: 50ms; }
}
@keyframes dv-update { from { transform: translateY(5px); opacity: .2; } }
@keyframes dv-fill { from { transform: scaleX(0); } }
@keyframes dv-check { from { stroke-dashoffset: 20; } }
</style>
