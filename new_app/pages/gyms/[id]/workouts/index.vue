<script setup lang="ts">
import GymWorkoutsView from '~/components/gym-workouts/GymWorkoutsView.vue'

definePageMeta({
  layout: 'gym-workouts',
  key: (route) => route.path,
  // A new page starts at its top. The first navigation is the page load itself: a visitor
  // who began reading before the script arrived keeps their place instead of being sent back up.
  scrollToTop: (_to, from) => from.matched.length > 0,
})
const { gym, indexable } = await useGymPageAddress('workouts')
</script>

<template><GymWorkoutsView :id="gym.id" :slug="gym.slug" :indexable="indexable" /></template>
