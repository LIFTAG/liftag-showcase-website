<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { GymWorkoutsPage, PlanCard, RoutineCard, WorkoutFocus } from '~/types/gymWorkouts'
import { publicGymHref } from '~/utils/gymAddresses'
import { workoutFocusFilters } from '~/utils/gymWorkouts'
/**
 * A gym's workouts, in the order someone new needs them: the one to start
 * with, the plans, then everything else, and how to take any of it into the app.
 */
const props = defineProps<{ page: GymWorkoutsPage; slug: string; locale: DiscoveryLocale }>()
const t = useGymWorkoutsCopy(() => props.locale)
const track = useGymWorkoutsTracking(() => props.page.gym.id)
const gym = computed(() => props.page.gym)
const routines = computed(() =>
  props.page.workouts.filter((workout): workout is RoutineCard => workout.kind === 'routine'),
)
const plans = computed(() =>
  props.page.workouts.filter((workout): workout is PlanCard => workout.kind === 'plan'),
)
const href = (workout: string) => publicGymHref(props.slug, props.locale, 'workouts', workout)

const filters = computed(() => workoutFocusFilters(routines.value))
const focus = shallowRef<WorkoutFocus | null>(null)
/** Rows animate in once the visitor filters, never on the first paint. */
const filtered = shallowRef(false)
const listed = computed(() =>
  focus.value ? routines.value.filter((routine) => routine.focus === focus.value) : routines.value,
)
function filter(value: WorkoutFocus | null, event: MouseEvent) {
  focus.value = value
  filtered.value = true
  ;(event.currentTarget as HTMLElement).scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' })
}

