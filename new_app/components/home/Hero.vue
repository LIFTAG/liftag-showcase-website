<script setup lang="ts">
import { en, sk } from '~/i18n/messages/trainingHero'

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()

const ready = shallowRef(false)
onMounted(() => { ready.value = true })

const scene = shallowRef<'bench' | 'scanning' | 'pulldown'>('bench')
const scanLabel = computed(() => {
  if (scene.value === 'scanning') return t('training.scanning')
  return scene.value === 'bench' ? t('training.scan') : t('training.back')
})

let scanTimer: ReturnType<typeof setTimeout>

function switchLift() {
  if (scene.value === 'scanning') return
  if (scene.value === 'pulldown') {
    scene.value = 'bench'
    return
  }
  scene.value = 'scanning'
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const demo = document.getElementById('training-demo')
  if (demo && demo.getBoundingClientRect().bottom > window.innerHeight) {
    demo.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }
  scanTimer = setTimeout(() => { scene.value = 'pulldown' }, reduced ? 650 : 1800)
}

onBeforeUnmount(() => clearTimeout(scanTimer))

useHead({
  link: [
    { rel: 'preload', as: 'font', href: '/assets/fonts/anton-latin.woff2', type: 'font/woff2', crossorigin: 'anonymous' },
    { rel: 'preload', as: 'image', href: '/assets/training/bumper.webp', type: 'image/webp' },
  ],
})
</script>

<template>
  <section class="training-hero" aria-labelledby="training-title">
    <div class="training-layout">
      <div class="training-copy">
        <p class="signature">
          <svg width="30" height="15" viewBox="0 0 30 15" fill="currentColor" aria-hidden="true">
            <path d="M5 0h6L6 15H0zm9 0h6l-5 15H9zm9 0h6l-5 15h-6z" />
          </svg>
          {{ t('training.signature') }}
        </p>
        <h1 id="training-title">
          <span>{{ t('training.title') }}</span>
          <span class="training-accent">{{ t('training.accent') }}</span>
        </h1>
        <p class="training-lead">{{ t('training.lead') }}</p>
        <div class="hero-cta">
          <NuxtLink :to="href('/get')" class="install">
            {{ t('training.download') }}
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
              <path d="M12 2v13m-5-5 5 5 5-5M4 15v5h16v-5" />
            </svg>
          </NuxtLink>
          <button
            type="button"
            class="scan"
            :disabled="!ready"
            aria-controls="training-demo"
            :aria-disabled="scene === 'scanning'"
            @click="switchLift"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path v-if="scene === 'pulldown'" d="M4 10a8 8 0 1 1 1 7M4 3v7h7" />
              <path v-else d="M3 9V5q0-2 2-2h4m6 0h4q2 0 2 2v4m0 6v4q0 2-2 2h-4m-6 0H5q-2 0-2-2v-4M2 12h20" />
            </svg>
            {{ scanLabel }}
          </button>
          <span role="status" class="sr-only">{{ scene === 'pulldown' ? t('training.found') : '' }}</span>
        </div>
      </div>
      <HomeTrainingDemo id="training-demo" :inert="!ready" :scene="scene" />
    </div>
  </section>
</template>

<style scoped>
@font-face {
  font-family: 'Anton';
  font-weight: 400;
  font-display: swap;
  src: url('/assets/fonts/anton-latin.woff2') format('woff2');
}

.training-hero {
  --chalk: oklch(97.5% 0.008 110);
  --ink: oklch(14% 0.006 110);
  --ease: cubic-bezier(.16, 1, .3, 1);
  /* The layout owns the safe area and mobile spacing. */
  padding-block: 0 !important;
  overflow: clip;
  isolation: isolate;
  color: var(--chalk);
  background:
    radial-gradient(ellipse 52% 72% at 75% 48%, oklch(32% .04 113 / .44), transparent 78%),
    linear-gradient(165deg, oklch(11% .004 110), oklch(16% .006 110) 52%, oklch(8% .002 110));
}

.training-layout {
  width: min(100%, 1740px);
  margin: auto;
  min-height: 100svh;
  padding: calc(92px + var(--liftag-safe-top)) max(5.8vw, var(--liftag-safe-right)) max(34px, var(--liftag-safe-bottom)) max(6.6vw, var(--liftag-safe-left));
  display: grid;
  grid-template-columns: 47% 53%;
  align-items: center;
}

.training-copy { position: relative; z-index: 1; }
.signature {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 clamp(20px, 3.5svh, 42px);
  font: 700 clamp(15px, 1.24vw, 21px)/1.1 var(--liftag-font-nav);
  letter-spacing: .12em;
  text-transform: uppercase;
}

.signature svg, .training-accent { color: var(--liftag-primary); }

