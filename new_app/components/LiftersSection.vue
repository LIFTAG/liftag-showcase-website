<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()

// One chest day in the app, in the order a lifter meets the screens.
const SCREENS = ['exercises', 'active-session', 'log-set', 'history', 'progression']
const SIZES = '(min-width: 960px) clamp(290px, 27vw, 380px), min(70vw, 300px)'

const steps = computed(() =>
  (tm('marketing.lifters.steps') as Array<{ title: string, body: string, alt: string }>).map((step, i) => {
    const src = `/assets/screens/${SCREENS[i]}`
    return {
      title: rt(step.title),
      body: rt(step.body),
      alt: rt(step.alt),
      src: `${src}.webp`,
      srcset: `${src}-360.webp 360w, ${src}-560.webp 560w, ${src}-640.webp 640w, ${src}.webp 800w`,
    }
  }),
)

const active = ref(0)
const previous = ref(-1)

function show(index: number) {
  if (index === active.value) return
  previous.value = active.value
  active.value = index
}

// Below this width every step sits open in a swipeable row, so the headings
// stop being buttons. CSS owns the layout; this only keeps the semantics honest.
const compact = ref(false)
let compactMql: MediaQueryList | null = null
const syncCompact = () => { compact.value = compactMql?.matches ?? false }

onMounted(() => {
  compactMql = window.matchMedia('(max-width: 959.98px)')
  compactMql.addEventListener('change', syncCompact)
  syncCompact()
})
onBeforeUnmount(() => compactMql?.removeEventListener('change', syncCompact))
</script>

<template>
  <section id="lifters" class="lifters">
    <div class="container">
      <div class="lifters__grid">
        <div class="lifters__panel" aria-hidden="true" />

        <div class="lifters__intro">
          <h2 class="display lifters__title">{{ t('marketing.lifters.title') }}</h2>
          <p class="lifters__lead">{{ t('marketing.lifters.lead') }}</p>
        </div>

        <div
          class="lifters__rail"
          :class="{ 'is-moving': previous >= 0, 'is-upward': previous > active }"
          :role="compact ? 'region' : undefined"
          :aria-label="compact ? t('marketing.lifters.screens') : undefined"
          :tabindex="compact ? 0 : undefined"
        >
          <ol class="lifters__steps">
            <li
              v-for="(step, i) in steps"
              :key="step.src"
              class="step"
              :class="{ 'is-active': active === i, 'is-previous': previous === i }"
            >
              <div class="step__copy">
                <h3 class="step__title">
                  <span v-if="compact" class="step__label">{{ step.title }}</span>
                  <button
                    v-else
                    type="button"
                    class="step__label"
                    :aria-expanded="active === i"
                    :aria-disabled="active === i || undefined"
                    :aria-controls="`lifters-step-${i}`"
                    @click="show(i)"
                  >{{ step.title }}</button>
                </h3>
                <div :id="`lifters-step-${i}`" class="step__fold">
                  <div class="step__body">
                    <p>
                      {{ step.body }}
                      <i18n-t v-if="i === 0" keypath="marketing.lifters.libraryPrompt" tag="span">
                        <template #pullUp>
                          <NuxtLink :to="href('/exercises/pull-up')">{{ t('marketing.lifters.libraryLinkPullUp') }}</NuxtLink>
                        </template>
                        <template #overheadPress>
                          <NuxtLink :to="href('/exercises/standing-barbell-overhead-press')">{{ t('marketing.lifters.libraryLinkOverheadPress') }}</NuxtLink>
                        </template>
                        <template #romanianDeadlift>
                          <NuxtLink :to="href('/exercises/barbell-romanian-deadlift-rdl')">{{ t('marketing.lifters.libraryLinkRomanianDeadlift') }}</NuxtLink>
                        </template>
                      </i18n-t>
                    </p>
                    <NuxtLink v-if="i === 0" :to="href('/exercises')" class="step__link">
                      {{ t('marketing.lifters.libraryLink') }}
                    </NuxtLink>
                  </div>
                </div>
              </div>

              <figure class="step__screen" :aria-hidden="!compact && active !== i ? true : undefined">
                <img
                  :src="step.src"
                  :srcset="step.srcset"
                  :sizes="SIZES"
                  :alt="step.alt"
                  width="800"
                  height="1739"
                  loading="lazy"
                  decoding="async"
                >
              </figure>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lifters {
  overflow: clip;
  padding-block: 0;
  color: var(--liftag-chalk);
  background: var(--liftag-ink);
}

