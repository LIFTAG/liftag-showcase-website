<script setup lang="ts">
import type { DevClub } from '~/composables/useDevClub'
import type { ClubEvent } from '~/utils/devClub'

const { club } = defineProps<{ club: DevClub }>()
const active = defineModel<number>('active', { required: true })
const text = useDevText()
const ready = useDevReady()
const { snapshot, apply } = club
const views = ['memberApp', 'staff', 'scheduler', 'gate'] as const
const nextView = computed(() => (active.value + 1) % views.length)
const gate = computed(() => active.value === 3)
const isError = computed(() => gate.value ? snapshot.value.pass === 'expired' : active.value === 2 && snapshot.value.queued)
const checked = computed(() => gate.value ? snapshot.value.pass === 'valid' : snapshot.value.booked)

const action = computed(() => {
  const { booked, pass } = snapshot.value
  if (gate.value) return text(pass === 'idle' ? 'reader' : pass === 'valid' ? 'swapPass' : 'tryValid')
  if (booked) return text('again')
  return text(active.value === 0 ? 'claim' : 'simulate')
})

const status = computed(() => {
  const { booked, queued, pass } = snapshot.value
  if (gate.value) return text(pass === 'idle' ? 'idlePass' : pass === 'valid' ? 'passOk' : 'passHold')
  if (active.value === 1) return text(booked ? 'full' : 'open')
  if (active.value === 2) return text(queued ? 'missed' : booked ? 'synced' : 'pending')
  return text(booked ? 'booked' : 'freeSeat')
})

function advance() {
  let event: ClubEvent
  if (gate.value) event = snapshot.value.pass === 'valid' ? 'expired' : 'valid'
  else event = snapshot.value.booked ? 'reset' : 'reserve'
  apply(event)
}
</script>

<template>
  <div class="dv-sample" role="group" :aria-label="text('scenario')">
    <div class="demo-toolbar">
      <span class="demo-brand">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" aria-hidden="true">
          <path d="M2 21 10 4h6a5.2 5.2 0 0 1 0 10h-5l7 7M7 3 2 13" />
        </svg>
        River Club
      </span>
      <span>{{ text('sample') }}</span>
    </div>

    <div class="demo-main" :class="{ 'is-done': checked, 'is-error': isError }">
      <div class="demo-meta"><span>{{ text(views[active]!) }}</span><time datetime="18:00">18:00 · {{ text('location') }}</time></div>
      <div class="demo-status" role="status" aria-atomic="true">
        <svg v-if="checked || isError" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path v-if="isError" d="M12 6v8m0 1.8v2" />
          <path v-else d="m6.8 12.2 3.6 3.6 6.8-7" />
        </svg>{{ status }}
      </div>
      <div class="demo-view">
        <div v-if="active === 0" class="demo-layout">
          <div class="demo-seats" :aria-label="text('classRoster')" role="img"
            :aria-description="text('capacity') + ' ' + snapshot.occupied + '/12'">
            <span v-for="i in 12" :key="i" :class="{ 'last-seat': i === 12 }">
              <svg v-if="i === 12 && checked" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m3 10 5 5L17 5"/></svg>
              <template v-else>{{ String(i).padStart(2, '0') }}</template>
            </span>
          </div>
          <div class="demo-data">
            <div><span>{{ text('booking') }}</span><b>{{ snapshot.occupied }} / 12</b></div>
            <div><span>{{ text('reserve') }} 12</span><strong>{{ text(checked ? 'yours' : 'available') }}</strong></div>
          </div>
        </div>

        <div v-else-if="active === 1" class="demo-roster">
          <div class="demo-count"><span>{{ text('capacity') }}</span><strong>{{ snapshot.occupied }} / 12</strong></div>
          <div class="demo-meter" aria-hidden="true"><i v-for="i in 12" :key="i" :class="{ filled: i <= snapshot.occupied }" /></div>
          <div class="demo-count"><span>{{ text('waitlist') }}</span><strong>{{ snapshot.waitlist }}</strong></div>
          <div class="demo-count"><span>{{ text('reserve') }} 12</span><strong>{{ text(checked ? 'newArrival' : 'available') }}</strong></div>
        </div>

        <div v-else-if="active === 2" class="demo-delivery">
          <div class="demo-count"><span>{{ text('updateId') }}</span><code>{{ snapshot.bookingId ?? '—' }}</code></div>
          <div class="demo-count"><span>{{ text('attempt') }}</span><code>{{ snapshot.attempts }}</code></div>
          <p>{{ text(checked ? 'syncNote' : 'syncBefore') }}</p>
          <button v-if="checked" type="button" class="demo-replay" @click="apply(snapshot.queued ? 'retry' : 'miss')">
            {{ text(snapshot.queued ? 'restore' : 'interrupt') }}
          </button>
        </div>

        <div v-else class="demo-lane">
          <DevApiLane :eligible="snapshot.pass === 'idle' ? undefined : checked" />
          <p>{{ text('entryNote') }}</p>
        </div>
      </div>

      <button type="button" class="dv-button demo-act" :disabled="!ready" :class="{ reset: checked && !gate }" @click="advance">
        {{ action }}
        <svg v-if="checked && !gate" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
          <path d="M3 11a9 9 0 1 1 2 7M3 4v7h7" />
        </svg>
        <DevArrow v-else />
      </button>
    </div>
    <button class="demo-next" type="button" :disabled="!ready" @click="active = nextView">
      <span>{{ text('nextView') }}</span>
      <strong>{{ text(views[nextView]!) }} <DevArrow /></strong>
    </button>
  </div>
