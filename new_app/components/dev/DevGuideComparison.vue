<script setup lang="ts">
import type { DevGuide } from '~/content/dev/guide'

const props = defineProps<{ copy: DevGuide }>()
const checks = defineModel<string[]>({ required: true })
const text = useDevText()
const counts = computed(() => props.copy.sections.map((section, i) =>
  section.points.filter((_, j) => checks.value.includes(`${i}.${j}`)).length,
))
</script>

<template>
  <section id="compare" aria-labelledby="compare-title" class="dv-compare">
    <p class="dv-eyebrow">{{ text('guideCompare') }}</p>
    <h2 id="compare-title" class="dv-heading">{{ copy.comparison }}</h2>
    <p class="dv-body">{{ copy.situation }}</p>

    <details v-for="(chapter, i) in copy.sections" :key="i" :open="i === 0" class="dv-option">
      <summary>
        <h3>
          <span class="dv-index" aria-hidden="true">0{{ i + 1 }}</span>
          <span>{{ chapter.title }}</span>
          <span class="dv-count" :class="{ 'is-done': counts[i] === chapter.points.length }">
            <span class="dv-count-label">{{ copy.checks }}</span>
            {{ counts[i] }} / {{ chapter.points.length }}
          </span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor"
            stroke-width="1.5" aria-hidden="true">
            <path d="m3.5 7 6.5 6.5L16.5 7" />
          </svg>
        </h3>
      </summary>
      <div class="dv-checklist">
        <p>{{ chapter.body }}</p>
        <label v-for="(check, j) in chapter.points" :key="j">
          <input v-model="checks" type="checkbox" :value="i + '.' + j" />
          <span>{{ check }}</span>
        </label>
      </div>
    </details>
  </section>
</template>

<style scoped>
.dv-compare { --index: clamp(32px, 3.75vw, 68px); }
.dv-heading { font-size: clamp(2.18rem, 3.78vw, 4.25rem); max-width: 23ch; }
.dv-body { margin-block: 22px 40px; }
.dv-option { border-top: 1px solid var(--dv-line); }
.dv-option:last-child { border-bottom: 1px solid var(--dv-line); }
summary { list-style: none; padding-block: clamp(20px, 2.4vw, 30px); }
summary::-webkit-details-marker { display: none; }
h3 {
  display: grid;
  align-items: center;
  grid-template-columns: var(--index) minmax(0, 1fr) auto auto;
  font: 570 clamp(1.35rem, 2.1vw, 2.25rem)/1.14 var(--dv-display);
  letter-spacing: -.038em;
}
.dv-index, .dv-count { color: var(--dv-muted); font: 500 .81rem/1.5 var(--liftag-font-mono); letter-spacing: 0; }
.dv-count { margin-inline: 18px; white-space: nowrap; }
.dv-count-label { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.dv-option[open] .dv-index, .dv-count.is-done { color: var(--dv-accent); }
.dv-option[open] svg { transform: rotate(180deg); }
.dv-checklist {
  max-width: 66ch;
  margin-left: var(--index);
  padding-bottom: clamp(26px, 2.6vw, 47px);
  font-size: clamp(1rem, 1.14vw, 1.15rem);
  line-height: 1.55;
  text-wrap: pretty;
}
.dv-checklist p { margin-bottom: 16px; color: var(--dv-muted); }
label { display: flex; align-items: start; gap: 14px; cursor: pointer; min-height: 44px; padding-block: 9px; }
input { font: inherit; flex: none; width: 19px; height: 19px; margin: calc(.77em - 9px) 0 0; accent-color: var(--dv-accent); color-scheme: dark; cursor: pointer; }
@media (max-width: 540px) {
  .dv-checklist { margin-left: 0; }
  .dv-count { margin-inline: 10px; font-size: .73rem; }
}
@media (hover: hover) and (pointer: fine) {
  summary:hover svg, label:hover span { color: var(--dv-accent); }
}
@media (prefers-reduced-motion: no-preference) {
  summary svg { transition: transform 190ms var(--ease-out-quart); }
}
@media print {
  .dv-option { break-inside: avoid; border: 0; margin-top: 10pt; }
  .dv-option::details-content { content-visibility: visible; }
  .dv-option summary, .dv-option h3 { display: block; padding: 0; }
  .dv-option :is(svg, .dv-index, .dv-count) { display: none; }
  .dv-checklist { max-width: none; margin: 0; padding: 0; }
  .dv-checklist label { min-height: 0; padding-block: 1pt; font-size: 10pt; }
  .dv-checklist input { width: 11pt; height: 11pt; margin-top: 2pt; color-scheme: light; }
}
</style>
