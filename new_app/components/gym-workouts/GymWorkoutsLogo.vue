<script setup lang="ts">
import type { WorkoutsGym } from '~/types/gymWorkouts'
import { nameInitials } from '~/utils/gymWorkouts'
/** The gym's logo, or its initials on a tile when it has none or the file fails to load. */
const props = defineProps<{ gym: Pick<WorkoutsGym, 'shortName' | 'logo'>; size: number }>()
const failed = shallowRef(false)
watch(() => props.gym.logo, () => { failed.value = false })
</script>
<template>
  <span class="gw-logo" :style="{ '--gw-logo': `${size}px` }">
    <img
      v-if="gym.logo && !failed"
      :src="gym.logo"
      :width="size"
      :height="size"
      alt=""
      @error="failed = true"
    />
    <span v-else aria-hidden="true">{{ nameInitials(gym.shortName) }}</span>
  </span>
</template>
<style scoped>
.gw-logo {
  display: grid;
  place-items: center;
  flex: none;
  overflow: hidden;
  width: var(--gw-logo);
  height: var(--gw-logo);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: calc(var(--gw-logo) * 0.28);
  background: linear-gradient(145deg, #1c1c1c, #0c0c0c);
  color: #fff;
  font: 700 calc(var(--gw-logo) * 0.36) / 1 var(--gw-head);
  letter-spacing: -0.02em;
}
/* Contained, not cropped: a gym's logo is as often a wide wordmark as a square mark. */
.gw-logo img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
