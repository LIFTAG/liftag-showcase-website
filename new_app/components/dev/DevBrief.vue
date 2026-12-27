<script setup lang="ts">
import type { DevService } from '~/content/dev/service'
import { devGuide } from '~/content/dev/guide'
import { contactErrorMessage } from '~/utils/contactError'
import {
  DEV_LIMITS, DEV_LOCATIONS, DEV_PROJECTS, devPayload, validateDevBrief,
  type DevBrief, type DevErrors, type DevProject,
} from '~/utils/devBrief'

defineProps<{ options: DevService['services'] }>()
const project = defineModel<DevProject>({ required: true })
const text = useDevText()
const route = useRoute()
const { locale, href } = useSiteLocale()
const { campaign, track } = useDevLinks()
const { status, errorCode, submit, reset } = useContactSubmit()
const pending = computed(() => status.value === 'submitting')
const ready = shallowRef(false)
const enabled = computed(() => ready.value && !pending.value && status.value !== 'success')
const sample = shallowRef(false)
const problem = useTemplateRef<HTMLTextAreaElement>('problem')
const token = shallowRef('')
const challengeNeeded = shallowRef(false)
const fields = reactive<Omit<DevBrief, 'project'>>({ name: '', email: '', gym: '', locations: 'unsure', brief: '' })
const errors = shallowRef<DevErrors>({})
const summary = computed(() => challengeNeeded.value ? text('challenge') : contactErrorMessage(errorCode.value, locale.value))
const verification = useTemplateRef<{ load: () => void, reset: () => void }>('verification')
const confirmation = useTemplateRef<HTMLElement>('confirmation')
const error = useTemplateRef<HTMLElement>('error')
const form = useTemplateRef<HTMLFormElement>('form')
const inputs = [
  { key: 'name', autocomplete: 'name', type: 'text' },
  { key: 'email', autocomplete: 'email', type: 'email' },
  { key: 'gym', autocomplete: 'organization', type: 'text' },
] as const
const id = useId()
let started = false

function begin() {
  if (!started) track('dev_brief_start')
  started = true
}
function edit(key: keyof DevErrors) {
  if (errors.value[key]) errors.value = { ...errors.value, [key]: undefined }
  if (status.value === 'error') reset()
  if (key === 'brief') sample.value = false
}
async function send() {
  if (!enabled.value) return
  begin()
  const values = { ...fields, project: project.value }
  errors.value = validateDevBrief(values)
  if (Object.keys(errors.value).length) {
    await nextTick()
    form.value?.querySelector<HTMLElement>('[aria-invalid=true]')?.focus()
    return
  }
  if (!token.value) {
    verification.value?.load()
    challengeNeeded.value = true
  } else {
    await submit(devPayload(values, token.value, locale.value, campaign.value))
    if (status.value === 'success') {
      track('dev_brief_sent')
      await nextTick()
      confirmation.value?.focus()
      return
    }
    verification.value?.reset()
  }
  await nextTick()
  error.value?.focus()
}
watch(token, value => { if (value) challengeNeeded.value = false })
// A sample remains a suggestion until the first edit. From then on changing
// language or selecting a different service must leave the owner's words alone.
const suggestion = computed(() =>
  devGuide[locale.value].examples[DEV_PROJECTS.indexOf(project.value)]?.body ?? text('example'))
watch(suggestion, next => {
  if (sample.value) fields.brief = next
})
function useSample() {
  if (pending.value || (fields.brief && !sample.value)) return
  begin()
  edit('brief')
  sample.value = true
  fields.brief = suggestion.value
  nextTick(() => {
    problem.value?.focus({ preventScroll: true })
    problem.value?.select()
  })
}
// Prerendered routes restore query parameters after the initial mount. Wait for
// the route to settle, and never replace a visitor's input on later navigation.
watch([ready, () => route.query.example], ([mounted, key]) => {
  if (!mounted || !key || started || fields.brief || project.value !== 'other') return
  const i = DEV_PROJECTS.findIndex(value => value === key)
  const example = devGuide[locale.value].examples[i]
  if (example) {
    project.value = DEV_PROJECTS[i]!
    fields.brief = example.body
    sample.value = true
  }
})
onMounted(() => { ready.value = true })
</script>

