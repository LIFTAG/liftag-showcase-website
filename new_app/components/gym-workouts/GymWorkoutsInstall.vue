<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import { absoluteUrl } from '~/utils/seoSchema'
import { withSiteLocaleQuery } from '~/utils/siteLocale'
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  detectPlatform,
  needsStoreEscape,
  type Platform,
} from '~/utils/userAgent'
import { appTargetPath, type AppTarget } from '~/utils/gymWorkouts'
/**
 * The step from this page into the app. A phone gets its store and the way
 * back: the app does not open this page's links yet, so a new user returns
 * here and opens the workout from the page. A desktop gets a code to scan.
 */
const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{
  locale: DiscoveryLocale
  /** The workout or plan the visitor was looking at, if any. */
  target: AppTarget | null
}>()
const emit = defineEmits<{
  /** The visitor left for the store. */
  store: []
  /** The visitor, who has the app, opened the workout in it. */
  app: []
}>()
const t = useGymWorkoutsCopy(() => props.locale)
const route = useRoute()

// The sheet only ever opens after hydration, so the browser can be asked directly.
const device = shallowRef<{ platform: Platform; escape: boolean }>({ platform: 'ios', escape: false })
onMounted(() => {
  const agent = navigator.userAgent || ''
  // iPadOS Safari reports a Mac by default; only its touch points give it away.
  const tablet = /Macintosh/.test(agent) && navigator.maxTouchPoints > 1
  device.value = { platform: tablet ? 'ios' : detectPlatform(agent), escape: needsStoreEscape(agent) }
})
const title = computed(() =>
  !props.target
    ? t('sheetTitle')
    : t(props.target.kind === 'plan' ? 'sheetTitlePlan' : 'sheetTitleWorkout', { name: props.target.name }),
)
const handoff = computed(() =>
  props.target ? withSiteLocaleQuery(appTargetPath(props.target), props.locale) : null,
)
const store = computed(() => {
  const apple = device.value.platform !== 'android'
  return {
    apple,
    kicker: t(apple ? 'storeKickerApple' : 'storeKickerGoogle'),
    name: apple ? 'App Store' : 'Google Play',
    // A store link opened straight from the page leaves the page in its tab for the way back.
    // An embedded iOS browser cannot follow one, so it goes through the page that explains the way out.
    href: device.value.escape
      ? withSiteLocaleQuery('/get', props.locale)
      : apple
        ? APP_STORE_URL
        : PLAY_STORE_URL,
  }
})
/** On a desktop the phone takes over: straight into the workout, or onto this page. */
const phoneLink = computed(() => absoluteUrl(handoff.value ?? route.fullPath))
const desktop = computed(() => device.value.platform === 'desktop')
const ticks = ['tickLog', 'tickRest', 'tickWeights'] as const
</script>
<template>
  <GymWorkoutsSheet v-model:open="open" :label="title" :locale="locale">
    <template #top>
      <div class="gw-ins__app">
        <span class="gw-appicon"><img src="/assets/logo.svg" width="34" height="34" alt="" /></span>
        <div>
          <b>LIFTAG</b>
          <span>{{ t('sheetTagline') }}</span>
        </div>
      </div>
    </template>
    <div class="gw-ins">
      <h2>{{ title }}</h2>

      <div v-if="desktop" class="gw-ins__phone">
        <ShareQrCode :value="phoneLink" :label="t('phoneQrLabel')" size="148px" />
        <div>
          <b>{{ t('phoneTitle') }}</b>
          <p>{{ t('phoneHint') }}</p>
        </div>
      </div>
      <ol v-else class="gw-steps gw-ins__steps">
        <li class="gw-step">
          <span class="gw-step__n" aria-hidden="true">1</span>
          <div class="gw-step__text">
            <b>{{ t('stepGet') }}</b>
            <span>{{ t('stepGetHint') }}</span>
          </div>
        </li>
        <li class="gw-step gw-ins__key">
          <span class="gw-step__n" aria-hidden="true"><GymWorkoutsIcon name="qr" :size="16" /></span>
          <div class="gw-step__text">
            <b>{{ t(target ? 'stepReturn' : 'stepScan') }}</b>
            <span>{{ t(target ? 'stepReturnHint' : 'stepScanHint') }}</span>
          </div>
        </li>
      </ol>
      <ul class="gw-ins__ticks">
        <li v-for="tick in ticks" :key="tick">
          <GymWorkoutsIcon name="check" :size="13" :stroke="3" />
          {{ t(tick) }}
        </li>
      </ul>
      <div v-if="desktop" class="gw-ins__badges">
        <AppStoreBtn store="apple" :href="APP_STORE_URL" :locale="locale" />
        <AppStoreBtn store="google" :href="PLAY_STORE_URL" :locale="locale" />
      </div>
      <template v-else>
        <a class="gw-ins__store" :href="store.href" @click="emit('store')">
          <svg v-if="store.apple" width="26" height="31" viewBox="0 0 31.4 37.63" fill="currentColor" aria-hidden="true">
            <path d="M26.226 20.011c-.043-4.754 3.993-7.066 4.177-7.174C28.117 9.587 24.574 9.144 23.329 9.108c-2.975-.305-5.862 1.736-7.378 1.736-1.546 0-3.88-1.706-6.396-1.656-3.237.048-6.266 1.876-7.927 4.714-3.428 5.786-.371 14.29 2.913 18.967C5.684 35.16 7.604 37.717 10.116 37.627c2.459-.099 3.377-1.528 6.344-1.528 2.939 0 3.801 1.528 6.364 1.471 2.638-.042 4.3-2.301 5.885-4.613 1.899-2.625 2.661-5.211 2.691-5.344-.062-.02-5.124-1.904-5.174-7.602Z" />
            <path d="M21.385 6.031C22.708 4.419 23.612 2.226 23.361 0 21.447.083 19.054 1.291 17.676 2.867c-1.219 1.39-2.309 3.667-2.027 5.809 2.149.156 4.357-1.058 5.736-2.645Z" />
          </svg>
          <svg v-else width="26" height="29" viewBox="0 0 36 40" fill="none" aria-hidden="true">
            <path d="M3.5 2.9c-.7.5-1.1 1.4-1.1 2.7v28.8c0 1.2.4 2.1 1.1 2.7L20.1 20 3.5 2.9Z" fill="#00a36f" />
            <path d="m24.5 15.5-4.4 4.5 4.4 4.5 6.2-3.5c1.8-1 1.8-2.9 0-3.9l-6.2-3.6Z" fill="#f5b400" />
            <path d="M3.5 2.9 20.1 20l4.4-4.5L6.6 1.5c-1.2-.9-2.3-.9-3.1 1.4Z" fill="#3b7cff" />
            <path d="M3.5 37.1c.8 2.3 1.9 2.3 3.1 1.4l17.9-14-4.4-4.5L3.5 37.1Z" fill="#ff4d5e" />
          </svg>
          <span>
            <small>{{ store.kicker }}</small>
            <b>{{ store.name }}</b>
          </span>
        </a>
        <!-- A full page load: the handoff route reads the device from the request. -->
        <a v-if="handoff" class="gw-ins__have" :href="handoff" @click="emit('app')">
          <span>{{ t('haveApp') }}</span>
          <b>{{ t('openInApp') }}</b>
          <GymWorkoutsIcon name="external" :size="13" :stroke="2.4" />
        </a>
      </template>
    </div>
  </GymWorkoutsSheet>
