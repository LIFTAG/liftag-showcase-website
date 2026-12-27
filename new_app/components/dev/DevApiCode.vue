<script setup lang="ts">
import { devApi } from '~/content/dev/api'
import { devApiExample } from '~/utils/devApiExample'
import type { DevSandboxResponse, DevSandboxScenario } from '~/utils/devSandbox'

const props = defineProps<{
  scenario: DevSandboxScenario
  data?: DevSandboxResponse
  failed: boolean
}>()
const text = useDevText()
const { locale } = useSiteLocale()
const copy = computed(() => devApi[locale.value].sandbox)
const examples = computed(() => devApiExample(props.scenario))
const modes = ['json', 'curl', 'javascript'] as const
const labels = { json: 'JSON', curl: 'cURL', javascript: 'JavaScript' }
const mode = shallowRef<typeof modes[number]>('json')
const code = computed(() => mode.value === 'json'
  ? (props.data ? JSON.stringify(props.data, null, 2) : '')
  : examples.value[mode.value])

// Use text nodes for code, including strings from the JSON response.
const tokens = computed(() => code.value.split(/("(?:[^"\\]|\\.)*"|'[^']*'|\b(?:true|false|\d+|const|await|throw|new|if)\b)/g)
  .map((value, i, parts) => {
    if (i % 2 === 0) return { value, color: '' }
    if (value.startsWith('"') && parts[i + 1]?.startsWith(':')) return { value, color: 'key' }
    return { value, color: /^['"]/.test(value) ? 'literal' : 'primitive' }
  }))

const raw = useTemplateRef<HTMLElement>('raw')
const feedback = shallowRef<'copied' | 'selected'>()
const copyLabel = computed(() => mode.value === 'json' ? text('apiCopy') : copy.value.copy)
const feedbackLabel = computed(() => feedback.value === 'selected' ? copy.value.selected : text('apiCopied'))
let timer: ReturnType<typeof setTimeout> | undefined

function resetFeedback() {
  feedback.value = undefined
  clearTimeout(timer)
}

async function copyCode() {
  const value = code.value
  if (!value) return
  resetFeedback()
  try {
    await navigator.clipboard.writeText(value)
    if (value !== code.value || !raw.value) return
    feedback.value = 'copied'
  } catch {
    // When clipboard access is blocked, select the exact text for manual copy.
    const selection = window.getSelection()
    if (value !== code.value || !raw.value || !selection) return
    selection.selectAllChildren(raw.value)
    feedback.value = 'selected'
  }
  timer = setTimeout(resetFeedback, 2600)
}

watch(code, resetFeedback)
onBeforeUnmount(resetFeedback)
</script>

<template>
  <div class="api-code">
    <div class="api-tools">
      <div role="group" :aria-label="copy.examples">
        <button v-for="key in modes" :key="key" type="button" :aria-pressed="mode === key"
          @click="mode = key">{{ key === 'json' ? copy.output : labels[key] }}</button>
      </div>
      <button type="button" :disabled="!code" class="api-copy" :aria-label="copyLabel" :title="copyLabel" @click="copyCode">
        <svg width="18" height="18" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">
          <path v-if="feedback === 'copied'" d="m4 12 5 5L20 6" />
          <g v-else>
            <rect x="8" y="8" width="12" height="13" rx="1.5" />
            <path d="M15.5 5V4A1.5 1.5 0 0 0 14 2.5H4A1.5 1.5 0 0 0 2.5 4v11A1.5 1.5 0 0 0 4 16.5h1" />
          </g>
        </svg>
      </button>
      <span class="api-copied" aria-live="polite">{{ feedback ? feedbackLabel : '' }}</span>
    </div>
    <div class="api-source">
      <pre v-if="code" :key="scenario + mode" ref="raw" tabindex="0" role="region"
        :aria-label="mode === 'json' ? text('apiResponse') : labels[mode]"><code><span
          v-for="(token, i) of tokens" :key="i" :class="token.color">{{ token.value }}</span></code></pre>
      <p v-else>{{ failed ? copy.unavailable : text('apiLoading') }}</p>
    </div>
    <p class="api-help">{{ scenario === 'classes' ? copy.classHint : copy.passHint }}</p>
  </div>
</template>

<style scoped>
.api-code {
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--dv-bg);
  padding: 0 clamp(16px, 2.2vw, 36px);
}
.api-tools, [role=group], button { display: flex; align-items: center; }
.api-tools {
  justify-content: space-between;
  position: relative;
  min-height: 60px;
  border-bottom: 1px solid var(--dv-line);
}
[role=group] { flex-wrap: wrap; column-gap: clamp(14px, 1.68vw, 30px); }
button {
  background: none;
  border: none;
  color: var(--dv-muted);
  font-size: .88rem;
  font-weight: 520;
  min-height: 44px;
  padding: 0;
  letter-spacing: -.015em;
  position: relative;
}
button[aria-pressed=true] { color: var(--dv-fg); }
button[aria-pressed=true]::after {
  content: '';
  position: absolute;
  height: 2px;
  inset: auto 0 2px;
  background: var(--dv-accent);
}
.api-copy { min-width: 44px; margin-right: -10px; justify-content: center; }
.api-copy:disabled { opacity: .46; }
.api-copied {
  position: absolute;
  z-index: 1;
  top: 100%;
  right: 0;
  max-width: 28ch;
  line-height: 1.45;
  background: var(--dv-fg);
  color: var(--dv-bg);
  font-size: .83rem;
  font-weight: 560;
  pointer-events: none;
}
.api-copied:not(:empty) { padding: .6em .9em; }
.api-source { flex: 1; padding-block: 22px; min-height: 206px; }
.api-source p, .api-help { color: var(--dv-muted); font-size: .88rem; line-height: 1.5; text-wrap: pretty; }
.api-help { padding-block: 17px 20px; border-top: 1px solid var(--dv-line); }
pre {
  margin: 0;
  font: 460 clamp(.75rem, .94vw, .93rem)/1.64 var(--liftag-font-mono);
  max-height: 21em;
  white-space: pre-wrap;
  overflow: auto;
  overflow-wrap: anywhere;
  scrollbar-color: var(--dv-muted) var(--dv-bg);
}
pre:focus-visible { outline: 2px solid var(--dv-accent); outline-offset: 4px; }
code { font: inherit; letter-spacing: -.02em; }
.key { color: var(--dv-fg); }
.literal { color: oklch(83% .053 223); }
.primitive { color: var(--dv-accent); }
@media (hover: hover) and (pointer: fine) {
  button:enabled:hover { color: var(--dv-accent); }
}
@media (max-width: 560px) {
  .api-tools { min-height: 52px; }
  button { font-size: .79rem; }
  .api-source { min-height: 0; padding-block: 18px; }
}
@media (max-width: 350px) {
  [role=group] { column-gap: 9px; }
  button { font-size: .74rem; }
}
</style>
