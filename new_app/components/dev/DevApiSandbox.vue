<script setup lang="ts">
import { devApi } from '~/content/dev/api'
import { devSandboxScenarios, fetchDevSandbox, type DevSandboxResponse } from '~/utils/devSandbox'

const text = useDevText()
const { locale } = useSiteLocale()
const copy = computed(() => devApi[locale.value].sandbox)
const active = shallowRef<typeof devSandboxScenarios[number]>(devSandboxScenarios[0])
const data = shallowRef<DevSandboxResponse>()
const pass = computed(() => data.value && 'eligible' in data.value ? data.value : undefined)
const failed = shallowRef(false)
const ready = shallowRef(false)
const waiting = computed(() => !data.value && !failed.value)
let controller: AbortController | undefined

async function run(scenario = active.value) {
  controller?.abort()
  const request = new AbortController()
  controller = request
  active.value = scenario
  failed.value = false
  data.value = undefined
  const limit = window.setTimeout(() => request.abort(), 10000)
  try {
    const result = await fetchDevSandbox(scenario.id, request.signal)
    if (request === controller) data.value = result
  } catch {
    if (request === controller) failed.value = true
  } finally {
    clearTimeout(limit)
  }
}

onMounted(() => {
  ready.value = true
  void run()
})
onBeforeUnmount(() => {
  controller?.abort()
  controller = undefined
})
</script>

