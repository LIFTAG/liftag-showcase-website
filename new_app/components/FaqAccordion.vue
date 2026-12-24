<script setup lang="ts">
import { faqIndexLabel, faqPanelStyle, nextOpenFaq } from '~/utils/faqAccordion'

const props = withDefaults(defineProps<{
  items: { question: string, answer: string }[]
  idPrefix?: string
  initiallyOpen?: number
}>(), {
  idPrefix: 'faq',
  initiallyOpen: 0,
})

const emit = defineEmits<{ change: [index: number] }>()
const openFaq = ref(props.initiallyOpen)
const measured = ref(false)
const answerHeights = ref<number[]>(props.items.map(() => 0))
const innerRefs = ref<(HTMLElement | null)[]>([])

function toggleFaq(index: number) {
  openFaq.value = nextOpenFaq(openFaq.value, index)
  emit('change', openFaq.value)
}

function panelId(index: number) {
  return `${props.idPrefix}-panel-${index}`
}

function questionId(index: number) {
  return `${props.idPrefix}-q-${index}`
}

function setInnerRef(el: Element | null, index: number) {
  innerRefs.value[index] = el instanceof HTMLElement ? el : null
}

function measureAnswers() {
  innerRefs.value.forEach((el, index) => {
    if (!el) return
    answerHeights.value[index] = el.scrollHeight
  })
  measured.value = answerHeights.value.some(height => height > 0)
}

function panelStyle(index: number) {
  return faqPanelStyle(measured.value, openFaq.value === index, answerHeights.value[index] ?? 0)
}

onMounted(() => {
  nextTick(measureAnswers)
  window.addEventListener('resize', measureAnswers)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', measureAnswers)
})

watch(openFaq, () => {
  nextTick(measureAnswers)
})
</script>

<template>
  <div class="faq-accordion">
    <div
      v-for="(item, index) in items"
      :key="item.question"
      class="faq-item"
      :class="{ 'is-open': openFaq === index }"
    >
      <button
        :id="questionId(index)"
        type="button"
        class="faq-q"
        :aria-expanded="openFaq === index"
        :aria-controls="panelId(index)"
        @click="toggleFaq(index)"
      >
        <span class="faq-index" aria-hidden="true">{{ faqIndexLabel(index) }}</span>
        <span class="faq-q-text">{{ item.question }}</span>
        <span class="faq-plus" aria-hidden="true">+</span>
      </button>
      <div
        :id="panelId(index)"
        class="faq-a"
        role="region"
        :aria-labelledby="questionId(index)"
        :aria-hidden="openFaq !== index"
        :style="panelStyle(index)"
      >
        <div
          class="faq-a-inner"
          :ref="(el) => setInnerRef(el as Element | null, index)"
        >
          <p>{{ item.answer }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.faq-accordion {
  min-width: 0;
  border-top: 1px solid var(--liftag-rule);
}
.faq-item {
  border-bottom: 1px solid var(--liftag-rule);
}
.faq-q {
  display: flex;
  width: 100%;
  gap: clamp(14px, 1.8vw, 26px);
  align-items: center;
  text-align: left;
  min-height: 68px;
  padding: clamp(18px, 2vw, 28px) 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font: 550 clamp(17px, 1.55vw, 23px)/1.28 var(--liftag-font-body);
  color: var(--liftag-chalk);
  letter-spacing: -.025em;
  transition: color .25s;
}
.faq-q:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: 3px;
}
.faq-index {
  flex: none;
  color: var(--liftag-fg-tertiary);
  font: 500 13px/1 var(--liftag-font-mono);
}
.faq-q-text { flex: 1; text-wrap: pretty; }
.faq-plus {
  flex: none;
  font: 400 28px/1 var(--liftag-font-body);
  transition: transform .32s var(--ease-out-quint);
}
.is-open .faq-index, .is-open .faq-plus { color: var(--liftag-primary); }
.is-open .faq-plus { transform: rotate(45deg); }
.faq-a {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows .36s var(--ease-out-quint);
}
.is-open .faq-a { grid-template-rows: 1fr; }
.faq-a-inner { min-height: 0; overflow: hidden; }
.faq-a p {
  max-width: 64ch;
  margin: 0;
  padding: 0 24px 26px calc(16px + clamp(14px, 1.8vw, 26px));
  color: var(--liftag-fg-mid);
  font: 400 clamp(16px, 1.17vw, 18px)/1.55 var(--liftag-font-body);
  text-wrap: pretty;
}
@media (hover: hover) {
  .faq-q:hover { color: var(--liftag-primary); }
}
@media (prefers-reduced-motion: reduce) {
  .faq-q, .faq-a, .faq-plus { transition: none; }
}
</style>