.lifters__intro {
  padding-block: clamp(72px, 20vw, 104px) 40px;
}

.lifters__title {
  font-size: clamp(38px, 13vw, 88px);
}

.lifters__lead {
  max-width: 36em;
  margin: 24px 0 0;
  font-size: clamp(17px, 1.3vw, 20px);
  line-height: 1.5;
  color: color-mix(in oklch, var(--liftag-chalk) 80%, var(--liftag-ink));
  text-wrap: pretty;
}

/* Small screens: the whole workout side by side on lime, one swipe per step. */
.lifters__panel {
  display: none;
}

.lifters__rail {
  margin-inline: calc(50% - 50vw);
  padding-inline: calc(50vw - 50%);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: thin;
  scrollbar-color: var(--liftag-ink) transparent;
  color: var(--liftag-ink);
  background: var(--liftag-primary);
}

.lifters__rail:focus-visible {
  outline: 3px solid var(--liftag-ink);
  outline-offset: -6px;
}

.lifters__steps {
  display: flex;
  gap: 32px;
  width: max-content;
  margin: 0;
  padding: 48px 16px 56px 0;
  list-style: none;
}

.step {
  --device: min(70vw, 300px);
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: var(--device);
  scroll-snap-align: center;
}

.step__title {
  margin: 0;
}

.step__label {
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  font-family: var(--liftag-font-display);
  font-size: clamp(22px, 7.2vw, 31px);
  font-weight: 900;
  font-stretch: 76%;
  line-height: 1.05;
  letter-spacing: -0.01em;
  text-align: left;
  text-transform: uppercase;
  color: inherit;
  background: none;
}

.step__body p {
  max-width: 46ch;
  margin: 12px 0 0;
  font-size: clamp(16px, 1.25vw, 18px);
  line-height: 1.5;
  text-wrap: pretty;
}

.step__body a {
  font-weight: 700;
  color: inherit;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 0.2em;
}

.step__link {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  margin-top: 4px;
}

.step__body a:focus-visible {
  outline: 2px solid var(--liftag-ink);
  outline-offset: 2px;
}

@media (hover: hover) and (pointer: fine) {
  .step__body a:hover {
    text-decoration-thickness: 3px;
  }
}

/* The screen fills the device at close to the app's real size. */
.step__screen {
  order: -1;
  margin: 0;
  border-radius: calc(var(--device) * 0.13);
  box-shadow:
    0 0 0 calc(var(--device) * 0.026) var(--liftag-ink),
    0 0 0 calc(var(--device) * 0.026 + 1.5px) oklch(42% 0.01 210);
}

.step__screen img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: inherit;
}

