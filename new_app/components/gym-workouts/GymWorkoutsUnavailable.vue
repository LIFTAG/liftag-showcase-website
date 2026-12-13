<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
/** What a visitor sees when the page has nothing to show: why, and a way onwards. */
defineProps<{
  locale: DiscoveryLocale
  loading: boolean
  /** The gym or workout does not exist, as opposed to failing to load. */
  missing: boolean
  /** Where to send the visitor instead, when there is somewhere better than the site's home. */
  back?: { to: string; label: string }
}>()
defineEmits<{ retry: [] }>()
</script>
<template>
  <div class="gw-fail gw-wrap">
    <GymWorkoutsBrand :locale="locale" />
    <main id="discovery-content">
      <DiscoveryState :locale="locale" :loading="loading" error :unavailable="missing" @retry="$emit('retry')" />
      <NuxtLink v-if="back && !loading" :to="back.to" class="gw-btn gw-btn--white">{{ back.label }}</NuxtLink>
    </main>
  </div>
</template>
<style scoped>
.gw-fail {
  padding-top: calc(var(--liftag-safe-top) + 6px);
  padding-bottom: 64px;
}
.gw-fail main {
  display: grid;
  gap: 8px;
  max-width: 420px;
  margin: 12vh auto 0;
}
</style>
