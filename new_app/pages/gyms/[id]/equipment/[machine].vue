<script setup lang="ts">
import GymMachineView from '~/components/discovery/GymMachineView.vue'

definePageMeta({ key: route => route.path })
const { gym, machine, indexable } = await useGymPageAddress('equipment', String(useRoute().params.machine))
</script>

<template>
  <GymMachineView v-if="machine" :gym="gym" :machine="machine" :indexable="indexable" />
</template>
