<script setup lang="ts">
// A mechanical illustration only. The arms follow the current sample's
// verified response. No device interface, timer or random state determines access.
const props = defineProps<{ eligible: boolean | undefined }>()
const id = useId()
const angle = shallowRef(0)
let frame = 0

// Project a pane around its vertical hinge. Both leaves share this projection
// and are mirrored about the centre of the passage in the SVG.
const pane = computed(() => {
  const sin = Math.sin(angle.value)
  const cos = Math.cos(angle.value)
  const point = (r: number, height: number) => {
    const z = -sin * r
    const scale = 625 / (690 - .915 * z - .402 * height)
    return [(220 + (-97 + cos * r) * scale).toFixed(2), (105 - (.915 * height - .402 * z) * scale).toFixed(2)].join(',')
  }
  return {
    edge: [point(0, 40), point(93, 40), point(93, -41), point(0, -41)].join(' '),
    stripe: [point(0, 10), point(93, 10)].join(' '),
  }
})

onMounted(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  watch(() => props.eligible, (eligible) => {
    cancelAnimationFrame(frame)
    const start = angle.value
    const end = eligible ? 1.38 : 0
    if (reduced.matches || document.hidden || !eligible || start === end) {
      angle.value = end
      return
    }
    const now = performance.now()
    const draw = (time: number) => {
      const t = Math.min(1, Math.max(0, (time - now) / 280))
      angle.value = end + (start - end) * (1 - t) ** 3
      if (t < 1) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)
  }, { immediate: true })
})
onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <svg class="api-lane" viewBox="0 0 440 224" fill="none" aria-hidden="true">
    <defs>
      <linearGradient :id="id + '-side'" x2=".95" y2=".45">
        <stop stop-color="#64706e" />
        <stop offset=".52" stop-color="#252c2c" />
        <stop offset="1" stop-color="#444e4b" />
      </linearGradient>
      <linearGradient :id="id + '-face'" x2=".86" y2=".23">
        <stop stop-color="#535f5b" />
        <stop offset=".17" stop-color="#303835" />
        <stop offset="1" stop-color="#191f1f" />
      </linearGradient>
      <linearGradient :id="id + '-glass'" x2="1" y2=".67">
        <stop stop-color="#779797" stop-opacity=".2" />
        <stop offset=".6" stop-color="#c5e1dc" stop-opacity=".36" />
        <stop offset="1" stop-color="#859e9d" stop-opacity=".08" />
      </linearGradient>
    </defs>

    <g stroke="currentColor" opacity=".18" stroke-width=".8">
      <path d="M22 106h396M10 196h420M33 140h374M155 74l-39 141M285 74l39 141" />
      <path d="M220 25v171" stroke-dasharray="4 6" />
    </g>
    <g v-for="side in ['left', 'right']" :key="side" :transform="side === 'right' ? 'translate(440 0) scale(-1 1)' : undefined"
      stroke-linejoin="round">
      <path d="M34 208h79l53-107H94z" fill="#06090a" opacity=".54" />
      <path d="M130 21 135 106 108 197 98 88Z" :fill="'url(#' + id + '-side)'" stroke="#6b7474" />
      <path d="M48 87h51l9 110H60Z" :fill="'url(#' + id + '-face)'" stroke="#67716d" />
      <path d="m51 88 38-68h42L98 88Z" fill="#171c1b" stroke="#aab4ae" stroke-width="1.15" />
      <path d="m66 69 22-41h31L99 69Z" fill="#272f2e" />
      <path d="m70 66 8-14h20l-7 14Z" fill="#080d0c" stroke="#84968e" />
      <path d="m72 70 15 0" stroke="currentColor" stroke-width="1.5" />
      <path d="M59 81h34M74 97l8 84" stroke="currentColor" opacity=".18" stroke-width="8" />
      <path d="M59 81h34M74 97l8 84" stroke="currentColor" stroke-width="2.5" />
      <path d="m130 68 4 77" stroke="#171c1b" stroke-width="8" />
      <path d="m131 68 4 77" stroke="#7b8480" stroke-width="1.2" />
      <polygon :points="pane.edge" :fill="'url(#' + id + '-glass)'" stroke="#bed4d3" stroke-width="1.2" />
      <polyline :points="pane.stripe" stroke="currentColor" stroke-width="2" />
    </g>
    <g v-if="eligible" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="m203 156 17-11 17 11m-34 16 17-11 17 11" />
    </g>
    <g v-else-if="eligible === false" stroke="currentColor" stroke-width="3" stroke-linecap="round">
      <path d="m209 148 22 17m0-17-22 17" />
    </g>
  </svg>
</template>

<style scoped>
.api-lane { display: block; width: min(100%, 340px); margin-inline: auto; }
@media (max-width: 760px) {
  .api-lane { width: min(80%, 248px); }
}
</style>
