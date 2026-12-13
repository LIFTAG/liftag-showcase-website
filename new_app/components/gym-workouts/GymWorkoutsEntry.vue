<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { GymWorkoutsPage } from '~/types/gymWorkouts'
import { publicGymHref } from '~/utils/gymAddresses'
/**
 * The gym profile's way to the gym's workouts page, shown only when the gym
 * has picked some. It asks from the browser, after the profile has rendered:
 * the profile must not wait on, or fail with, a second upstream read.
 */
const props = defineProps<{ gymId: string; slug: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const { data } = useLazyAsyncData(
  () => `gym-workouts-entry:${props.gymId}:${props.locale}`,
  () =>
    $fetch<GymWorkoutsPage>(`/api/explore/gyms/${props.gymId}/workouts`, {
      query: { lang: props.locale },
      retry: 0,
    }),
  { server: false },
)
const workouts = computed(() => data.value?.workouts ?? [])
const pictures = computed(() => workouts.value.flatMap((workout) => workout.images[0] ?? []).slice(0, 3))
</script>
<template>
  <NuxtLink v-if="workouts.length" :to="publicGymHref(slug, locale, 'workouts')" class="d-workouts-entry">
    <span v-if="pictures.length" class="d-workouts-entry__pictures" aria-hidden="true">
      <img v-for="picture in pictures" :key="picture" :src="picture" alt="" loading="lazy" decoding="async" />
    </span>
    <span class="d-workouts-entry__text">
      <strong>{{ t('entryTitle') }}</strong>
      <span>{{ t('entryHint', { count: workouts.length }) }}</span>
    </span>
    <span class="d-workouts-entry__cta">
      {{ t('entryCta') }}
      <DiscoveryIcon name="arrow" :size="14" />
    </span>
  </NuxtLink>
</template>
<style scoped>
.d-workouts-entry {
  display: grid;
  gap: 12px;
  padding: 16px 18px;
  border: 1px solid var(--d-border);
  border-radius: 18px;
  background: var(--d-panel);
  transition:
    border-color 200ms,
    transform 200ms;
}
.d-workouts-entry__pictures {
  display: flex;
}
.d-workouts-entry__pictures img {
  width: 52px;
  height: 52px;
  border: 2px solid var(--d-panel);
  border-radius: 14px;
  background: #0a0a0a;
  object-fit: cover;
}
.d-workouts-entry__pictures img + img {
  margin-left: -12px;
}
.d-workouts-entry__text {
  display: grid;
  gap: 4px;
}
.d-workouts-entry__text strong {
  font-size: 1rem;
  line-height: 1.3;
}
.d-workouts-entry__text span {
  color: var(--d-muted);
  font-size: 0.8125rem;
  line-height: 1.4;
}
.d-workouts-entry__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--d-accent);
  font-size: 0.8125rem;
  font-weight: 700;
}
@media (hover: hover) {
  .d-workouts-entry:hover {
    border-color: #666;
    transform: translateY(-2px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .d-workouts-entry {
    transition: none;
  }
  .d-workouts-entry:hover {
    transform: none;
  }
}
</style>
