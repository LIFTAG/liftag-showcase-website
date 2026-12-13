<script setup lang="ts">
import GymWorkoutsWorkoutView from '~/components/gym-workouts/GymWorkoutsWorkoutView.vue'
import { DISCOVERY_UUID } from '~/utils/discovery'

definePageMeta({ layout: 'gym-workouts', key: route => route.path })
// Workouts are addressed by ID: their names belong to members and change freely.
const workout = String(useRoute().params.workout).toLowerCase()
if (!DISCOVERY_UUID.test(workout)) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })
const { gym } = await useGymPageAddress('workouts', workout)
</script>

<template><GymWorkoutsWorkoutView :gym-id="gym.id" :slug="gym.slug" :workout-id="workout" /></template>
