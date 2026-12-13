<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { GymWorkoutDetail } from '~/types/gymWorkouts'
import { publicGymHref } from '~/utils/gymAddresses'
import type { AppTarget } from '~/utils/gymWorkouts'
import { absoluteUrl } from '~/utils/seoSchema'
/** One workout or plan of a gym, with the bar that leads back to the gym's list. */
const props = defineProps<{ detail: GymWorkoutDetail; slug: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const track = useGymWorkoutsTracking(() => props.detail.gym.id)
const router = useRouter()
const item = computed(() => (props.detail.kind === 'plan' ? props.detail.plan : props.detail.routine))
const target = computed<AppTarget>(() => ({
  kind: props.detail.kind,
  id: item.value.id,
  name: item.value.name,
}))
const list = computed(() => publicGymHref(props.slug, props.locale, 'workouts'))
/** A workout opened from a plan goes back to the plan; everything else to the gym's list. */
const back = computed(() =>
  props.detail.kind === 'routine' && props.detail.plan
    ? {
        to: publicGymHref(props.slug, props.locale, 'workouts', props.detail.plan.id),
        label: t('backToPlan'),
      }
    : { to: list.value, label: t('backToWorkouts') },
)
/**
 * A visitor who came from the gym's list or from a plan steps back in history,
 * so that page is where they left it, scroll position included. Anyone who
 * landed here directly follows the link.
 */
function toStore() {
  // Whoever leaves for the store with this workout finds it waiting when they scan the code again.
  remember(target.value)
  track('gym_workouts_store_click', { workout_id: item.value.id, workout_kind: props.detail.kind })
}
function toApp() {
  track('gym_workouts_app_open', { source: 'sheet', workout_id: item.value.id, workout_kind: props.detail.kind })
  forget()
}
function goBack(event: MouseEvent) {
  const previous = window.history.state?.back
  if (typeof previous !== 'string' || event.metaKey || event.ctrlKey || event.shiftKey) return
  const from = new URL(previous, window.location.origin).pathname
  const section = router.resolve(list.value).path
  if (from !== section && !from.startsWith(`${section}/`)) return
  event.preventDefault()
  router.back()
}

// Over the cover the bar is clear. It turns solid once the page has moved under it.
const mark = useTemplateRef<HTMLElement>('mark')
const atTop = useNearViewport(mark, '0px', true)
const installing = shallowRef(false)
const { remember, forget } = useGymWorkoutsResume(() => props.detail.gym.id)
function install(source: string) {
  installing.value = true
  track('gym_workouts_install_open', { source, workout_id: item.value.id, workout_kind: props.detail.kind })
}
</script>
<template>
  <div class="gw-workout">
    <span ref="mark" class="gw-workout__mark" aria-hidden="true" />
    <GymWorkoutsBar :solid="!atTop">
      <!-- Capture: the link's own handler must see the click as already handled. -->
      <NuxtLink :to="back.to" class="gw-icon-btn" :aria-label="back.label" @click.capture="goBack">
        <GymWorkoutsIcon name="back" :size="20" :stroke="2.3" />
      </NuxtLink>
      <NuxtLink :to="list" class="gw-workout__gym" :class="{ 'is-on': !atTop }">
        <GymWorkoutsLogo :gym="detail.gym" :size="24" />
        <span>{{ detail.gym.shortName }}</span>
      </NuxtLink>
      <GymWorkoutsShare
        :title="`${item.name} · ${detail.gym.name}`"
        :url="absoluteUrl(publicGymHref(slug, locale, 'workouts', item.id))"
        :locale="locale"
      />
    </GymWorkoutsBar>
    <main id="discovery-content">
      <GymWorkoutsRoutine
        v-if="detail.kind === 'routine'"
        :detail="detail"
        :slug="slug"
        :locale="locale"
        :target="target"
        @install="install('workout')"
      />
      <GymWorkoutsPlan v-else :detail="detail" :slug="slug" :locale="locale" :target="target" @install="install('plan')" />
    </main>
    <GymWorkoutsFooter :locale="locale" docked />
    <GymWorkoutsInstall
      v-model:open="installing"
      :locale="locale"
      :target="target"
      @store="toStore"
      @app="toApp"
    />
  </div>
</template>
<style scoped>
.gw-workout {
  position: relative;
  /* The pinned button and its caption are taller than the list page's install bar. */
  --gw-docked: 140px;
}
/* While any of this strip is on screen, the page is still at its top. */
.gw-workout__mark {
  position: absolute;
  top: 0;
  left: 0;
  width: 1px;
  height: 190px;
  pointer-events: none;
}
.gw-workout__gym {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  min-height: 44px;
  opacity: 0;
  transition: opacity 0.2s;
}
.gw-workout__gym.is-on,
.gw-workout__gym:focus-visible {
  opacity: 1;
}
.gw-workout__gym span {
  overflow: hidden;
  font: 600 0.90625rem/1.2 var(--gw-head);
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-overflow: ellipsis;
}
/* From a tablet up nothing sits under the bar, so it always says whose page this is. */
@media (min-width: 720px) {
  .gw-workout__mark {
    height: 12px;
  }
  .gw-workout__gym {
    opacity: 1;
  }
}
</style>
