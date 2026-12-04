<script setup lang="ts">
const route = useRoute()
const { locale } = useSiteLocale()
</script>

<template>
  <CatalogMachineDetail :key="`${locale}:${route.params.slug}`" :param="String(route.params.slug)" />
</template>
