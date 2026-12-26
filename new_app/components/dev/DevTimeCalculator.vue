<script setup lang="ts">
const text = useDevText()
const { locale } = useSiteLocale()
const ready = shallowRef(false)
onMounted(() => { ready.value = true })
const measures = [
  { key: 'guideMinutes', min: 1, max: 240, step: 1, unit: ' min' },
  { key: 'guideDays', min: 1, max: 31, step: 1, unit: '' },
  { key: 'guideClubs', min: 1, max: 50, step: 1, unit: '' },
] as const
const values = reactive({ guideMinutes: 15, guideDays: 26, guideClubs: 2 })
const hours = computed(() => {
  const count = values.guideMinutes * values.guideDays * values.guideClubs / 60
  return new Intl.NumberFormat(locale.value, { maximumFractionDigits: count < 1 ? 2 : 1 }).format(count)
})
</script>

<template>
  <section id="time" aria-labelledby="calc-title" class="dv-calc">
    <h2 id="calc-title">{{ text('guideCost') }}</h2>
    <p class="dv-body">{{ text('guideExplain') }}</p>
    <div class="dv-ranges">
      <label v-for="item in measures" :key="item.key">
        <span>{{ text(item.key) }}</span>
        <strong aria-hidden="true">{{ values[item.key] }}{{ item.unit }}</strong>
        <input v-model.number="values[item.key]" type="range" :disabled="!ready" :min="item.min" :max="item.max" :step="item.step"
          :aria-label="text(item.key)" :aria-valuetext="values[item.key] + item.unit" />
      </label>
    </div>
    <output><strong>{{ hours }}</strong> {{ text('guideHours') }}</output>
    <p class="dv-formula">{{ text('guideFormula') }}</p>
    <p class="dv-body">{{ text('guideLimit') }}</p>
  </section>
</template>

<style scoped>
.dv-calc {
  color: var(--dv-fg);
  background: var(--dv-panel);
  padding: clamp(24px, 4vw, 58px);
  border-radius: 6px;
  margin-top: 40px;
  scroll-margin-top: 22px;
}
.dv-calc h2 { font-size: clamp(1.7rem, 3.2vw, 3.2rem); letter-spacing: -.05em; font-weight: 580; }
.dv-calc p { margin-top: 16px; }
.dv-ranges { margin-block: 36px 20px; }
.dv-ranges label {
  display: grid;
  align-items: center;
  font-size: 1rem;
  grid-template-columns: 1fr auto;
  column-gap: 10px;
  margin-top: 14px;
}
.dv-ranges strong { font-family: var(--liftag-font-mono); color: var(--dv-accent); font-size: .88rem; }
.dv-ranges input {
  grid-column: 1 / -1;
  width: 100%;
  margin: 0;
  height: 44px;
  cursor: pointer;
  accent-color: var(--dv-accent);
  color-scheme: dark;
}
output { display: flex; align-items: baseline; flex-wrap: wrap; column-gap: .6em; padding-top: 28px; border-top: 1px solid var(--dv-line); font-weight: 550; font-size: 1.15rem; }
output strong { font: 700 clamp(3rem, 6vw, 5rem)/1.15 var(--dv-display); color: var(--dv-accent); }
.dv-formula { font: 500 .78rem/1.5 var(--liftag-font-mono); }
@media print {
  .dv-calc { margin: 0; padding: 0; }
  .dv-ranges input { display: none; }
  .dv-ranges { margin: 12px 0; }
  .dv-ranges label { margin-top: 3px; }
  output { padding-top: 8px; }
  output strong { font-size: 21pt; }
}
</style>
