<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { siteLocalePath } from '~/utils/siteLocale'
const props = defineProps<{
  locale: DiscoveryLocale
  /** Leave room for what is pinned over the bottom of a phone screen. `--gw-docked` sets how much. */
  docked?: boolean
}>()
const t = useGymWorkoutsCopy(() => props.locale)
</script>
<template>
  <footer class="gw-foot gw-wrap" :class="{ 'gw-foot--docked': docked }">
    <NuxtLink :to="siteLocalePath('/', locale)" class="gw-foot__brand" :aria-label="t('home')">
      <img src="/assets/logo.svg" width="20" height="20" alt="" />
    </NuxtLink>
    <p>{{ t('footer') }}</p>
    <nav>
      <NuxtLink :to="siteLocalePath('/privacy-policy', locale)">{{ t('privacy') }}</NuxtLink>
      <NuxtLink :to="siteLocalePath('/terms-and-conditions', locale)">{{ t('terms') }}</NuxtLink>
    </nav>
  </footer>
</template>
<style scoped>
.gw-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 10px;
  padding-top: 28px;
  padding-bottom: calc(28px + var(--liftag-safe-bottom));
  color: var(--gw-dim);
  font-size: 0.78125rem;
}
.gw-foot--docked {
  padding-bottom: calc(var(--gw-docked, 96px) + var(--liftag-safe-bottom));
}
.gw-foot__brand {
  flex: none;
}
.gw-foot p {
  flex: 1 1 200px;
}
.gw-foot nav {
  display: flex;
  gap: 16px;
}
.gw-foot nav a {
  padding: 6px 0;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.25);
  text-underline-offset: 3px;
}
@media (hover: hover) {
  .gw-foot nav a:hover {
    color: #fff;
  }
}
@media (min-width: 1024px) {
  .gw-foot,
  .gw-foot--docked {
    margin-top: 40px;
    padding-top: 28px;
    padding-bottom: 36px;
    border-top: 1px solid var(--gw-line);
  }
}
</style>
