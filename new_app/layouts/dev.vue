<script setup lang="ts">
const { href } = useSiteLocale()
const { guide, api, service, track } = useDevLinks()
const text = useDevText()
const route = useRoute()
const app = useNuxtApp()
useHead({ link: [{ rel: 'preload', as: 'font', href: '/assets/fonts/archivo-latin.woff2', type: 'font/woff2', crossorigin: '' }] })

// The router restores a prerendered page's query during suspense resolution.
// Count the visit only once that hook has run and attribution is available.
const ready = shallowRef(false)
if (import.meta.client && app.isHydrating) {
  const off = app.hooks.hookOnce('app:suspense:resolve', () => { ready.value = true })
  onBeforeUnmount(off)
} else {
  onMounted(() => { ready.value = true })
}
watch([ready, () => route.path], ([mounted]) => {
  if (mounted) track('dev_view')
}, { flush: 'post' })
</script>

<template>
  <div id="top" class="dv">
    <a class="dv-skip" href="#content">{{ text('skip') }}</a>
    <DevHeader />
    <main id="content" tabindex="-1">
      <slot />
    </main>
    <footer class="dv-footer">
      <div class="dv-container">
        <a :href="service()" aria-label="LIFTAG Dev"><DevWordmark /></a>
        <a :href="api">{{ text('api') }}</a>
        <a :href="href('/')">{{ text('product') }}</a>
        <a :href="href('/for-gyms')">{{ text('owners') }}</a>
        <a :href="guide">{{ text('guide') }}</a>
        <a :href="href('/privacy-policy')">{{ text('privacy') }}</a>
        <a href="#top" class="dv-up" :aria-label="text('back')"><DevArrow /></a>
      </div>
    </footer>
  </div>
</template>

<style src="~/assets/css/dev.css"></style>
