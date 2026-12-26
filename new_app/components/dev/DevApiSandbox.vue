<script setup lang="ts">
import { devSandboxScenarios, fetchDevSandbox, type DevSandboxResponse } from '~/utils/devSandbox'

const text = useDevText()
const active = shallowRef<typeof devSandboxScenarios[number]>(devSandboxScenarios[0])
const data = shallowRef<DevSandboxResponse>()
const pending = shallowRef(false)
const failed = shallowRef(false)
const ready = shallowRef(false)
const copied = shallowRef(false)
const raw = useTemplateRef<HTMLElement>('raw')
let controller: AbortController | undefined
let timer: ReturnType<typeof setTimeout> | undefined

async function run(scenario = active.value) {
  controller?.abort()
  const request = new AbortController()
  controller = request
  active.value = scenario
  pending.value = true
  failed.value = false
  copied.value = false
  data.value = undefined
  const limit = window.setTimeout(() => request.abort(), 10000)
  try {
    const result = await fetchDevSandbox(scenario.id, request.signal)
    if (request === controller) data.value = result
  } catch {
    if (request === controller) failed.value = true
  } finally {
    clearTimeout(limit)
    if (request === controller) pending.value = false
  }
}

async function copyResult() {
  if (!raw.value) return
  try {
    await navigator.clipboard.writeText(raw.value.textContent ?? '')
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2500)
  } catch {
    // When clipboard access is disabled, leave the response selected for manual copy.
    if (raw.value) window.getSelection()?.selectAllChildren(raw.value)
  }
}

onMounted(() => {
  ready.value = true
  void run()
})
onBeforeUnmount(() => {
  controller?.abort()
  controller = undefined
  clearTimeout(timer)
})
</script>

<template>
  <section id="sandbox" class="dv-section api-sandbox" aria-labelledby="sandbox-title">
    <div class="dv-container api-play">
      <div>
        <p class="dv-eyebrow">{{ text('apiSandbox') }}</p>
        <h2 id="sandbox-title" class="dv-heading">{{ text('apiTry') }}</h2>
        <p class="dv-body">{{ text('apiNote') }}</p>
        <fieldset :disabled="!ready">
          <legend>{{ text('apiSelect') }}</legend>
          <button v-for="(scenario, i) of devSandboxScenarios" :key="scenario.id" type="button"
            :aria-pressed="scenario.id === active.id" aria-controls="api-result" @click="run(scenario)">
            <span aria-hidden="true">0{{ i + 1 }}</span>{{ text(scenario.id) }} <DevArrow />
          </button>
        </fieldset>
      </div>
      <div id="api-result" :aria-busy="pending">
        <a class="api-get" :href="active.path">
          <span>GET</span><code>{{ active.path }}</code><DevArrow />
        </a>
        <div role="status" aria-atomic="true" class="api-result-text">
          <template v-if="failed">
            <p>{{ text('apiError') }}</p>
            <button type="button" class="dv-link" @click="run()">{{ text('apiRetry') }} <DevArrow /></button>
          </template>
          <template v-else-if="data">
            <p v-if="'eligible' in data" :class="{ 'api-no': !data.eligible }">
              <strong>{{ text(data.eligible ? 'apiYes' : 'apiNo') }}</strong>
              {{ text(data.eligible ? 'apiDay' : data.reason === 'expired' ? 'apiExpired' : 'apiWrong') }}
            </p>
            <div v-else>
              <p v-for="item of data.classes" :key="item.startsAt" class="api-slot">
                <span>{{ item.startsAt.slice(11, 16) }} · {{ item.name }}</span>
                <span>{{ item.spotsLeft }} / {{ item.capacity }} {{ text('apiLeft') }}</span>
              </p>
            </div>
          </template>
          <p v-else>{{ text('apiLoading') }}</p>
        </div>
        <div v-if="data" class="api-json">
          <div class="api-tools">
            <span>200 OK · JSON</span>
            <button type="button" @click="copyResult">{{ text(copied ? 'apiCopied' : 'apiCopy') }}</button>
          </div>
          <pre ref="raw" tabindex="0" role="region" :aria-label="text('apiResponse')"><code>{{ JSON.stringify(data, null, 2) }}</code></pre>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.api-sandbox { background: var(--dv-panel); }
.api-play { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr); gap: 8%; align-items: start; }
.dv-heading { font-size: clamp(3.5rem, 5.3vw, 6rem); }
.dv-body { margin: 18px 0 32px; max-width: 46ch; }
fieldset, legend { margin: 0; padding: 0; border: 0; min-width: 0; }
legend { color: var(--dv-muted); font-weight: 540; margin-bottom: 12px; font-size: .89rem; }
button { border: 0; color: inherit; background: none; padding: 0; }
fieldset button {
  display: grid;
  width: 100%;
  grid-template-columns: 32px 1fr auto;
  align-items: center;
  text-align: left;
  font-size: clamp(1.02rem, 1.33vw, 1.35rem);
  font-weight: 555;
  letter-spacing: -.03em;
  padding-block: 18px;
  border-top: 1px solid var(--dv-line);
}
fieldset button:last-child { border-bottom: 1px solid var(--dv-line); }
fieldset button span { font: 500 .74rem var(--liftag-font-mono); }
fieldset button[aria-pressed=true], button:hover, .api-get span, .api-get:hover { color: var(--dv-accent); }
fieldset button[aria-pressed=false] svg { opacity: 0; }
#api-result {
  background: var(--dv-bg);
  border: 1px solid var(--dv-line);
  border-radius: 9px;
  padding-inline: clamp(18px, 2.4vw, 42px);
  font-size: .96rem;
  min-height: 388px;
}
.api-get { display: flex; align-items: center; gap: 14px; padding-block: 22px; text-decoration: none; border-bottom: 1px solid var(--dv-line); }
.api-get svg { transform: rotate(-45deg); margin-left: auto; }
.api-get, code, .api-tools { font: 500 clamp(.74rem, .95vw, .9rem)/1.62 var(--liftag-font-mono); overflow-wrap: anywhere; }
.api-result-text { padding-block: clamp(22px, 3.2vw, 54px); line-height: 1.55; }
.api-result-text strong { display: block; font-size: clamp(1.7rem, 2.7vw, 3rem); color: var(--dv-accent); letter-spacing: -.06em; }
.api-result-text .api-no strong { color: #ffce75; }
.api-slot, .api-tools { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.api-slot { font-weight: 600; padding-block: 5px; }
.api-slot span + span { color: var(--dv-accent); }
.api-tools { border-top: 1px solid var(--dv-line); padding-top: 10px; color: var(--dv-muted); }
.api-tools button { min-height: 44px; text-decoration: underline; text-underline-offset: .3em; }
pre { margin: 6px 0 28px; max-height: 18em; white-space: pre-wrap; overflow: auto; scrollbar-color: var(--dv-muted) var(--dv-bg); }
pre:focus-visible { outline: 2px solid var(--dv-accent); outline-offset: 4px; }
@media (max-width: 840px) {
  .api-play { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .dv-heading { font-size: clamp(2.65rem, 10.4vw, 4.5rem); }
  fieldset button { padding-block: 14px; }
  fieldset button svg { transform: rotate(90deg); }
  .api-slot { font-size: .85rem; }
  #api-result { min-height: 355px; }
  .api-get { gap: 8px; }
}
@media (prefers-reduced-motion: no-preference) {
  fieldset button svg { transition: opacity .16s ease-out; }
  .api-json, .api-result-text strong, .api-slot { animation: result-in 270ms var(--ease-out-quart); }
}
@keyframes result-in { from { opacity: .3; transform: translateY(5px); } }
</style>
