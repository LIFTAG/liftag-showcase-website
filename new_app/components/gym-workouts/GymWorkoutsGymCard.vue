<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { WorkoutsGym } from '~/types/gymWorkouts'
import { discoveryCopy } from '~/utils/discoveryCopy'
import { gymHoursToday } from '~/utils/gymHours'
/** The way from the workouts back to the gym itself: where it is and when it is open today. */
const props = defineProps<{ gym: WorkoutsGym; to: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
// The server's clock travels with the page, so hydration reads the same "today" it rendered.
const now = useState('gym-workouts-now', () => Date.now())
function updateClock() {
  now.value = Date.now()
}
let timer: number
onMounted(() => {
  updateClock()
  timer = window.setInterval(updateClock, 60_000)
  document.addEventListener('visibilitychange', updateClock)
})
onUnmounted(() => {
  window.clearInterval(timer)
  document.removeEventListener('visibilitychange', updateClock)
})

const today = computed(() => {
  if (props.gym.temporarilyClosed) return { open: false, text: discoveryCopy(props.locale).closedTemporarily }
  const hours = gymHoursToday(props.gym, new Date(now.value))
  if (!hours) return null
  return hours === 'closed'
    ? { open: false, text: t('closedToday') }
    : { open: true, text: t('openToday', { open: hours.open, close: hours.close }) }
})
</script>
<template>
  <NuxtLink :to="to" class="gw-gymcard" :aria-label="`${t('gymProfile')}: ${gym.name}`">
    <GymWorkoutsLogo :gym="gym" :size="52" />
    <div class="gw-gymcard__text">
      <span class="gw-gymcard__kicker">{{ t('gymProfile') }}</span>
      <b>{{ gym.name }}</b>
      <!-- Addresses arrive as raw map data. Today's hours say more in one line; the profile has the rest. -->
      <span v-if="today" :class="{ 'is-open': today.open }">{{ today.text }}</span>
      <span v-else-if="gym.address" class="gw-gymcard__address">{{ gym.address }}</span>
    </div>
    <GymWorkoutsIcon name="chevron" class="gw-gymcard__go" />
  </NuxtLink>
</template>
<style scoped>
.gw-gymcard {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr) 18px;
  align-items: center;
  gap: 14px;
  padding: 16px;
  border: 1px solid var(--gw-line);
  border-radius: 22px;
  background: var(--gw-s1);
  transition: border-color 0.2s;
}
.gw-gymcard__text > * {
  display: block;
}
.gw-gymcard__kicker {
  margin-bottom: 4px;
  color: var(--gw-dim);
  font: 600 0.625rem/1.2 var(--gw-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.gw-gymcard b {
  font: 600 1.03125rem/1.25 var(--gw-head);
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}
.gw-gymcard__text > span:not(.gw-gymcard__kicker) {
  margin-top: 3px;
  color: var(--gw-muted);
  font-size: 0.8125rem;
  line-height: 1.35;
}
.gw-gymcard__text > .gw-gymcard__address {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}
.gw-gymcard__text > span.is-open {
  color: var(--gw-open);
}
.gw-gymcard__go {
  opacity: 0.35;
}
@media (hover: hover) {
  .gw-gymcard:hover {
    border-color: rgba(255, 255, 255, 0.22);
  }
}
</style>
