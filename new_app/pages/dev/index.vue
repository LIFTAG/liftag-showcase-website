<script setup lang="ts">
import { devService } from '~/content/dev/service'
import type { DevProject } from '~/utils/devBrief'

// Preserve in-progress input across language switches without storing it.
definePageMeta({ layout: 'dev', key: 'liftag-dev' })

const { locale } = useSiteLocale()
const copy = computed(() => devService[locale.value])
const project = shallowRef<DevProject>('other')
const section = shallowRef(0)
const club = useDevClub()
useLiftagDevSeo(() => copy.value)
useHead({ link: [{ rel: 'preload', as: 'image', href: '/images/dev/river-club.webp', fetchpriority: 'high' }] })
</script>

<template>
  <div>
    <DevHero :intro="copy.intro" :club="club" @tour="section = $event" />
    <DevServices v-model:active="section" :items="copy.services" :club="club" @choose="project = $event" />
    <DevWork :items="copy.proof" />
    <DevProcess :steps="copy.steps" />
    <DevFaq :items="copy.faq" />
    <DevBrief v-model="project" :options="copy.services" />
  </div>
</template>