// The bar turns solid, and the install bar arrives, as the hero's text reaches the bar: with
// under two fifths of a screen of the hero left, only its text is still on screen.
const top = useTemplateRef<HTMLElement>('top')
const appCard = useTemplateRef<HTMLElement>('appCard')
const atTop = useNearViewport(top, '-39% 0px 0px', true)
const appCardOnScreen = useNearViewport(appCard, '0px')
const installing = shallowRef(false)
const { pending, forget } = useGymWorkoutsResume(() => props.page.gym.id)
function resumeInApp() {
  track('gym_workouts_app_open', { source: 'resume' })
  forget()
}
function install(source: string) {
  installing.value = true
  track('gym_workouts_install_open', { source })
}
function toTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>
<template>
  <div class="gw-home">
    <GymWorkoutsBar :solid="!atTop">
      <div class="gw-home__ident" :class="{ 'is-gym': !atTop }">
        <GymWorkoutsBrand :locale="locale" class="gw-home__liftag" :inert="atTop ? undefined : true" />
        <button
          type="button"
          class="gw-home__gym"
          :inert="atTop ? true : undefined"
          :aria-label="`${gym.name}: ${t('toTop')}`"
          @click="toTop"
        >
          <GymWorkoutsLogo :gym="gym" :size="28" />
          <span>{{ gym.name }}</span>
        </button>
      </div>
      <div class="gw-home__tools">
        <!-- The saved language is read from a cookie, so the control hydrates on its own. -->
        <ClientOnly>
          <SiteLanguageSelect />
          <template #fallback><span class="gw-home__language" aria-hidden="true" /></template>
        </ClientOnly>
        <button type="button" class="gw-home__get" @click="install('bar')">{{ t('getApp') }}</button>
      </div>
    </GymWorkoutsBar>

    <main id="discovery-content">
      <div ref="top">
        <GymWorkoutsHero :gym="gym" :locale="locale" :count="page.workouts.length" />
      </div>
      <div class="gw-home__body gw-wrap">
        <div class="gw-home__main">
          <GymWorkoutsResume v-if="pending" :target="pending" :locale="locale" @open="resumeInApp" @dismiss="forget" />
          <section v-if="routines[0]" class="gw-sec gw-home__start">
            <h2 class="gw-tag">{{ t('startTag') }}</h2>
            <p>{{ t('startHint') }}</p>
            <GymWorkoutsFeatured :workout="routines[0]" :to="href(routines[0].id)" :locale="locale" />
          </section>

          <section v-if="plans.length" class="gw-sec">
            <div class="gw-sec__head">
              <h2>{{ t('plansTitle') }}<small>{{ plans.length }}</small></h2>
              <p>{{ t('plansHint') }}</p>
            </div>
            <ul class="gw-home__shelf" :class="{ 'is-single': plans.length === 1 }">
              <li v-for="plan in plans" :key="plan.id">
                <GymWorkoutsPlanCard :plan="plan" :to="href(plan.id)" :locale="locale" />
              </li>
            </ul>
          </section>

          <!-- One workout is already the card above; a list of one would only repeat it. -->
          <section v-if="routines.length > 1" class="gw-sec">
            <div class="gw-sec__head">
              <h2>{{ t('workoutsTitle') }}<small>{{ routines.length }}</small></h2>
              <p>{{ t('workoutsHint') }}</p>
            </div>
            <div v-if="filters.length" class="gw-home__chips" role="group" :aria-label="t('filterLabel')">
              <button
                type="button"
                class="gw-home__chip"
                :class="{ 'is-on': !focus }"
                :aria-pressed="!focus"
                @click="filter(null, $event)"
              >
                {{ t('filterAll') }}<small>{{ routines.length }}</small>
              </button>
              <button
                v-for="option in filters"
                :key="option.focus"
                type="button"
                class="gw-home__chip"
                :class="{ 'is-on': focus === option.focus }"
                :aria-pressed="focus === option.focus"
                @click="filter(option.focus, $event)"
              >
                {{ t(`focus_${option.focus}`) }}<small>{{ option.count }}</small>
              </button>
            </div>
            <ul :key="focus ?? 'all'" class="gw-home__list" :class="{ 'is-filtered': filtered }">
              <li v-for="(workout, index) in listed" :key="workout.id" :style="{ '--gw-i': Math.min(index, 8) }">
                <GymWorkoutsRow :workout="workout" :to="href(workout.id)" :locale="locale" />
              </li>
            </ul>
          </section>
        </div>

        <aside class="gw-home__aside">
          <div ref="appCard">
            <GymWorkoutsApp :gym="gym" :locale="locale" :empty="!page.workouts.length" @install="install('app-card')" />
          </div>
          <GymWorkoutsGymCard :gym="gym" :to="publicGymHref(slug, locale)" :locale="locale" />
        </aside>
      </div>
    </main>

    <GymWorkoutsFooter :locale="locale" docked />
    <GymWorkoutsDock :visible="!atTop && !appCardOnScreen && !installing" :locale="locale" @install="install('dock')" />
    <GymWorkoutsInstall
      v-model:open="installing"
      :locale="locale"
      :target="null"
      @store="track('gym_workouts_store_click')"
    />
  </div>
</template>
<style scoped>
/* The bar names LIFTAG over the gym's photo and the gym once the photo is gone. */
.gw-home__ident {
  position: relative;
  flex: 1;
  min-width: 0;
  height: 44px;
}
.gw-home__ident > * {
  position: absolute;
  top: 0;
  left: 0;
  height: 44px;
  transition:
    opacity 0.25s,
    transform 0.3s var(--gw-ease);
}
.gw-home__gym {
  display: flex;
  align-items: center;
  gap: 9px;
  max-width: 100%;
  opacity: 0;
  transform: translateY(6px);
  pointer-events: none;
  cursor: pointer;
}
.gw-home__gym span {
  overflow: hidden;
  font: 600 0.96875rem/1.2 var(--gw-head);
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-overflow: ellipsis;
}
.gw-home__ident.is-gym .gw-home__liftag {
  opacity: 0;
  transform: translateY(-6px);
  pointer-events: none;
}
.gw-home__ident.is-gym .gw-home__gym {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}
.gw-home__tools {
  display: flex;
  align-items: center;
  flex: none;
  gap: 8px;
  margin-right: -8px;
}
.gw-home__language {
  display: block;
  flex: 0 0 88px;
  height: 44px;
}
.gw-home__get {
  display: none;
}

