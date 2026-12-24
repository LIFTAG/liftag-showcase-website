<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'
const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const page = shallowRef(0)
const localizedFaqs = computed(() => (tm('marketing.faqItems') as Array<{ question: string, answer: string }>).map(item => ({ question: rt(item.question), answer: rt(item.answer) })))
</script>

<template>
  <section id="faq" data-studio aria-labelledby="home-faq-title">
    <div class="container">
      <header>
        <h2 id="home-faq-title" class="display reveal">{{ t('marketing.faq.title') }}</h2>
        <div class="notes" aria-hidden="true">
          <div class="sheet" :key="page">
            <span class="display">{{ String(page + 1).padStart(2, '0') }}</span>
            <b>/ {{ String(localizedFaqs.length).padStart(2, '0') }}</b>
            <svg viewBox="0 0 230 150"><path pathLength="1" d="M197 21C130-7 11 28 11 91S222 153 220 70C218 5 88 0 34 47" /></svg>
          </div>
          <div class="binding"><i v-for="i in 8" :key="i" /></div>
          <img data-travel="32" src="/assets/training/props/pencil.webp" width="448" height="448" alt="" loading="lazy">
        </div>
      </header>
      <FaqAccordion :items="localizedFaqs" id-prefix="home-faq" @change="index => { if (index >= 0) page = index }" />
    </div>
  </section>
</template>

<style scoped>
#faq {
  padding-block: clamp(52px, 6vw, 96px);
  overflow: clip;
  background: #e8e7df;
  color: var(--liftag-ink);
  --liftag-rule: #11191c45;
}
.container {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  align-items: start;
  gap: clamp(32px, 5vw, 86px);
}
header {
  position: sticky;
  top: calc(var(--liftag-nav-h) + 32px);
}
h2 {
  font-size: clamp(42px, 5.2vw, 80px);
  font-stretch: 68%;
}
/* Six short questions sit closer here than on the long-form FAQ pages, and the
   answer lines up with its question. */
.container :deep(.faq-q) { min-height: 60px; padding-block: clamp(14px, 1.35vw, 20px); }
.container :deep(.faq-index) { width: 16px; }
.container :deep(.faq-a p) { padding-bottom: 22px; }
@media (max-width: 860px) {
  .container { grid-template-columns: minmax(0, 1fr); gap: 22px; }
  header { position: static; }
}
.container :deep(.faq-q), .container :deep(.faq-index) { color: var(--liftag-ink); }
.container :deep(.faq-q:focus-visible) { outline-color: var(--liftag-ink); }
.container :deep(.faq-q:is(:hover, :focus-visible) .faq-q-text) { text-decoration: underline; text-underline-offset: .2em; }
.container :deep(.faq-a p) { color: #333a39; }
.container :deep(.faq-plus) { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; color: var(--liftag-ink); }
.container :deep(.is-open .faq-plus) { background: var(--liftag-primary); }
.container :deep(.is-open .faq-q-text) { font-weight: 720; }
.notes {
  position: relative;
  width: min(73%, 300px);
  aspect-ratio: 1.33;
  margin: clamp(42px, 4vw, 64px) 0 20px 4%;
  background: #c4c6bc;
  border-radius: 6% 6% 5% 5%;
  box-shadow: 0 2px #f4f3ea, 0 4px #a4a79b, 0 7px #faf9ef, 0 12px #1a1e1e, 3px 24px 24px #19171342;
  rotate: -7deg;
  container-type: inline-size;
}
.sheet {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: baseline;
  padding: 21% 0 0 14%;
  border-radius: inherit;
  background: repeating-linear-gradient(#fbfaf1 0 calc(10cqi - 1px), #cdd8dd calc(10cqi - 1px) 10cqi);
}
.sheet span { font-size: 41cqi; font-stretch: 76%; }
.sheet b { margin-left: 12%; font: 700 8cqi var(--liftag-font-headline); }
.sheet svg { position: absolute; width: 68%; left: 1%; top: 22%; fill: none; stroke: #f2441c; stroke-width: 5; stroke-linecap: round; }
.binding { position: absolute; inset: -5% 8% auto; display: flex; justify-content: space-between; }
.binding i { width: 4.5cqi; height: 10cqi; background: linear-gradient(90deg, #343a40, #eef2ef 35%, #4f5557 67%, #171a1b); border-radius: 9px; box-shadow: 0 3px 0 1px #151b1c; }
.notes img { position: absolute; width: 100%; height: auto; top: -9%; left: 50%; transform: rotate(4deg); filter: drop-shadow(4px 11px 5px #13191356); }
@media (max-width: 860px) {
  header { display: flex; align-items: center; gap: 5%; }
  h2 { font-size: clamp(39px, 10.2vw, 68px); flex: 1; }
  .notes { width: 23%; max-width: 140px; margin: 0 10% 6% 0; box-shadow: 0 2px #f4f3ea, 0 4px #1a1e1e, 2px 8px 11px #19171333; }
}
@media (prefers-reduced-motion: no-preference) {
  .sheet { transform-origin: 50% 0; animation: turn-page .48s var(--ease-out-quint); }
  .sheet path { stroke-dasharray: 1; animation: circle .48s .24s both; }
}
@keyframes turn-page { from { transform: perspective(620px) rotateX(68deg); } }
@keyframes circle { from { stroke-dashoffset: 1; } }
</style>
