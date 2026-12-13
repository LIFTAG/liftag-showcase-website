<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { siteLocalePath } from '~/utils/siteLocale'
/** The LIFTAG mark: small on purpose, because on this page the gym is the host. */
const props = defineProps<{ locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
</script>
<template>
  <NuxtLink :to="siteLocalePath('/', locale)" class="gw-brand" :aria-label="t('home')">
    <img src="/assets/logo.svg" width="22" height="22" alt="" />
    <span>LIFTAG</span>
  </NuxtLink>
</template>
<style scoped>
.gw-brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  min-height: 44px;
}
.gw-brand span {
  font: italic 700 0.9375rem/1 var(--gw-head);
  letter-spacing: 0.01em;
}
</style>
