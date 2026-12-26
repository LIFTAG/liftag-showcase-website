<script setup lang="ts">
// Mount the challenge only when someone approaches the form. A blocked third-party
// script must still leave a clear way to reach the team by email.
const token = defineModel<string>({ required: true })
const text = useDevText()
const host = useTemplateRef<HTMLElement>('host')
const widget = useTemplateRef<{ reset: () => void }>('widget')
const active = shallowRef(false)
const compact = shallowRef(false)
const failed = shallowRef(false)
const attempt = shallowRef(0)
let seen: IntersectionObserver | undefined
let resize: ResizeObserver | undefined
let timeout: ReturnType<typeof setTimeout> | undefined

function reset() {
  token.value = ''
  widget.value?.reset()
}

function retry() {
  failed.value = false
  attempt.value++
}

const options = computed(() => ({
  theme: 'dark' as const,
  size: compact.value ? 'compact' as const : 'flexible' as const,
  'expired-callback': () => { token.value = '' },
  'error-callback': () => {
    token.value = ''
    failed.value = true
    return true
  },
}))

watch([active, attempt, compact], () => {
  token.value = ''
  clearTimeout(timeout)
  if (active.value) {
    timeout = setTimeout(() => {
      if (!token.value && !host.value?.querySelector('iframe')) failed.value = true
    }, 12000)
  }
})
watch(token, value => {
  if (value) {
    failed.value = false
    clearTimeout(timeout)
  }
})

onMounted(() => {
  if (!host.value) return
  compact.value = host.value.clientWidth < 300
  resize = new ResizeObserver(() => { compact.value = (host.value?.clientWidth ?? 300) < 300 })
  resize.observe(host.value)
  seen = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting) {
      active.value = true
      seen?.disconnect()
    }
  }, { rootMargin: '350px' })
  seen.observe(host.value)
})
onBeforeUnmount(() => {
  clearTimeout(timeout)
  seen?.disconnect()
  resize?.disconnect()
})
defineExpose({ reset, load: () => { active.value = true } })
</script>

<template>
  <div ref="host" class="dv-verify">
    <ClientOnly>
      <NuxtTurnstile v-if="active" :key="String(compact) + attempt" ref="widget" v-model="token" :options="options" />
    </ClientOnly>
    <p v-if="failed" role="alert">
      {{ text('noChallenge') }}
      <button type="button" class="dv-link" @click="retry">{{ text('retry') }}</button>
    </p>
  </div>
</template>

<style scoped>
.dv-verify { min-height: 66px; margin-block: 20px; font-size: .92rem; line-height: 1.5; }
.dv-verify button { background: none; border: 0; padding: 0; text-decoration: underline; }
</style>