#training-title {
  margin: 0;
  font: 400 clamp(80px, min(10.05vw, 17.5svh), 182px)/.99 'Anton', var(--liftag-font-nav);
  text-transform: uppercase;
  letter-spacing: .001em;
  transform: skewX(-7deg) translateX(-.045em);
  transform-origin: left bottom;
}

#training-title span {
  display: block;
  width: fit-content;
  white-space: nowrap;
}

:lang(sk) .training-accent { margin-top: .15em; }

.training-lead {
  max-width: min(24em, 90%);
  margin: clamp(20px, 3.6svh, 42px) 0 0;
  font: 400 clamp(17px, 1.33vw, 22px)/1.54 var(--liftag-font-body);
  letter-spacing: -.02em;
  color: oklch(84% .006 111);
  text-wrap: balance;
}

.hero-cta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: clamp(20px, 2.45vw, 42px);
  margin-top: clamp(26px, 4.4svh, 52px);
}

.hero-cta :is(a, button) {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0;
  color: inherit;
  font: 700 clamp(16px, 1.24vw, 22px)/1.1 var(--liftag-font-headline);
  letter-spacing: -.035em;
  text-decoration: none;
  min-height: 48px;
  transition: color .25s, background-color .25s, transform .35s var(--ease);
}

.hero-cta .install {
  background: var(--liftag-primary);
  padding: 0 clamp(19px, 2vw, 36px);
  gap: 20px;
  min-height: clamp(55px, 4.4vw, 72px);
  border-radius: 100px;
  color: var(--ink);
}

.hero-cta :is(a, button):focus-visible { outline: 2px solid currentColor; outline-offset: 6px; }
.hero-cta .install:focus-visible { outline-color: var(--liftag-primary); }
.scan { border: 0; background: transparent; }
.scan[aria-disabled=true] { cursor: progress; }
.scan svg { color: var(--liftag-primary); transition: transform .35s var(--ease); }

@media (hover: hover) {
  .hero-cta .install:hover { background-color: var(--chalk); transform: translateY(-2px); }
  .hero-cta .scan:hover { color: var(--liftag-primary); }
  .hero-cta .scan:hover svg { transform: scale(1.15); }
}
@media (prefers-reduced-motion: no-preference) {
  #training-title span { animation: press .8s var(--ease) backwards; }
  #training-title .training-accent { animation-delay: .08s; }
  .hero-cta, .training-lead { animation: settle .8s .14s var(--ease) backwards; }
}
@keyframes press {
  from { transform: translateY(24%); clip-path: inset(0 0 100%); }
  to { transform: none; clip-path: inset(-25%); }
}
@keyframes settle {
  from { transform: translateY(16px); opacity: 0; }
}
@media (min-width: 1800px) {
  .training-layout { padding-inline: 90px; }
}
@media (max-width: 1000px) {
  .training-layout { padding-inline: max(4vw, var(--liftag-safe-left)) max(4vw, var(--liftag-safe-right)); }
  .hero-cta { gap: 16px; }
  .hero-cta :is(a, button) { font-size: 15px; gap: 8px; }
}
@media (max-width: 760px), (max-aspect-ratio: 4/5) {
  .training-hero {
    background: radial-gradient(ellipse 88% 40% at 52% 68%, oklch(31% .053 110), transparent 90%), oklch(12% .004 110);
  }
  .training-layout {
    grid-template-columns: 100%;
    align-content: center;
    justify-items: center;
    padding-block: calc(85px + var(--liftag-safe-top)) max(14px, var(--liftag-safe-bottom));
    row-gap: clamp(10px, 1.8svh, 30px);
    text-align: center;
  }
  .training-copy { width: 100%; }
  .signature { justify-content: center; margin-bottom: 16px; font-size: 14px; }
  .signature svg { width: 22px; }
  #training-title { font-size: min(21vw, 9.5svh, 112px); transform: skewX(-7deg); transform-origin: center; }
  #training-title span { margin-inline: auto; }
  .training-lead { max-width: min(26em, 100%); font-size: clamp(15px, 3.84vw, 18px); margin: 16px auto 0; line-height: 1.45; text-wrap: balance; }
  .hero-cta { justify-content: center; gap: min(6vw, 34px); margin-top: 20px; }
  .hero-cta .install { min-height: 48px; }
  .hero-cta .install svg { width: 17px; }
}
@media (max-width: 374px) {
  .hero-cta { gap: 3vw; }
  .hero-cta :is(a, button) { font-size: 14px; gap: 6px; }
  .hero-cta .install { padding-inline: 16px; }
}
@media (max-width: 760px) and (max-height: 855px) {
  .training-layout { padding-top: calc(91px + var(--liftag-safe-top)); }
  .signature { display: none; }
  .training-lead, .hero-cta { margin-top: 16px; }
}
</style>
