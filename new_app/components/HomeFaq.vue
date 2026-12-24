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
  padding-block: clamp(64px, 8vw, 124px);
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
@media (max-width: 860px) {
  .container { grid-template-columns: minmax(0, 1fr); }
  h2 { position: static; }
}
</style>
