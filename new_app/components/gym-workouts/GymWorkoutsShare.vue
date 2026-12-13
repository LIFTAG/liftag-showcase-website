<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
/** Share the page with the phone's own share sheet, or copy its link where there is none. */
const props = defineProps<{ title: string; url: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const copied = shallowRef(false)
let timer: ReturnType<typeof setTimeout> | undefined
async function share() {
  try {
    if (navigator.share) {
      await navigator.share({ title: props.title, url: props.url })
      return
    }
    await navigator.clipboard.writeText(props.url)
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => { copied.value = false }, 2200)
  } catch {
    // The visitor closed the share sheet, or the browser refused the clipboard. Nothing to report.
  }
}
onBeforeUnmount(() => clearTimeout(timer))
</script>
<template>
  <div class="gw-share">
    <button type="button" class="gw-icon-btn" :aria-label="t('share')" @click="share">
      <GymWorkoutsIcon name="share" :stroke="2.1" />
    </button>
    <p class="gw-share__done" :class="{ 'is-on': copied }" role="status">{{ copied ? t('shared') : '' }}</p>
  </div>
</template>
<style scoped>
.gw-share {
  position: relative;
}
.gw-share__done {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  padding: 8px 12px;
  border: 1px solid var(--gw-line-2);
  border-radius: 10px;
  background: var(--gw-s3);
  font-size: 0.8125rem;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(-4px);
  pointer-events: none;
  transition:
    opacity 0.2s,
    transform 0.2s var(--gw-ease);
}
.gw-share__done.is-on {
  opacity: 1;
  transform: none;
}
</style>
