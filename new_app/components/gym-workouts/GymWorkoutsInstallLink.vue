<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { appTargetHref, type AppTarget } from '~/utils/gymWorkouts'
import { withSiteLocaleQuery } from '~/utils/siteLocale'
/**
 * A way into the app that is on the page from its first paint. It is a link, so
 * a tap that lands before the page's script has loaded still leads somewhere:
 * the site's handoff page for the workout, or its install page. Once the script
 * runs, the same tap opens the install sheet in place instead.
 */
const props = defineProps<{
  locale: DiscoveryLocale
  /** The workout or plan to carry into the app, if the control belongs to one. */
  target?: Pick<AppTarget, 'kind' | 'id'> | null
}>()
defineEmits<{ install: [] }>()
const href = computed(() =>
  props.target ? appTargetHref(props.target, props.locale) : withSiteLocaleQuery('/get', props.locale),
)
</script>
<template>
  <!-- `exact` leaves a modified click alone, so the link can still be opened in a new tab. -->
  <a :href="href" aria-haspopup="dialog" @click.exact.prevent="$emit('install')"><slot /></a>
</template>