/* Wide screens: the open step turns lime and joins the panel holding its screen. */
@media (min-width: 960px) {
  .lifters__grid {
    --panel: clamp(358px, 42%, 560px);
    --device: clamp(290px, 27vw, 380px);
    --pad: clamp(72px, 7vw, 112px);
    --slab: clamp(58px, 5.4vw, 80px);
    position: relative;
    isolation: isolate;
    box-sizing: border-box;
    min-height: calc(var(--device) * 2.174 + var(--pad) * 2);
    padding-block: var(--pad);
  }

  .lifters__panel {
    display: block;
    position: absolute;
    inset: 0 -50vw 0 calc(100% - var(--panel));
    background: var(--liftag-primary);
  }

  .lifters__intro {
    width: calc(100% - var(--panel));
    box-sizing: border-box;
    padding: 0 40px 0 0;
  }

  .lifters__title {
    font-size: clamp(60px, 6.7vw, 100px);
  }

  .lifters__rail {
    width: calc(100% - var(--panel));
    margin: clamp(36px, 3.6vw, 56px) 0 0;
    padding: 0;
    overflow: visible;
    color: inherit;
    background: none;
  }

  .lifters__steps {
    display: block;
    width: auto;
    min-height: calc(var(--slab) * 5 + 184px);
    padding: 0;
  }

  .step {
    --device: inherit;
    display: block;
    width: auto;
  }

  .step__copy {
    position: relative;
    isolation: isolate;
    transition: color 220ms ease;
  }

  .step__copy::before,
  .step__copy::after {
    content: '';
    position: absolute;
    z-index: -1;
    left: -50vw;
    pointer-events: none;
  }

  .step__copy::before {
    inset-block: 0;
    right: -1px;
    background: var(--liftag-primary);
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 560ms var(--ease-out-expo);
  }

  .step__copy::after {
    top: 0;
    right: 0;
    height: 1px;
    background: var(--liftag-rule);
  }

  .step__label {
    display: flex;
    align-items: center;
    height: var(--slab);
    font-size: clamp(38px, 4.05vw, 60px);
    line-height: 1;
    white-space: nowrap;
    cursor: pointer;
  }

  .step__label:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: -5px;
  }

  .step__fold {
    display: grid;
    grid-template-rows: 0fr;
    visibility: hidden;
    transition:
      grid-template-rows 560ms var(--ease-out-expo),
      visibility 0s 560ms;
  }

  .step__body {
    min-height: 0;
    margin-left: -6px;
    padding-left: 6px;
    overflow: hidden;
  }

  .step__body p {
    margin-top: 2px;
  }

  .step__body > :last-child {
    margin-bottom: 24px;
  }

  .step.is-active .step__copy {
    color: var(--liftag-ink);
  }

  .step.is-active .step__copy::before {
    transform: none;
  }

  .step.is-active .step__label {
    cursor: default;
  }

  .step.is-active .step__fold {
    grid-template-rows: 1fr;
    visibility: visible;
    transition-delay: 0s;
  }

  /* Centred in the lime that is actually visible, which runs past the container. */
  .step__screen {
    position: absolute;
    top: 50%;
    right: calc((var(--panel) - var(--device) - (100vw - 100%) / 2) / 2);
    width: var(--device);
    visibility: hidden;
    transform: translateY(-50%);
  }

  .step.is-previous .step__screen {
    z-index: 1;
    visibility: visible;
  }

  .step.is-active .step__screen {
    z-index: 2;
    visibility: visible;
  }

  .is-moving .step.is-active .step__screen img {
    animation: lifters-screen-rise 620ms var(--ease-out-expo);
  }

  .is-moving.is-upward .step.is-active .step__screen img {
    animation-name: lifters-screen-drop;
  }
}

/* A closed step reaches out of the lime panel towards the pointer. */
@media (min-width: 960px) and (hover: hover) and (pointer: fine) {
  .step:not(.is-active) .step__label:hover {
    color: var(--liftag-primary);
  }

  .step:not(.is-active) .step__copy:hover::before {
    transform: scaleX(0.03);
  }
}

@keyframes lifters-screen-rise {
  from { clip-path: inset(100% 0 0); }
  to { clip-path: inset(0); }
}

@keyframes lifters-screen-drop {
  from { clip-path: inset(0 0 100%); }
  to { clip-path: inset(0); }
}

@media (prefers-reduced-motion: reduce) {
  .step__copy,
  .step__copy::before,
  .step__fold {
    transition: none !important;
  }

  .step__screen img {
    animation: none !important;
  }
}
</style>
