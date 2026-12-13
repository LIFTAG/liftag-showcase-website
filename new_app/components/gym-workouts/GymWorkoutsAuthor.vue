<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { WorkoutAuthor } from '~/types/gymWorkouts'
import { nameInitials } from '~/utils/gymWorkouts'
const props = defineProps<{ author: WorkoutAuthor; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const failed = shallowRef(false)
</script>
<template>
  <div v-if="author.name" class="gw-author">
    <img
      v-if="author.avatar && !failed"
      :src="author.avatar"
      width="28"
      height="28"
      alt=""
      loading="lazy"
      @error="failed = true"
    />
    <span v-else class="gw-author__initials" aria-hidden="true">{{ nameInitials(author.name) }}</span>
    <span class="gw-author__name">{{ author.name }}</span>
    <span v-if="author.trainer" class="gw-badge">{{ t('trainer') }}</span>
  </div>
</template>
<style scoped>
.gw-author {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.84375rem;
}
.gw-author img,
.gw-author__initials {
  flex: none;
  width: 28px;
  height: 28px;
  border: 1px solid var(--gw-line-2);
  border-radius: 50%;
  object-fit: cover;
}
.gw-author__initials {
  display: grid;
  place-items: center;
  background: var(--gw-s4);
  color: #ddd;
  font: 600 0.6875rem/1 var(--gw-head);
}
.gw-author__name {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}
</style>
