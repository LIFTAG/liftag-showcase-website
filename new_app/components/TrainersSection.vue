<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()

// Same order as marketing.trainers.features. trainer-profile is the app's
// "Share Workout Data" list, not a profile.
const screens = [
  '/assets/screens/coach-profile.webp',
  '/assets/screens/trainer-discover.webp',
  '/assets/screens/trainer-profile.webp',
  '/assets/screens/workout.webp',
]
const features = computed(() => (tm('marketing.trainers.features') as Array<{ title: string, body: string }>)
  .map(item => ({ title: rt(item.title), body: rt(item.body) })))

const active = shallowRef(0)
const playing = shallowRef(true)
const list = useTemplateRef<HTMLElement>('list')
const live = useNearViewport(list, '-20% 0px')

// The line above the open row is the demo's clock: when its CSS animation ends
// the next row opens. Pausing or removing the animation stops the demo, so
// hover, focus, leaving the screen and reduced motion need no timers.
function advance() {
  active.value = (active.value + 1) % screens.length
}

function pick(index: number) {
  active.value = index
  playing.value = false
}
</script>

<template>
  <section
    class="trainers-section"
    :class="{ 'is-live': live, 'is-playing': playing }"
    aria-labelledby="trainers-title"
  >
    <div class="container">
      <h2 id="trainers-title" class="display reveal">{{ t('marketing.trainers.title') }}</h2>

      <div class="trainers-copy">
        <p class="trainers-lead reveal">{{ t('marketing.trainers.lead') }}</p>
        <div ref="list" class="trainers-list">
          <div v-for="(feature, i) in features" :key="i" class="trainer-row" :class="{ 'is-active': active === i }">
            <span v-if="active === i" class="trainer-clock" aria-hidden="true" @animationend="advance" />
            <h3>
              <button
                type="button"
                class="display"
                :aria-expanded="active === i"
                :aria-controls="`trainer-panel-${i}`"
                @click="pick(i)"
              >
                <span>{{ feature.title }}</span>
              </button>
            </h3>
            <div :id="`trainer-panel-${i}`" class="trainer-panel">
              <div><p>{{ feature.body }}</p></div>
            </div>
          </div>
        </div>
      </div>

      <div class="trainers-stage">
        <!-- lite drops the 3D shadow plane, which would show its edges on a light ground. -->
        <Phone :src="screens[active]" :scale="1.15" lite crisp3d />
        <button
          type="button"
          class="trainers-play"
          :aria-label="t(playing ? 'marketing.trainers.pause' : 'marketing.trainers.play')"
          @click="playing = !playing"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="playing" d="M7 5h3v14H7zM14 5h3v14h-3z" />
            <path v-else d="M8 5v14l11-7z" />
          </svg>
        </button>
      </div>

      <div class="trainers-actions">
        <NuxtLink :to="href('/become-a-coach')" class="btn-primary">{{ t('marketing.trainers.joinCoach') }}</NuxtLink>
        <NuxtLink :to="href('/become-a-coach#showcase')" class="trainers-link">{{ t('marketing.trainers.coachPlatform') }}</NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trainers-section {
  --hairline: color-mix(in oklab, var(--liftag-ink) 24%, transparent);
  overflow: clip;
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}
.container {
  display: grid;
  grid-template:
    'title title' auto
    'copy stage' auto
    'actions stage' 1fr / minmax(0, 7fr) minmax(0, 5fr);
  column-gap: clamp(40px, 6vw, 96px);
  padding-top: clamp(80px, 9vw, 140px);
}
h2 {
  grid-area: title;
  font-size: clamp(54px, 11.6vw, 168px);
  font-stretch: 64%;
  line-height: .9;
}
.trainers-copy { grid-area: copy; margin-top: clamp(32px, 4vw, 60px); }
.trainers-lead {
  margin: 0;
  max-width: 38ch;
  font-size: clamp(17px, 1.35vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}

/* Feature list */
.trainers-list { margin-top: clamp(36px, 4.4vw, 68px); }
.trainer-row { position: relative; border-top: 2px solid var(--hairline); }
.trainer-row:last-child { border-bottom: 2px solid var(--hairline); }
h3 { margin: 0; }
h3 button {
  display: block;
  width: 100%;
  padding: 16px 0;
  border: 0;
  background: none;
  text-align: left;
  font-size: clamp(28px, 4.4vw, 64px);
  font-stretch: 68%;
  color: color-mix(in oklab, var(--liftag-ink) 62%, var(--liftag-chalk));
}
h3 span {
  padding-inline-end: .14em;
  background: linear-gradient(var(--liftag-primary), var(--liftag-primary)) 0 .02em / 0 .86em no-repeat;
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}
.is-active h3 button { color: var(--liftag-ink); }
.is-active h3 span { padding-inline-start: .1em; background-size: 100% .86em; }
.trainer-panel { display: grid; grid-template-rows: 0fr; visibility: hidden; }
.is-active .trainer-panel { grid-template-rows: 1fr; visibility: visible; }
.trainer-panel > div { overflow: hidden; }
/* Every panel is the same height, so the demo never moves the page. */
.trainer-panel p {
  margin: 0;
  min-height: calc(3lh + 20px);
  padding-bottom: 20px;
  max-width: 46ch;
  font-size: clamp(17px, 1.35vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}
.trainer-clock {
  position: absolute;
  inset: -2px 0 auto;
  height: 2px;
  background: var(--liftag-ink);
  transform-origin: 0 50%;
}

/* Phone: half on paper, half on the lime slab that runs off the right edge. */
.trainers-stage {
  grid-area: stage;
  position: relative;
  display: grid;
  place-items: center;
  min-height: 780px;
}
.trainers-stage::before {
  content: '';
  position: absolute;
  inset: 44% -50vw 0 16%;
  background: var(--liftag-primary);
}
.trainers-stage :deep(.phone--static-mockup),
.trainers-stage :deep(.phone-3d-placeholder) {
  box-shadow: 0 0 0 1px #0c0e0e, 0 30px 44px -22px #0c0e0e99 !important;
}
.trainers-play {
  position: absolute;
  right: 0;
  bottom: 28px;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}
.trainers-play svg { width: 18px; fill: currentColor; }

.trainers-actions {
  grid-area: actions;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  align-content: start;
  gap: 16px 32px;
  padding-block: clamp(28px, 3vw, 44px) clamp(80px, 8vw, 124px);
}
.trainers-actions .btn-primary { background: var(--liftag-ink); color: var(--liftag-chalk); box-shadow: none; }
.trainers-link {
  padding-block: 12px;
  color: inherit;
  font-weight: 650;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}
:is(a, button):focus-visible { outline: 3px solid var(--liftag-ink); outline-offset: 4px; }
@media (hover: hover) and (pointer: fine) {
  h3 button:hover { color: var(--liftag-ink); }
  .trainers-link:hover { text-decoration-thickness: 4px; }
}

@keyframes trainer-clock {
  from { transform: scaleX(0); }
}
@media (prefers-reduced-motion: no-preference) {
  h3 button { transition: color .25s; }
  h3 span { transition: background-size .5s var(--ease-out-quint), padding .5s var(--ease-out-quint); }
  .trainer-panel { transition: grid-template-rows .5s var(--ease-out-quint), visibility 0s .5s; }
  .is-active .trainer-panel { transition-delay: 0s; }
  .is-playing .trainer-clock { animation: trainer-clock 5.6s linear paused; }
  .is-playing.is-live .trainer-clock { animation-play-state: running; }
  .is-playing .trainers-list:focus-within .trainer-clock { animation-play-state: paused; }
}
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .is-playing .trainers-list:hover .trainer-clock { animation-play-state: paused; }
}
@media (prefers-reduced-motion: reduce) {
  .trainers-play { display: none; }
}

@media (max-width: 768px) {
  .container {
    grid-template:
      'title' auto
      'copy' auto
      'stage' auto
      'actions' auto / minmax(0, 1fr);
  }
  h2 { font-size: 15.4vw; }
  h3 button { padding-block: 13px; font-size: 8.6vw; }
  .trainer-panel p { min-height: calc(4lh + 20px); }
  .trainers-stage { min-height: 640px; }
  .trainers-actions { padding-bottom: 72px; }
}
</style>
