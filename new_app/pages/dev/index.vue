<script setup lang="ts">
import { devService } from '~/content/dev/service'
import type { DevProject } from '~/utils/devBrief'

// Preserve in-progress input across language switches without storing it.
definePageMeta({ layout: 'dev', key: 'liftag-dev' })

const { locale } = useSiteLocale()
const copy = computed(() => devService[locale.value])
const project = shallowRef<DevProject>('other')
useLiftagDevSeo(() => copy.value)
useHead({ link: [{ rel: 'preload', as: 'image', href: '/images/dev/gym-floor.webp', fetchpriority: 'high' }] })
</script>

<template>
  <div>
    <DevHero :intro="copy.intro" />
    <DevServices :items="copy.services" @choose="project = $event" />
    <DevWork :items="copy.proof" />
    <DevProcess :steps="copy.steps" />
    <DevFaq :items="copy.faq" />
    <DevBrief v-model="project" :options="copy.services" />
  </div>
</template>
