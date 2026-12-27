<script setup lang="ts">
import type { DevService } from '~/content/dev/service'

defineProps<{ steps: DevService['steps'] }>()
const text = useDevText()
const { guide } = useDevLinks()
</script>

<template>
  <section id="process" class="dv-section dv-process" aria-labelledby="process-title">
    <div class="dv-container">
      <div class="dv-process__heading">
        <p class="dv-eyebrow">{{ text('process') }}</p>
        <h2 id="process-title" class="dv-heading">{{ text('processTitle') }}</h2>
      </div>
      <ol class="dv-steps">
        <li v-for="(step, i) of steps" :key="step.title" class="dv-reveal">
          <span aria-hidden="true">0{{ i + 1 }}</span>
          <div>
            <h3>{{ step.title }}</h3>
            <p class="dv-body">{{ step.body }}</p>
          </div>
        </li>
      </ol>
      <a class="dv-guide-strip" :href="guide">
        <img src="/images/dev/overhead.webp" loading="lazy" decoding="async" alt="" width="1344" height="896" />
        <div>
          <h3>{{ text('choose') }}</h3>
          <p>{{ text('chooseBody') }}</p>
          <span>{{ text('read') }} <DevArrow /></span>
        </div>
      </a>
    </div>
  </section>
</template>

<style scoped>
.dv-process { background: var(--dv-bg); }
.dv-steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 0;
  margin-top: clamp(36px, 4vw, 75px);
  list-style: none;
}
.dv-steps li { padding-right: clamp(22px, 4.5vw, 88px); }
.dv-steps li:last-child { padding-right: 0; }
.dv-steps span { display: flex; align-items: center; gap: 20px; font: 520 .82rem var(--liftag-font-mono); color: var(--dv-accent); }
.dv-steps span::after { content: ''; height: 1px; background: var(--dv-line); flex: 1; }
.dv-steps h3 { margin-top: 21px; font: 555 clamp(1.38rem, 2.05vw, 2.25rem)/1.14 var(--dv-display); letter-spacing: -.05em; }
.dv-steps p { font-size: clamp(.94rem, 1.09vw, 1.16rem); margin-top: 14px; max-width: 39ch; }
.dv-guide-strip {
  display: flex;
  align-items: center;
  position: relative;
  isolation: isolate;
  overflow: clip;
  margin-top: clamp(48px, 6.4vw, 104px);
  padding: clamp(32px, 4vw, 68px);
  border-radius: 14px;
  min-height: clamp(280px, 24vw, 394px);
  color: var(--dv-fg);
  background: oklch(18% .006 144);
  text-decoration: none;
}
.dv-guide-strip img {
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  width: 65%;
  object-fit: cover;
  mask-image: linear-gradient(90deg, transparent, currentColor 42%);
  z-index: -1;
}
.dv-guide-strip > div { max-width: 46%; }
.dv-guide-strip h3 { font: 555 clamp(1.65rem, 3.17vw, 3.94rem)/1.07 var(--dv-display); letter-spacing: -.058em; }
.dv-guide-strip p { max-width: 39ch; line-height: 1.52; font-size: clamp(.96rem, 1.13vw, 1.22rem); margin-top: 16px; color: var(--dv-muted); }
.dv-guide-strip span { display: inline-flex; align-items: center; gap: 13px; font-size: .99rem; font-weight: 580; min-height: 44px; margin-top: 16px; color: var(--dv-accent); }
.dv-guide-strip .dv-arrow { width: 21px; transform: rotate(-45deg); }
@media (hover: hover) and (pointer: fine) {
  .dv-guide-strip:hover span { text-decoration: underline; }
}
@media (max-width: 850px) {
  .dv-steps { grid-template-columns: 1fr; gap: 0; margin-top: 28px; }
  .dv-steps li { display: grid; grid-template-columns: 42px 1fr; align-items: start; padding: 23px 0; border-top: 1px solid var(--dv-line); }
  .dv-steps p { max-width: 58ch; margin-top: 10px; }
  .dv-steps h3 { margin-top: 0; }
  .dv-steps span { margin-top: 5px; }
  .dv-steps span::after { display: none; }
  .dv-guide-strip { padding: 28px; margin-top: 34px; }
}
@media (max-width: 670px) {
  .dv-guide-strip { padding: 0; display: block; }
  .dv-guide-strip > div { max-width: none; padding: 12px 23px 22px; }
  .dv-guide-strip img { position: static; width: 100%; height: auto; display: block; aspect-ratio: 2.3; mask-image: linear-gradient(0deg, transparent, currentColor 40%); }
  .dv-guide-strip p, .dv-guide-strip span { margin-top: 10px; }
  .dv-guide-strip h3 { max-width: 21ch; }
}
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .dv-guide-strip .dv-arrow { transition: transform .24s var(--dv-ease); }
  .dv-guide-strip:hover .dv-arrow { transform: translate(2px, -2px) rotate(-45deg); }
}
</style>