<template>
  <section id="brief" class="dv-section" aria-labelledby="brief-title">
    <div class="dv-container dv-brief">
      <div>
        <p class="dv-eyebrow">{{ text('brief') }}</p>
        <h2 id="brief-title" class="dv-heading">{{ text('contactTitle') + ' ' }}<br /><em>{{ text('contactEm') }}</em></h2>
        <p class="dv-body">{{ text('contactBody') }}</p>
        <p class="dv-alternative">{{ text('paid') }}</p>
        <p class="dv-mail">{{ text('byEmail') }} <a href="mailto:info@liftag.fit?subject=LIFTAG%20Dev%20project%20enquiry">info@liftag.fit</a></p>
      </div>
      <div v-if="status === 'success'" ref="confirmation" class="dv-thanks" role="status" tabindex="-1">
        <h3>{{ text('received') }}</h3>
        <p class="dv-body">{{ text('thanks') }}</p>
      </div>
      <form v-else ref="form" novalidate method="post" :aria-busy="pending"
        @submit.prevent="send" @focusin="verification?.load()" @input="begin" @change="begin">
        <fieldset :disabled="!enabled">
          <legend>{{ text('project') }}</legend>
          <div class="dv-picks">
            <label v-for="(key, i) of DEV_PROJECTS" :key="key">
              <input v-model="project" type="radio" name="project" :value="key" />
              <span>{{ options[i]?.title ?? text('other') }}</span>
            </label>
          </div>
          <div class="dv-fields">
            <div v-for="input in inputs" :key="input.key">
              <label :for="id + input.key">{{ text(input.key) }}</label>
              <input :id="id + input.key" v-model="fields[input.key]" :name="input.key" :type="input.type"
                :maxlength="DEV_LIMITS[input.key]" :autocomplete="input.autocomplete" required
                :aria-invalid="!!errors[input.key]" :aria-describedby="errors[input.key] ? id + input.key + '-error' : undefined"
                @input="edit(input.key)" />
              <p v-if="errors[input.key]" :id="id + input.key + '-error'" role="alert" class="dv-error">{{ text(errors[input.key]!) }}</p>
            </div>
            <div>
              <label :for="id + 'locations'">{{ text('locations') }}</label>
              <select :id="id + 'locations'" v-model="fields.locations" name="locations">
                <option v-for="n in DEV_LOCATIONS" :key="n" :value="n">{{ n === 'unsure' ? text('unsure') : n }}</option>
              </select>
            </div>
          </div>
          <div class="dv-problem">
            <label :for="id + 'problem'">{{ text('problem') }}</label>
            <button v-if="!fields.brief" type="button" class="dv-load" @click="useSample">
              {{ text('projectPrompt') }}
            </button>
          </div>
          <p v-if="sample" role="status" class="dv-sample-tip">{{ text('sampleLoaded') }}</p>
          <textarea :id="id + 'problem'" ref="problem" v-model="fields.brief" name="brief" required rows="5"
            :placeholder="text('example')" :maxlength="DEV_LIMITS.brief" :aria-invalid="!!errors.brief"
            :aria-describedby="id + 'hint' + (errors.brief ? ' ' + id + 'problem-error' : '')" @input="edit('brief')" />
          <p v-if="errors.brief" :id="id + 'problem-error'" role="alert" class="dv-error">{{ text(errors.brief) }}</p>
          <p :id="id + 'hint'" class="dv-hint">{{ text('noPrivate') }}</p>
        </fieldset>
        <p v-if="summary" ref="error" class="dv-error" role="alert" tabindex="-1">{{ summary }}</p>
        <DevVerification ref="verification" v-model="token" />
        <div class="dv-send">
          <button type="submit" class="dv-button" :disabled="!enabled">
            {{ text(pending ? 'sending' : 'send') }} <DevArrow />
          </button>
          <p class="dv-hint">{{ text('consent') }} <a :href="href('/privacy-policy')">{{ text('privacy') }}</a></p>
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.dv-brief { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 7%; }
.dv-brief h2 { font-size: clamp(2.85rem, 5.06vw, 5.8rem); }
.dv-brief h2:lang(sk) { font-size: clamp(2.65rem, 4.5vw, 5.15rem); }
.dv-brief .dv-body { margin-top: 24px; max-width: 41ch; }
.dv-alternative, .dv-mail { font-size: .94rem; max-width: 45ch; margin-top: 22px; color: var(--dv-muted); line-height: 1.65; }
.dv-brief a { color: var(--dv-fg); }
.dv-mail a { color: var(--dv-accent); margin-left: .3em; }
.dv-thanks { border-top: 1px solid var(--dv-line); padding-top: 32px; }
.dv-thanks h3 { color: var(--dv-accent); font-size: 2.4rem; letter-spacing: -.055em; }
.dv-brief form, fieldset { min-width: 0; margin: 0; padding: 0; border: 0; }
fieldset:disabled { opacity: .7; }
label, legend { display: block; padding: 0; font-size: .925rem; line-height: 1.4; font-weight: 580; }
.dv-picks { display: flex; flex-wrap: wrap; gap: 9px; margin: 13px 0 32px; }
.dv-picks label { position: relative; }
.dv-picks input { position: absolute; inset: 0; margin: 0; height: 100%; width: 100%; opacity: 0; cursor: pointer; }
.dv-picks span { display: flex; align-items: center; padding: 0 14px; border: 1px solid var(--dv-line); font-size: .88rem; font-weight: 520; min-height: 44px; border-radius: 7px; }
.dv-problem { display: flex; align-items: center; justify-content: space-between; gap: 8px; min-height: 42px; }
.dv-load { min-height: 42px; background: none; padding: 0; color: var(--dv-accent); border: none; font-size: .82rem; text-decoration: underline; text-underline-offset: .23em; text-align: right; }
.dv-problem + textarea { margin-top: 0; }
.dv-problem + .dv-sample-tip { margin-top: 0; }
.dv-picks input:checked + span { border-color: var(--dv-accent); color: var(--dv-accent); background: rgb(204 255 0 / .065); }
.dv-picks input:focus-visible + span { outline: 2px solid var(--dv-accent); outline-offset: 3px; }
.dv-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 22px 18px; margin-bottom: 22px; }
.dv-fields input, select, textarea {
  display: block;
  width: 100%;
  margin-top: 10px;
  min-height: 50px;
  padding: 12px 14px;
  color: var(--dv-fg);
  color-scheme: dark;
  background: var(--dv-panel);
  border: 1px solid rgb(222 227 222 / .33);
  border-radius: 8px;
  font: inherit;
  font-size: 1rem;
  line-height: 1.45;
}
textarea { resize: vertical; }
textarea::placeholder { color: oklch(70% .006 124); }
.dv-brief [aria-invalid=true] { border-color: oklch(77% .14 28); }
.dv-hint, .dv-error, .dv-sample-tip { font-size: .82rem; line-height: 1.5; margin-top: 10px; color: var(--dv-muted); }
.dv-error { color: oklch(78% .15 26); }
.dv-sample-tip { color: var(--dv-accent); }
.dv-send { display: flex; flex-wrap: wrap; align-items: center; gap: 16px 24px; }
.dv-send .dv-hint { margin: 0; flex: 1 1 200px; }
@media (max-width: 960px) {
  .dv-brief { grid-template-columns: minmax(0, 1fr); gap: 44px; }
  .dv-brief .dv-body, .dv-alternative { max-width: 58ch; }
}
@media (max-width: 530px) {
  .dv-brief h2, .dv-brief h2:lang(sk) { font-size: 10.1vw; }
  .dv-fields { grid-template-columns: 1fr; }
  .dv-picks { gap: 7px; }
  .dv-picks span { font-size: .8rem; padding-inline: 12px; }
  .dv-send .dv-button { width: 100%; }
}
</style>
