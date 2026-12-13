<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { discoveryLabel } from '~/utils/discoveryCopy'
import { workoutLevel } from '~/utils/gymWorkouts'
/**
 * Three bars for beginner to advanced. `labelled` spells the level out next to
 * them; without it the name is still announced to screen readers.
 */
const props = defineProps<{ difficulty: string; locale: DiscoveryLocale; labelled?: boolean }>()
const t = useGymWorkoutsCopy(() => props.locale)
const level = computed(() => workoutLevel(props.difficulty))
const name = computed(() => discoveryLabel(props.difficulty, props.locale))
</script>
<template>
  <span v-if="labelled" class="gw-level-label">
    <span v-if="level" class="gw-level" :data-level="level" aria-hidden="true"><i /><i /><i /></span>
    {{ name }}
  </span>
  <span
    v-else-if="level"
    class="gw-level"
    :data-level="level"
    role="img"
    :aria-label="t('level', { level: name })"
  >
    <i /><i /><i />
  </span>
</template>
<style scoped>
.gw-level-label {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  white-space: nowrap;
}
.gw-level {
  display: inline-flex;
  align-items: flex-end;
  gap: 2.5px;
  height: 12px;
}
.gw-level i {
  width: 3.5px;
  border-radius: 1.5px;
  background: rgba(255, 255, 255, 0.2);
}
.gw-level i:nth-child(1) {
  height: 5px;
}
.gw-level i:nth-child(2) {
  height: 8.5px;
}
.gw-level i:nth-child(3) {
  height: 12px;
}
.gw-level[data-level='1'] i:nth-child(-n + 1),
.gw-level[data-level='2'] i:nth-child(-n + 2),
.gw-level[data-level='3'] i {
  background: var(--gw-lime);
}
</style>
