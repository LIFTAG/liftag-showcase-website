<script setup lang="ts">
import { devGuide } from '~/content/dev/guide'

definePageMeta({ layout: 'dev', key: 'liftag-dev-guide' })

const { locale } = useSiteLocale()
const copy = computed(() => devGuide[locale.value])
useLiftagDevSeo(() => ({ ...copy.value, guide: true }))
</script>

<template>
  <DevGuideArticle :copy="copy" />
</template>
