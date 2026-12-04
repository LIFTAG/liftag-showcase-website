<script setup lang="ts">
import GymEquipmentView from '~/components/discovery/GymEquipmentView.vue'

definePageMeta({ layout: 'discovery', key: route => route.path })
const { gym, indexable } = await useGymPageAddress('equipment')
</script>

<template><GymEquipmentView :id="gym.id" :slug="gym.slug" :indexable="indexable" /></template>
