<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'
const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const localizedFaqs = computed(() => (tm('marketing.faqItems') as Array<{ question: string, answer: string }>).map(item => ({ question: rt(item.question), answer: rt(item.answer) })))
</script>

<template>
  <section id="faq" aria-labelledby="home-faq-title">
    <div class="container">
      <h2 id="home-faq-title" class="display">{{ t('marketing.faq.title') }}</h2>
      <FaqAccordion :items="localizedFaqs" id-prefix="home-faq" />
    </div>
  </section>
</template>

<style scoped>
#faq {
  padding-block: clamp(52px, 6vw, 96px);
  background: var(--liftag-ink);
  border-top: 1px solid var(--liftag-rule);
}
.container {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  align-items: start;
  gap: clamp(32px, 5vw, 86px);
}
h2 {
  position: sticky;
  top: calc(var(--liftag-nav-h) + 32px);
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
  h2 { position: static; }
}
</style>
