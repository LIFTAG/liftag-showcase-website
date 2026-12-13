<script setup lang="ts">
import GymWorkoutsView from '~/components/gym-workouts/GymWorkoutsView.vue'

definePageMeta({ layout: 'gym-workouts', key: route => route.path })
const { gym, indexable } = await useGymPageAddress('workouts')
</script>

<template><GymWorkoutsView :id="gym.id" :slug="gym.slug" :indexable="indexable" /></template>
