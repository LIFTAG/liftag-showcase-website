<script setup lang="ts">
defineProps<{ items: readonly { question: string, answer: string }[] }>()
const text = useDevText()
</script>

<template>
  <section id="faq" class="dv-section dv-light" aria-labelledby="faq-title">
    <div class="dv-container dv-questions">
      <div>
        <p class="dv-eyebrow">{{ text('questions') }}</p>
        <h2 id="faq-title" class="dv-heading">{{ text('faq') }}</h2>
      </div>
      <div class="dv-rows">
        <details v-for="question in items" :key="question.question">
          <summary>
            {{ question.question }}
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" width="23" height="23" aria-hidden="true">
              <path d="M3 12h18"/><path d="M12 3v18" />
            </svg>
          </summary>
          <p class="dv-body">{{ question.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-questions { display: grid; grid-template-columns: 2fr 3fr; gap: 6vw; }
.dv-heading { font-size: clamp(3rem, 5.2vw, 6.25rem); }
.dv-rows { border-top: 1px solid var(--dv-line); }
details { border-bottom: 1px solid var(--dv-line); }
summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: clamp(1.05rem, 1.42vw, 1.5rem);
  line-height: 1.35;
  letter-spacing: -.035em;
  font-weight: 580;
  padding: clamp(20px, 2.1vw, 36px) 0;
  gap: 26px;
  list-style: none;
}
summary::-webkit-details-marker { display: none; }
svg { flex-shrink: 0; stroke-width: 1.7; }
details[open] path:last-child { opacity: 0; }
details p { padding: 0 32px 28px 0; text-wrap: pretty; }
@media (max-width: 800px) {
  .dv-questions { grid-template-columns: 1fr; gap: 34px; }
  details p { padding-right: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  path:last-child { transform-origin: center; transition: transform 190ms var(--ease-out-quart), opacity 120ms ease-out; }
  details[open] path:last-child { transform: rotate(90deg); }
}
</style>
