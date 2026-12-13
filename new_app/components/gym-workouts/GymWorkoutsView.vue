<script setup lang="ts">
import type { GymWorkoutsPage } from '~/types/gymWorkouts'
import { publicGymHref } from '~/utils/gymAddresses'
import { absoluteUrl } from '~/utils/seoSchema'
/** The page a gym's poster opens: `/gyms/{gym}/workouts`. */
const props = defineProps<{ id: string; slug: string; indexable: boolean }>()
/** The gym's timezone only arrives with the response, so the language resolves after it. */
const { preference } = useSiteLocale()
const { data, status, error, refresh } = await useDiscoveryResource<GymWorkoutsPage>(
  () => `/api/explore/gyms/${props.id}/workouts`,
  preference,
)
const { locale, copy } = useDiscoveryLocale(() => data.value?.gym.timezone)
const t = useGymWorkoutsCopy(locale)
const gym = computed(() => data.value?.gym)
const workouts = computed(() => data.value?.workouts ?? [])
useDiscoverySeo({
  name: () => (gym.value ? t('seoTitle', { gym: gym.value.name }) : copy.value.gym),
  description: () => (gym.value ? t('seoDescription', { gym: gym.value.name }) : copy.value.intro),
  locale,
  photo: () => gym.value?.cover,
  canonicalPath: () => publicGymHref(props.slug, locale.value, 'workouts'),
  // A gym that has picked nothing yet has no page worth a search result.
  noindex: () => !props.indexable || Boolean(error.value) || !workouts.value.length,
  parents: () => (gym.value ? [{ name: gym.value.name, path: publicGymHref(props.slug, locale.value) }] : []),
  details: () =>
    workouts.value.length
      ? {
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: workouts.value.length,
            itemListElement: workouts.value.map((workout, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: workout.name,
              url: absoluteUrl(publicGymHref(props.slug, locale.value, 'workouts', workout.id)),
            })),
          },
        }
      : {},
})
</script>
<template>
  <GymWorkoutsHome v-if="data && !error" :page="data" :slug="slug" :locale="locale" />
  <GymWorkoutsUnavailable
    v-else
    :locale="locale"
    :loading="status === 'pending'"
    :missing="error?.statusCode === 404"
    :back="{ to: publicGymHref(slug, locale), label: copy.viewGym }"
    @retry="refresh()"
  />
</template>