.gw-home__start {
  padding-top: 8px;
}
.gw-home__start > p {
  margin: 12px 0 16px;
  color: var(--gw-text-2);
  font-size: 0.9375rem;
}

.gw-home__shelf,
.gw-home__list {
  margin: 0;
  padding: 0;
  list-style: none;
}
/* A shelf to swipe on a phone: the next card peeks in from the edge. */
.gw-home__shelf {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  margin-inline: calc(var(--gw-gutter) * -1);
  padding: 0 var(--gw-gutter) 4px;
  scroll-padding-inline: var(--gw-gutter);
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
.gw-home__shelf::-webkit-scrollbar,
.gw-home__chips::-webkit-scrollbar {
  display: none;
}
.gw-home__shelf li {
  flex: none;
  width: min(276px, 78vw);
  scroll-snap-align: start;
}
.gw-home__shelf.is-single li {
  width: 100%;
}

.gw-home__chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  margin: 0 calc(var(--gw-gutter) * -1) 6px;
  padding: 2px var(--gw-gutter);
  scrollbar-width: none;
}
.gw-home__chip {
  display: inline-flex;
  align-items: center;
  flex: none;
  gap: 8px;
  height: 40px;
  padding: 0 15px;
  border: 1px solid var(--gw-line-2);
  border-radius: 999px;
  color: rgba(255, 255, 255, 0.86);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition:
    background-color 0.18s,
    color 0.18s,
    border-color 0.18s;
}
.gw-home__chip small {
  font: 500 0.6875rem/1 var(--gw-mono);
  opacity: 0.6;
}
.gw-home__chip.is-on {
  border-color: #fff;
  background: #fff;
  color: var(--gw-ink);
}
.gw-home__list {
  margin-inline: calc(var(--gw-gutter) * -1);
}
/* The rule between rows starts where the text does. */
.gw-home__list li + li::before {
  content: '';
  display: block;
  height: 1px;
  margin: 0 var(--gw-gutter) 0 calc(var(--gw-gutter) + 102px);
  background: var(--gw-line);
}
.gw-home__list.is-filtered li {
  animation: gw-rise 0.35s var(--gw-ease) backwards;
  animation-delay: calc(var(--gw-i) * 30ms);
}

.gw-home__aside {
  display: grid;
  gap: 16px;
  margin-top: 38px;
}
@media (hover: hover) {
  .gw-home__chip:not(.is-on):hover {
    border-color: rgba(255, 255, 255, 0.4);
  }
}
@media (min-width: 720px) {
  .gw-home__shelf {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    overflow: visible;
    margin-inline: 0;
    padding: 0;
  }
  .gw-home__shelf li,
  .gw-home__shelf.is-single li {
    width: auto;
  }
  .gw-home__chips {
    flex-wrap: wrap;
    overflow: visible;
    margin-inline: 0;
    padding-inline: 0;
  }
  .gw-home__list {
    margin-inline: -12px;
  }
  .gw-home__list :deep(.gw-row) {
    padding-inline: 12px;
    border-radius: 20px;
  }
  .gw-home__list li + li::before {
    margin: 0 12px 0 114px;
  }
}
@media (min-width: 1024px) {
  .gw-home__body {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 372px;
    align-items: start;
    column-gap: 56px;
  }
  .gw-home__start {
    padding-top: 20px;
  }
  .gw-home__aside {
    position: sticky;
    top: calc(var(--gw-bar) + 24px);
    margin-top: 20px;
  }
  .gw-home__get {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    margin-right: 8px;
    padding: 0 18px;
    border-radius: 999px;
    background: var(--gw-lime);
    color: var(--gw-ink);
    font: 700 0.875rem/1 var(--gw-head);
    cursor: pointer;
  }
}
</style>
