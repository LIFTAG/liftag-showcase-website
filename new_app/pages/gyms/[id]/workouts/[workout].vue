<script setup lang="ts">
import GymWorkoutsWorkoutView from '~/components/gym-workouts/GymWorkoutsWorkoutView.vue'
import { DISCOVERY_UUID } from '~/utils/discovery'

definePageMeta({
  layout: 'gym-workouts',
  key: (route) => route.path,
  // A new page starts at its top. The first navigation is the page load itself: a visitor
  // who began reading before the script arrived keeps their place instead of being sent back up.
  scrollToTop: (_to, from) => from.matched.length > 0,
})
// Workouts are addressed by ID: their names belong to members and change freely.
const workout = String(useRoute().params.workout).toLowerCase()
if (!DISCOVERY_UUID.test(workout)) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const { gym } = await useGymPageAddress('workouts', workout)
</script>

<template><GymWorkoutsWorkoutView :gym-id="gym.id" :slug="gym.slug" :workout-id="workout" /></template>
