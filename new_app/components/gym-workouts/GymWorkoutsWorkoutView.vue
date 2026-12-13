<script setup lang="ts">
import type { GymWorkoutDetail } from '~/types/gymWorkouts'
import { DISCOVERY_UUID } from '~/utils/discovery'
import { publicGymHref } from '~/utils/gymAddresses'
import { appTargetPath } from '~/utils/gymWorkouts'
import { absoluteUrl } from '~/utils/seoSchema'
import { APP_STORE_APP_ID } from '~/utils/userAgent'
/** One of a gym's workouts or plans: `/gyms/{gym}/workouts/{workout}`. */
const props = defineProps<{ gymId: string; slug: string; workoutId: string }>()
const { preference } = useSiteLocale()
const route = useRoute()
const detailPath = computed(() => {
  const path = `/api/explore/gyms/${props.gymId}/workouts/${props.workoutId}`
  const plan = route.query.plan
  return typeof plan === 'string' && DISCOVERY_UUID.test(plan) ? `${path}?plan=${plan}` : path
})
const { data, status, error, refresh } = await useDiscoveryResource<GymWorkoutDetail>(detailPath, preference)
const { locale, copy } = useDiscoveryLocale(() => data.value?.gym.timezone)
const t = useGymWorkoutsCopy(locale)
const item = computed(() =>
  !data.value ? null : data.value.kind === 'plan' ? data.value.plan : data.value.routine,
)
const list = computed(() => publicGymHref(props.slug, locale.value, 'workouts'))
useDiscoverySeo({
  name: () =>
    item.value && data.value ? `${item.value.name} · ${data.value.gym.shortName}` : copy.value.publicWorkout,
  description: () =>
    item.value && data.value
      ? t(data.value.kind === 'plan' ? 'seoPlanDescription' : 'seoWorkoutDescription', {
          name: item.value.name,
          gym: data.value.gym.name,
        })
      : copy.value.routines,
  locale,
  photo: () =>
    !data.value ? null : data.value.kind === 'plan' ? data.value.plan.images[0] : data.value.summary.images[0],
  canonicalPath: () => publicGymHref(props.slug, locale.value, 'workouts', props.workoutId),
  // Several gyms can recommend the same workout. Each gym's list is the page to find; this one is for its visitors.
  noindex: true,
  parents: () =>
    data.value
      ? [
          { name: data.value.gym.name, path: publicGymHref(props.slug, locale.value) },
          { name: t('seoTitle', { gym: data.value.gym.name }), path: list.value },
        ]
      : [],
})
// Safari's own banner then opens this workout in the app for a visitor who already has it.
useHead(() => ({
  meta: data.value
    ? [
        {
          name: 'apple-itunes-app',
          content: `app-id=${APP_STORE_APP_ID}, app-argument=${absoluteUrl(appTargetPath({ kind: data.value.kind, id: props.workoutId }))}`,
        },
      ]
    : [],
}))
</script>
<template>
  <GymWorkoutsWorkout v-if="data && !error" :detail="data" :slug="slug" :locale="locale" />
  <GymWorkoutsUnavailable
    v-else
    :locale="locale"
    :loading="status === 'pending'"
    :missing="error?.statusCode === 404"
    :back="{ to: list, label: t('backToWorkouts') }"
    @retry="refresh()"
  />
</template>
