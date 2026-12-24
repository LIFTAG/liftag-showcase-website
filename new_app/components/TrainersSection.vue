<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()

// Same order as marketing.trainers.features. trainer-profile is the app's
// "Share Workout Data" list, not a profile.
const SCREENS = ['coach-profile', 'trainer-discover', 'trainer-profile', 'workout'] as const
const features = computed(() => (tm('marketing.trainers.features') as Array<{ title: string, body: string }>)
  .map((item, i) => {
    const src = `/assets/screens/${SCREENS[i]}`
    return {
      title: rt(item.title),
      body: rt(item.body),
      src: `${src}.webp`,
      srcset: `${src}-360.webp 360w, ${src}-560.webp 560w, ${src}-640.webp 640w, ${src}.webp 800w`,
    }
  }))

const active = shallowRef(0)

async function pick(index: number, event: MouseEvent) {
  if (active.value === index) return
  const row = event.currentTarget as HTMLElement
  const top = row.getBoundingClientRect().top
  active.value = index
  if (!window.matchMedia('(max-width: 1080px)').matches) return
  // Stacked rows: the one closing above would pull the tapped title away. Hold
  // it under the finger, then bring the rest of its panel into view.
  await nextTick()
  window.scrollBy({ top: row.getBoundingClientRect().top - top, behavior: 'instant' })
  row.closest('.trainer-panel')?.scrollIntoView({ block: 'nearest' })
}
</script>

<template>
  <section data-studio class="trainers-section" aria-labelledby="trainers-title">
    <div class="container">
      <header>
        <h2 id="trainers-title" class="display reveal">{{ t('marketing.trainers.title') }}</h2>
        <div class="whistle" aria-hidden="true">
          <div data-travel="26">
            <svg viewBox="0 0 320 430" fill="none">
              <path d="M273 374C392 164 5 163 48-40M273 374C329 204 120 105 170-36" />
              <path class="thread" d="M273 374C392 164 5 163 48-40M273 374C329 204 120 105 170-36" />
            </svg>
            <img src="/assets/training/props/whistle.webp" width="640" height="640" :key="active" loading="lazy" alt="">
          </div>
        </div>
        <div class="trainers-intro">
          <p class="reveal">{{ t('marketing.trainers.lead') }}</p>
          <div class="trainers-actions">
            <NuxtLink :to="href('/become-a-coach')" class="btn-primary">{{ t('marketing.trainers.joinCoach') }}</NuxtLink>
            <NuxtLink :to="href('/become-a-coach#showcase')" class="trainers-link">{{ t('marketing.trainers.coachPlatform') }}</NuxtLink>
          </div>
        </div>
      </header>

      <div class="trainers-lineup">
        <div v-for="(feature, i) in features" :key="i" class="trainer-panel" :class="{ 'is-open': active === i }">
          <h3>
            <button
              type="button"
              class="display"
              :aria-expanded="active === i"
              :aria-controls="`trainer-panel-${i}`"
              @click="pick(i, $event)"
            >
              <span>{{ feature.title }}</span>
            </button>
          </h3>
          <div class="trainer-drop">
            <p :id="`trainer-panel-${i}`">{{ feature.body }}</p>
            <div class="trainer-stage" aria-hidden="true">
              <div class="trainer-phone">
                <img
                  :src="feature.src"
                  :srcset="feature.srcset"
                  sizes="(min-width: 1081px) min(23vw, 320px), min(68vw, 300px)"
                  alt=""
                  width="800"
                  height="1739"
                  loading="lazy"
                  decoding="async"
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.trainers-section {
  overflow: clip;
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}
.container { padding-top: clamp(72px, 7.4vw, 120px); }
header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 18% minmax(278px, 27%);
  column-gap: 2%;
  align-items: end;
}
h2 { font-size: clamp(54px, 7.05vw, 110px); font-stretch: 64%; line-height: .9; }
.trainers-intro p, .trainer-panel p {
  margin: 0;
  font-size: clamp(17px, 1.35vw, 21px);
  line-height: 1.5;
  text-wrap: pretty;
}
.trainers-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 28px; margin-top: clamp(20px, 1.8vw, 28px); }
.trainers-actions .btn-primary { background: var(--liftag-ink); color: var(--liftag-chalk); box-shadow: none; }
.trainers-link {
  padding-block: 12px;
  color: inherit;
  font-weight: 650;
  text-decoration-thickness: 2px;
  text-underline-offset: 6px;
}
a:focus-visible { outline: 3px solid var(--liftag-ink); outline-offset: 4px; }

