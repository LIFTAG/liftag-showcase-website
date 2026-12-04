<script setup lang="ts">
import GymDetailView from '~/components/discovery/GymDetailView.vue'

definePageMeta({ layout: 'discovery', key: route => route.path })
const { gym, indexable } = await useGymPageAddress()
</script>

<template><GymDetailView :id="gym.id" :slug="gym.slug" :indexable="indexable" /></template>
