<script setup lang="ts">
import type { GymWorkoutsIconName } from './GymWorkoutsIcon.vue'
/**
 * Up to three exercise photos: one large, two stacked beside it. Exercise
 * photos are framed tight on the movement, so several small crops read better
 * than one photo stretched across a card. `numbered` marks their order, and
 * `icon` stands in when there is no photo at all.
 */
const props = withDefaults(
  defineProps<{ images: string[]; numbered?: boolean; eager?: boolean; icon?: GymWorkoutsIconName }>(),
  { icon: 'dumbbell' },
)
const shown = computed(() => props.images.slice(0, 3))
</script>
<template>
  <div class="gw-mosaic" :data-count="shown.length">
    <div v-for="(image, index) in shown" :key="image" class="gw-mosaic__cell">
      <img
        :src="image"
        alt=""
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager && index === 0 ? 'high' : undefined"
        decoding="async"
      />
      <span v-if="numbered" class="gw-mosaic__n" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
    </div>
    <GymWorkoutsIcon v-if="!shown.length" :name="icon" :size="40" :stroke="1.6" class="gw-mosaic__empty" />
  </div>
</template>
<style scoped>
.gw-mosaic {
  position: relative;
  display: grid;
  grid-template-columns: 2fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 2px;
  overflow: hidden;
  background: #000;
}
.gw-mosaic[data-count='0'] {
  place-items: center;
  grid-template: 1fr / 1fr;
  background:
    radial-gradient(80% 90% at 50% 0%, rgba(204, 255, 0, 0.09), transparent 70%),
    #070707;
}
.gw-mosaic[data-count='1'] {
  grid-template: 1fr / 1fr;
}
.gw-mosaic[data-count='2'] {
  grid-template: 1fr / 1fr 1fr;
}
.gw-mosaic__cell {
  position: relative;
  overflow: hidden;
  background: #050505;
}
.gw-mosaic[data-count='3'] .gw-mosaic__cell:first-child {
  grid-row: 1 / 3;
}
.gw-mosaic img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.gw-mosaic__n {
  position: absolute;
  left: 10px;
  bottom: 9px;
  color: rgba(255, 255, 255, 0.6);
  font: 600 0.625rem/1 var(--gw-mono);
  letter-spacing: 0.08em;
  text-shadow: 0 1px 6px rgba(0, 0, 0, 0.8);
}
.gw-mosaic__empty {
  color: rgba(255, 255, 255, 0.2);
}
</style>