</template>

<style scoped>
.dv-sample {
  --inset: clamp(18px, 2.2vw, 36px);
  --paper: oklch(17.2% .006 144);
  display: flex;
  flex-direction: column;
  align-self: stretch;
  min-width: 0;
  background: var(--paper);
  color: var(--dv-fg);
}
.demo-toolbar, .demo-meta, .demo-next, .demo-count {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  color: var(--dv-muted);
  font-size: .865rem;
  line-height: 1.4;
}
.demo-toolbar {
  min-height: 68px;
  padding: 14px var(--inset);
  border-bottom: 1px solid var(--dv-line);
  font-size: .75rem;
  color: var(--dv-sub);
}
.demo-brand { display: flex; align-items: center; gap: 9px; font: 675 1.09rem var(--dv-display); color: var(--dv-fg); letter-spacing: -.05em; }
.demo-brand svg { color: var(--dv-accent); }
.demo-main { display: flex; flex-direction: column; flex: 1; padding: 29px var(--inset) 0; min-width: 0; }
.demo-main.is-error { --signal: oklch(83% .143 65); }
.demo-meta { flex-wrap: wrap; font-size: .84rem; }
.demo-meta time { font: var(--dv-fine); letter-spacing: -.02em; }
.demo-status { display: flex; align-items: center; gap: 10px; margin-top: 9px; font: 555 clamp(1.42rem, 2vw, 2.2rem)/1.12 var(--dv-display); letter-spacing: -.05em; }
.demo-status svg { flex: none; color: var(--signal, var(--dv-accent)); }
.demo-view { display: grid; align-items: center; flex: 1; padding-block: 22px; min-height: 235px; }
.demo-layout { display: grid; align-items: center; gap: 24px; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); }
.demo-data { display: grid; gap: 22px; font-size: .8rem; color: var(--dv-muted); }
.demo-data b, .demo-data strong { display: block; margin-top: 4px; font: 540 1.17rem/1.15 var(--dv-display); letter-spacing: -.034em; }
.demo-data b { color: var(--dv-fg); }
.demo-data strong { color: var(--dv-accent); }
.demo-seats { display: grid; grid-template-columns: repeat(4, minmax(0,1fr)); gap: clamp(5px, .7vw, 12px); }
.demo-seats span {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  min-width: 0;
  aspect-ratio: 1.1;
  background: oklch(25.5% .006 144);
  border: 1px solid rgb(241 250 237 / .075);
  color: var(--dv-muted);
  font: var(--dv-fine);
}
.demo-seats .last-seat { background: rgb(204 255 0 / .055); color: var(--dv-accent); border-color: var(--dv-accent); }
.is-done .demo-seats .last-seat { background: var(--dv-accent); color: var(--dv-bg); }
.demo-count { min-height: 37px; }
.demo-count + .demo-count { border-top: 1px solid var(--dv-line); margin-top: 4px; padding-top: 5px; }
.demo-count strong { text-align: right; line-height: 1.22; font-size: .95rem; font-weight: 525; color: var(--dv-fg); }
.demo-count code { font: 500 .875rem var(--liftag-font-mono); color: var(--dv-fg); }
.demo-meter { display: flex; gap: 4px; margin-block: 6px 21px; }
.demo-meter i { flex: 1; height: 23px; border-radius: 3px; background: var(--dv-line); }
.demo-meter i.filled { background: var(--dv-accent); }
.demo-delivery p, .demo-lane p { color: var(--dv-muted); font-size: .845rem; line-height: 1.48; margin-top: 12px; }
.demo-lane { text-align: center; }
.is-done .demo-lane { color: var(--dv-accent); }
.is-error .demo-lane { color: var(--signal); }
.demo-lane :deep(svg) { width: min(94%, 270px); }
.demo-replay { font: inherit; background: none; border: 0; text-decoration: underline; text-underline-offset: .26em; font-size: .875rem; padding: 12px 0; color: var(--signal, var(--dv-accent)); }
.demo-act { width: 100%; gap: 14px; justify-content: space-between; min-height: 49px; padding: 10px 17px; font-size: .93rem; text-align: left; }
.demo-act.reset { background: transparent; border: 1px solid rgb(216 223 208 / .37); color: var(--dv-fg); }
.demo-act.reset:hover { background: var(--dv-panel); }
.demo-next {
  width: 100%;
  min-height: 66px;
  border: none;
  padding: 13px var(--inset) 16px;
  font-size: .81rem;
  line-height: 1.28;
  background: none;
}
.demo-next strong { color: var(--dv-fg); font-weight: 520; display: flex; align-items: center; gap: 7px; }
.demo-next:focus-visible { outline-offset: -5px; }
@media (hover: hover) and (pointer: fine) {
  .demo-next:hover strong { color: var(--dv-accent); }
}
@media (max-width: 1100px) {
  .demo-seats span { aspect-ratio: .88; }
  .demo-layout { gap: 14px; }
}
@media (max-width: 850px) {
  .demo-toolbar { min-height: 53px; }
  .demo-main { padding-top: 22px; }
  .demo-view { min-height: 200px; padding-block: 18px; }
  .demo-seats span { max-height: 55px; width: 100%; aspect-ratio: 1; }
  .demo-next { min-height: 57px; }
}
@media (max-width: 435px) {
  .demo-layout { grid-template-columns: 1fr; gap: 15px; }
  .demo-data { display: flex; justify-content: space-between; gap: 8px; }
  .demo-data b, .demo-data strong { font-size: .96rem; }
  .demo-seats span { aspect-ratio: 1.94; }
  .demo-meta, .demo-next { font-size: .77rem; }
  .demo-count strong { font-size: .855rem; }
  .demo-view { min-height: 215px; }
}
@media (prefers-reduced-motion: no-preference) {
  .demo-seats .last-seat, .demo-meter i { transition: background-color .19s; }
  .demo-status svg { animation: dv-check .23s var(--dv-ease); }
}
@keyframes dv-check { from { opacity: .46; transform: scale(.91); } }
</style>
