<script setup lang="ts">
import type { DevService } from '~/content/dev/service'

defineProps<{ steps: DevService['steps'] }>()
const text = useDevText()
const { guide } = useDevLinks()
</script>

<template>
  <section id="process" class="dv-section" aria-labelledby="process-title">
    <div class="dv-container">
      <div class="dv-steps">
        <div>
          <p class="dv-eyebrow">{{ text('process') }}</p>
          <h2 id="process-title" class="dv-heading">{{ text('processTitle') }}</h2>
        </div>
        <ol>
          <li v-for="(step, i) in steps" :key="step.title" class="dv-reveal">
            <span aria-hidden="true">0{{ i + 1 }}</span>
            <div>
              <h3>{{ step.title }}</h3>
              <p class="dv-body">{{ step.body }}</p>
            </div>
          </li>
        </ol>
      </div>
      <a class="dv-guide-strip" :href="guide">
        <div>
          <h3>{{ text('choose') }}</h3>
          <p>{{ text('chooseBody') }}</p>
        </div>
        <span>{{ text('read') }} <DevArrow /></span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.dv-steps { display: grid; grid-template-columns: 2fr 3fr; gap: 6vw; }
.dv-steps ol { padding: 0; list-style: none; }
.dv-steps li { border-top: 1px solid var(--dv-line); padding: 34px 0; display: flex; gap: 6%; }
.dv-steps li:last-child { padding-bottom: 0; }
.dv-steps li span { color: var(--dv-accent); font: 500 .9rem var(--liftag-font-mono); margin-top: .5em; }
.dv-steps h3, .dv-guide-strip h3 { font-weight: 600; font-size: clamp(1.4rem, 2.3vw, 2.65rem); line-height: 1.15; letter-spacing: -.045em; }
.dv-steps p.dv-body { margin-top: 13px; }
.dv-guide-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
  margin-top: var(--dv-space);
  padding: clamp(25px, 4vw, 65px);
  text-decoration: none;
  background: var(--dv-accent);
  color: var(--dv-bg);
  border-radius: 6px;
}
.dv-guide-strip p { max-width: 61ch; line-height: 1.55; margin-top: 14px; }
.dv-guide-strip span { display: inline-flex; align-items: center; gap: 14px; font-size: .99rem; font-weight: 680; flex-shrink: 0; }
.dv-guide-strip:hover span { text-decoration: underline; }
.dv-guide-strip .dv-arrow { width: 26px; height: 26px; transform: rotate(-45deg); }
@media (max-width: 800px) {
  .dv-steps { grid-template-columns: 1fr; gap: 34px; }
  .dv-steps li { padding: 25px 0; }
  .dv-guide-strip { flex-direction: column; align-items: flex-start; }
}
</style>