h3 { margin: 0; }
h3 button {
  display: block;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  text-align: left;
  font-stretch: 68%;
  cursor: pointer;
}
.is-open h3 button { cursor: default; }
.trainer-panel { position: relative; }
.trainer-panel.is-open { background: var(--liftag-primary); }
.trainer-phone {
  overflow: hidden;
  padding: 2.4%;
  border-radius: 15.4% / 7.2%;
  background: #050605;
  box-shadow: 0 26px 40px -22px #0c0e0eb3;
}
.trainer-phone img { display: block; width: 100%; height: auto; aspect-ratio: 800 / 1739; object-fit: cover; border-radius: 13.4% / 6.2%; }

/* Lineup: four phones stand on the section's edge and the open one steps
   forward. Only flex-grow and transforms move, so no copy rewraps mid-way. */
@media (min-width: 1081px) {
  .trainers-lineup {
    --closed: 15.4cqw;
    --pad: 1.5cqw;
    container-type: inline-size;
    display: flex;
    height: min(36vw, 520px);
    margin-top: clamp(40px, 4.4vw, 68px);
  }
  .trainer-panel {
    flex: 0 1 var(--closed);
    overflow: hidden;
    margin-left: .9cqw;
    box-shadow: inset 0 2px var(--liftag-ink);
  }
  .trainer-panel:first-child { margin-left: 0; }
  .trainer-panel.is-open { flex-grow: 1; }
  .trainer-drop, .trainer-stage { display: contents; }
  h3 button { width: calc(var(--closed) - 2 * var(--pad)); padding-top: var(--pad); margin-left: var(--pad); font-size: 2.15cqw; }
  h3 span { display: block; transform-origin: 0 0; }
  .is-open h3 span { transform: scale(1.72); }
  /* The whole panel is the target. */
  h3 button::after { content: ''; position: absolute; inset: 0; z-index: 3; }
  h3 button:focus-visible { outline: none; }
  h3 button:focus-visible::after { outline: 3px solid var(--liftag-ink); outline-offset: -8px; }
  .trainer-panel p {
    position: absolute;
    left: var(--pad);
    bottom: 2.4cqw;
    width: 21.6cqw;
    opacity: 0;
    visibility: hidden;
  }
  .is-open p { opacity: 1; visibility: visible; }
  .trainer-phone {
    --drop: 12.6cqw;
    position: absolute;
    top: 3.2cqw;
    right: var(--pad);
    width: 25cqw;
    transform-origin: 100% 0;
    transform: translateY(var(--drop)) scale(.496);
  }
  .is-open .trainer-phone { transform: none; }
}
@media (min-width: 1081px) and (hover: hover) and (pointer: fine) {
  .trainer-panel:hover .trainer-phone { --drop: 11cqw; }
}
@media (min-width: 1081px) and (prefers-reduced-motion: no-preference) {
  .trainer-panel { transition: flex-grow .7s var(--ease-out-quint), background-color .3s; }
  h3 span { transition: transform .7s var(--ease-out-quint); }
  .trainer-phone { transition: transform .7s var(--ease-out-quint); }
  .is-open p { transition: opacity .35s .22s; }
}