<template>
  <section id="sandbox" class="dv-section api-sandbox" aria-labelledby="sandbox-title">
    <div class="dv-container">
      <div class="api-intro">
        <div>
          <p class="dv-eyebrow">{{ text('apiSandbox') }}</p>
          <h2 id="sandbox-title" class="dv-heading">{{ text('apiTry') }}</h2>
        </div>
        <p class="dv-body">{{ copy.intro }}</p>
      </div>
      <fieldset :aria-label="text('apiSelect')">
        <!-- Without client code every sample is still a crawlable, working link. -->
        <component :is="ready ? 'button' : 'a'" v-for="scenario of devSandboxScenarios" :key="scenario.id"
          :href="ready ? undefined : scenario.path" :type="ready ? 'button' : undefined"
          :aria-pressed="ready ? scenario.id === active.id : undefined"
          :aria-controls="ready ? 'api-result' : undefined" @click="ready && run(scenario)">
          <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <g v-if="scenario.id === 'valid'">
              <rect x="2" y="5" width="20" height="14" rx="2.5" />
              <path d="M2 9h20M12 14l2 2 4-4" />
            </g>
            <g v-else-if="scenario.id === 'expired'">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 2" />
            </g>
            <g v-else-if="scenario.id === 'wrongClub'">
              <path d="M19.5 10c0 5-7.5 12-7.5 12S4.5 15 4.5 10a7.5 7.5 0 0 1 15 0Z" />
              <circle cx="12" cy="10" r="2.6" />
            </g>
            <g v-else>
              <rect x="3" y="5" width="18" height="16" rx="2.5" />
              <path d="M8 3v4m8-4v4M3 10h18m-14 5h4m-4 3h7" />
            </g>
          </svg>
          {{ text(scenario.id) }}
        </component>
      </fieldset>
      <div id="api-result">
        <a class="api-get" :href="active.path">
          <span>GET</span>
          <code><template v-for="(part, i) in active.path.slice(1).split('/')" :key="i"><wbr v-if="i" />/{{ part }}</template></code>
          <DevArrow />
        </a>
        <div v-if="ready" class="api-panel">
          <div class="api-screen" :class="{ 'is-admitted': pass?.eligible, 'is-denied': pass?.eligible === false }">
            <div class="api-screen-header">
              <strong>River Club</strong>
              <span>{{ active.id === 'classes' ? copy.timetable : copy.lane }}</span>
            </div>
            <DevApiLane v-if="active.id !== 'classes'" :eligible="pass?.eligible" />
            <div role="status" aria-atomic="true" :aria-busy="waiting" class="api-outcome">
              <p v-if="failed">{{ text('apiError') }}</p>
              <template v-else-if="pass">
                <strong>{{ text(pass.eligible ? 'apiYes' : 'apiNo') }}</strong>
                <p>{{ text(pass.eligible ? 'apiDay' : pass.reason === 'expired' ? 'apiExpired' : 'apiWrong') }}</p>
              </template>
              <template v-else-if="data && 'classes' in data">
                <div v-for="item of data.classes" :key="item.startsAt" class="api-slot">
                  <div class="api-slot-title">
                    <strong>{{ item.name }}</strong>
                    <time :datetime="item.startsAt">{{ item.startsAt.slice(11, 16) }}</time>
                  </div>
                  <span>{{ item.spotsLeft }} / {{ item.capacity }} {{ text('apiLeft') }}</span>
                  <div v-if="item.capacity <= 24" class="api-places" aria-hidden="true">
                    <i v-for="n of item.capacity" :key="n" :class="{ free: n > item.capacity - item.spotsLeft }" />
                  </div>
                </div>
                <p>{{ copy.sampleTime }}</p>
              </template>
              <p v-else>{{ text('apiLoading') }}</p>
            </div>
            <button v-if="failed" type="button" class="dv-link" @click="run()">{{ text('apiRetry') }} <DevArrow /></button>
          </div>
          <DevApiCode :scenario="active.id" :data="data" :failed="failed" />
        </div>
        <p v-else class="dv-body api-static">{{ copy.files }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.api-sandbox {
  --api-hint: oklch(84% .117 82);
  background: var(--dv-panel);
  border-bottom: 1px solid var(--dv-line);
}
.api-intro { display: flex; justify-content: space-between; align-items: flex-end; gap: 20px 6%; }
.api-intro h2 { font-size: clamp(2.35rem, 4.45vw, 5.2rem); }
.api-intro .dv-body { width: min(45%, 48ch); text-wrap: pretty; }
fieldset {
  display: grid;
  padding: 0;
  margin: clamp(32px, 4.2vw, 72px) 0 0;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  min-width: 0;
  border: none;
}
button { border: none; background: none; padding: 0; }
fieldset :is(button, a) {
  position: relative;
  display: flex;
  gap: clamp(8px, .85vw, 16px);
  align-items: center;
  justify-content: center;
  padding: 18px 10px;
  color: var(--dv-muted);
  font-size: clamp(.95rem, 1.15vw, 1.18rem);
  font-weight: 550;
  letter-spacing: -.025em;
  line-height: 1.34;
  text-align: left;
  text-decoration: none;
}
fieldset svg, .api-get span { flex-shrink: 0; }
fieldset button::after {
  content: '';
  position: absolute;
  height: 2px;
  background: var(--dv-accent);
  inset: auto 0 -1px;
  opacity: 0;
  transform: scaleX(.8);
}
fieldset button[aria-pressed=true] { color: var(--dv-fg); }
fieldset button[aria-pressed=true] svg, .api-get span { color: var(--dv-accent); }
fieldset button[aria-pressed=true]::after { opacity: 1; transform: scaleX(1); }
#api-result { border: 1px solid var(--dv-line); }
.api-static { padding: 28px; }
@media (scripting: enabled) {
  .api-static { min-height: 370px; }
}
.api-get {
  display: flex;
  align-items: center;
  gap: clamp(10px, 1.4vw, 20px);
  padding: 17px clamp(14px, 2.2vw, 36px);
  background: var(--dv-bg);
  border-bottom: 1px solid var(--dv-line);
  text-decoration: none;
}
.api-get svg { transform: rotate(-45deg); margin-left: auto; }
.api-get, .api-get code, .api-slot time { font: 520 clamp(.75rem, .98vw, .98rem)/1.55 var(--liftag-font-mono); }
.api-get code { overflow-wrap: anywhere; min-width: 0; }
.api-panel { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); align-items: stretch; }
.api-screen {
  --api-signal: var(--dv-muted);
  border-right: 1px solid var(--dv-line);
  background: oklch(21% .006 155);
  padding-inline: clamp(16px, 2.2vw, 36px);
  display: flex;
  gap: 14px;
  flex-direction: column;
  align-items: center;
  padding-bottom: 26px;
  min-height: 370px;
}
.api-screen.is-admitted { --api-signal: var(--dv-accent); }
.api-screen.is-denied { --api-signal: var(--api-hint); }
.api-screen-header, .api-slot-title { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.api-screen-header {
  width: 100%;
  border-bottom: 1px solid var(--dv-line);
  padding-block: 14px;
  min-height: 60px;
}
.api-screen-header strong { font: 630 1.09rem var(--dv-display); letter-spacing: -.04em; }
.api-screen-header span { font-size: .81rem; color: var(--dv-muted); text-align: right; }
.api-screen .api-lane { color: var(--api-signal); margin-block: auto 0; }
.api-outcome { width: 100%; text-align: center; margin-block: auto; }
.api-outcome > strong {
  display: block;
  font: 570 clamp(1.7rem, 2.28vw, 2.7rem)/1.16 var(--dv-display);
  color: var(--api-signal);
  letter-spacing: -.047em;
  margin-bottom: 8px;
}
.api-outcome > p { font-size: .97rem; line-height: 1.5; text-wrap: pretty; max-width: 38ch; margin-inline: auto; }
.api-slot { margin-inline: auto; max-width: 26rem; text-align: left; }
.api-slot + .api-slot { margin-top: 21px; }
.api-slot-title strong { font: 570 clamp(1.3rem, 1.7vw, 1.8rem) var(--dv-display); letter-spacing: -.04em; }
.api-slot span, .api-slot + p { color: var(--dv-muted); font-size: .9rem; }
.api-slot span { display: block; margin-top: 3px; }
.api-slot + p { margin-top: 24px; }
.api-places { display: flex; gap: 4px; margin-top: 12px; }
.api-places i { flex: 1; height: 8px; background: var(--dv-line); }
.api-places i.free { background: var(--dv-accent); }
@media (hover: hover) and (pointer: fine) {
  fieldset button:hover, .api-get:hover { color: var(--dv-fg); background: rgb(214 227 221 / .04); }
}
@media (prefers-reduced-motion: no-preference) {
  fieldset button::after { transition: transform 190ms var(--ease-out-quart), opacity 120ms ease-out; }
}
@media (max-width: 900px) {
  .api-intro { display: block; }
  .api-intro .dv-body { margin-top: 18px; width: auto; max-width: 52ch; }
  fieldset { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px 12px; }
  fieldset :is(button, a) { justify-content: flex-start; font-size: .95rem; padding: 14px 0; }
  fieldset svg { width: 20px; }
  fieldset button[aria-pressed=true] { color: var(--dv-accent); }
}
@media (max-width: 760px) {
  .api-panel { grid-template-columns: minmax(0, 1fr); }
  .api-screen { border-right: 0; min-height: 0; border-bottom: 1px solid var(--dv-line); padding-bottom: 20px; }
  .api-screen-header { min-height: 52px; }
  .api-screen-header strong { font-size: .99rem; }
  .api-outcome > p { font-size: .9rem; }
}
@media (max-width: 480px) {
  fieldset :is(button, a) { font-size: .84rem; }
  .api-get { padding-block: 12px; gap: 8px; }
  .api-get code { font-size: .72rem; }
  .api-get svg { width: 17px; }
}
@media (max-width: 350px) {
  fieldset svg { display: none; }
  .api-screen-header { gap: 8px; }
  .api-screen-header span { font-size: .73rem; }
}
</style>