</template>
<style scoped>
.gw-ins__app {
  display: flex;
  align-items: center;
  gap: 13px;
}
.gw-ins__app .gw-appicon {
  width: 48px;
  height: 48px;
  border-radius: 14px;
}
.gw-ins__app b {
  display: block;
  font: 600 1.0625rem/1.2 var(--gw-head);
  letter-spacing: -0.01em;
}
.gw-ins__app span:not(.gw-appicon) {
  display: block;
  margin-top: 2px;
  color: var(--gw-muted);
  font-size: 0.8125rem;
}
.gw-ins h2 {
  margin-top: 10px;
  font: 600 1.75rem/1.1 var(--gw-head);
  letter-spacing: -0.03em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.gw-ins__steps {
  margin-top: 18px;
}
.gw-ins__steps .gw-step:first-child {
  border-top: 0;
}
/* The step people miss: after installing, the way in is back through this page. */
.gw-ins__key {
  margin: 2px -12px 0;
  padding: 13px 12px;
  border: 1px solid var(--gw-lime-line);
  border-radius: 16px;
  background: var(--gw-lime-dim);
}
.gw-ins__ticks {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 18px 0 20px;
  padding: 0;
  list-style: none;
}
.gw-ins__ticks li {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 30px;
  padding: 0 11px 0 9px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.06);
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.78125rem;
}
.gw-ins__ticks svg {
  color: var(--gw-lime);
}
.gw-ins__store {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 60px;
  border-radius: 18px;
  background: #fff;
  color: #000 !important;
  transition: transform 0.15s var(--gw-ease);
}
.gw-ins__store:active {
  transform: scale(0.98);
}
.gw-ins__store small {
  display: block;
  font-size: 0.6875rem;
  font-weight: 500;
  line-height: 1;
  opacity: 0.7;
}
.gw-ins__store b {
  display: block;
  font: 600 1.25rem/1.15 var(--gw-head);
  letter-spacing: -0.02em;
}
/* The way in for someone who has the app, a clear second to the store button. */
.gw-ins__have {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 2px 8px;
  min-height: 52px;
  margin-top: 10px;
  padding: 8px 14px;
  border: 1px solid var(--gw-line-2);
  border-radius: 16px;
  font-size: 0.875rem;
  transition: background-color 0.15s;
}
.gw-ins__have span {
  color: var(--gw-muted);
}
.gw-ins__have b {
  font-weight: 600;
}
.gw-ins__have:active {
  background: rgba(255, 255, 255, 0.07);
}
.gw-ins__phone {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  margin-top: 24px;
}
.gw-ins__phone b {
  display: block;
  font: 600 1.125rem/1.25 var(--gw-head);
  letter-spacing: -0.01em;
}
.gw-ins__phone p {
  margin-top: 6px;
  color: var(--gw-muted);
  font-size: 0.875rem;
  line-height: 1.5;
}
.gw-ins__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
</style>