/* Stacked: each row opens onto its own screen, right under the title. */
@media (max-width: 1080px) {
  .container { --gutter-r: max(min(5.65vw, 82px), var(--liftag-safe-right)); --gutter-l: max(min(5.65vw, 82px), var(--liftag-safe-left)); }
  .trainers-lineup { margin-top: 36px; }
  .trainer-panel {
    margin-inline: calc(-1 * var(--gutter-l)) calc(-1 * var(--gutter-r));
    padding-inline: var(--gutter-l) var(--gutter-r);
    overflow-anchor: none;
  }
  .trainer-panel:last-child:not(.is-open) { padding-bottom: 20px; }
  .trainer-panel::before { content: ''; display: block; height: 2px; background: var(--liftag-ink); }
  .is-open::before, .is-open + .trainer-panel::before { visibility: hidden; }
  h3 button { display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%; min-height: 62px; padding-block: 14px; font-size: clamp(30px, 8.6vw, 56px); }
  h3 button::after {
    content: '';
    flex: none;
    width: 20px;
    height: 20px;
    background:
      linear-gradient(currentColor, currentColor) 50% / 100% 3px no-repeat,
      linear-gradient(currentColor, currentColor) 50% / 3px 100% no-repeat;
  }
  .is-open h3 button::after { visibility: hidden; }
  h3 button:focus-visible { outline: 3px solid var(--liftag-ink); outline-offset: -2px; }
  .trainer-panel:not(.is-open) .trainer-drop { display: none; }
  .trainer-drop { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px 40px; }
  /* Equal heights, so opening a row never changes the length of the page. */
  .trainer-panel p { min-height: 3lh; max-width: 46ch; }
  .trainer-stage { --tall: 440px; height: var(--tall); overflow: hidden; padding-top: 8px; }
  .trainer-panel:last-child .trainer-stage { height: calc(var(--tall) + 20px); }
  .trainer-phone { width: min(68vw, 300px); margin-inline: auto; }
}
@media (max-width: 1080px) and (prefers-reduced-motion: no-preference) {
  .is-open .trainer-phone { animation: stand .6s var(--ease-out-quint); }
}
@keyframes stand { from { transform: translateY(38%); } }

@media (max-width: 768px) {
  header { grid-template-columns: minmax(0, 1fr) 25%; row-gap: 24px; }
  .trainers-intro { grid-column: 1 / -1; }
  h2 { font-size: 11.6vw; }
}
@media (max-width: 620px) {
  .trainer-drop { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .trainer-stage { --tall: min(86vw, 380px); }
}
@media (max-width: 360px) {
  .trainer-panel p { min-height: 4lh; }
}
@media (hover: hover) and (pointer: fine) {
  .trainers-link:hover { text-decoration-thickness: 4px; }
}
.whistle { align-self: center; position: relative; pointer-events: none; }
.whistle img, .whistle svg { display: block; width: 100%; height: auto; }
.whistle img { position: relative; transform-origin: 91% 61%; filter: drop-shadow(3px 14px 9px #20252742); }
.whistle svg { position: absolute; left: 5%; bottom: 21%; stroke: #1b2022; stroke-width: 12; }
.whistle .thread { stroke-width: 4; stroke: #9da2a0; stroke-dasharray: 4 7; }
.trainer-panel.is-open {
  background:
    linear-gradient(104deg, var(--liftag-primary) 44%, #dbff4b 78%, #c1ee0e);
}
.trainer-phone { box-shadow: inset 0 0 0 2px #4e5353, 5px 16px 27px -8px #11171570; }
@media (max-width: 768px) {
  .whistle { align-self: start; }
  .whistle img { width: 120%; margin-left: -16%; }
}
@media (prefers-reduced-motion: no-preference) {
  .whistle img { animation: swing .76s var(--ease-out-quint); }
}
@keyframes swing { from { transform: rotate(-23deg); } 55% { transform: rotate(6deg); } }
</style>
