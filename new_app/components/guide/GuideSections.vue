<script setup lang="ts">
import { localizeContentLinks } from '~/utils/localizeContentLinks'

/** Trusted, route-owned HTML sections below a tool. */
defineProps<{ sections: { heading: string, html: string }[] }>()
const { href } = useSiteLocale()
</script>

<template>
  <section v-for="section in sections" :key="section.heading" class="guide-section guide-extra">
    <h2>{{ section.heading }}</h2>
    <div class="guide-copy" v-html="localizeContentLinks(section.html, href)" />
  </section>
</template>
