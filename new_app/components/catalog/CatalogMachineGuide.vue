<script setup lang="ts">
import type { MachineDetailGuide } from '~/utils/guideData'
import { catalogChrome } from '~/utils/catalogCopy'

const props = defineProps<{ guide: MachineDetailGuide, name: string }>()
const { locale, href } = useSiteLocale()
const chrome = computed(() => catalogChrome(locale.value))
const heading = computed(() => chrome.value.machineGuideHeading(props.name))
</script>

<template>
  <section class="container machine-guide" aria-labelledby="machine-guide-title">
    <h2 id="machine-guide-title">{{ heading }}</h2>
    <div class="machine-guide-grid">
      <div>
        <h3>{{ chrome.machineGuideSetup }}</h3>
        <ol>
          <li v-for="step in guide.setup" :key="step">{{ step }}</li>
        </ol>
      </div>
      <div>
        <h3>{{ chrome.machineGuideMistake }}</h3>
        <p>{{ guide.mistake }}</p>
        <h3>{{ chrome.machineGuideSpot }}</h3>
        <p>{{ guide.spot }}</p>
        <template v-if="guide.alsoCalled.length">
          <h3>{{ chrome.machineGuideAlso }}</h3>
          <p>{{ guide.alsoCalled.join(', ') }}</p>
        </template>
      </div>
    </div>
    <p class="machine-guide-links">
      <a :href="href(guide.partPath)">{{ guide.partLabel }}</a>
      <a :href="href('/tools/starting-weight-calculator')">{{ chrome.machineGuideWeight }}</a>
      <a :href="href('/workout-plans/full-body-machine-workout')">{{ chrome.machineGuidePlan }}</a>
    </p>
  </section>
</template>

<style scoped>
.machine-guide { margin-top: 74px; }
.machine-guide h2 {
  margin: 0 0 24px;
  font-family: var(--liftag-font-headline);
  font-size: clamp(24px, 3vw, 34px);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-wrap: balance;
}
.machine-guide-grid {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 24px 44px;
  padding-top: 24px;
  border-top: 1px solid var(--liftag-border-strong);
}
.machine-guide h3 {
  margin: 0 0 8px;
  font-family: var(--liftag-font-body);
  font-size: 15px;
  font-weight: 600;
}
.machine-guide p,
.machine-guide li {
  max-width: 62ch;
  color: var(--liftag-fg-mid);
  font-size: 16px;
  line-height: 1.65;
}
.machine-guide p { margin: 0 0 22px; }
.machine-guide ol { margin: 0; padding-left: 20px; }
.machine-guide li { margin-bottom: 8px; }
.machine-guide-links {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 28px;
  max-width: none !important;
  margin: 12px 0 0 !important;
}
.machine-guide-links a {
  padding: 8px 0;
  color: var(--liftag-primary);
  font-size: 15px;
  text-decoration: underline;
  text-decoration-color: rgba(204, 255, 0, 0.4);
  text-underline-offset: 4px;
}
@media (max-width: 860px) {
  .machine-guide { margin-top: 44px; }
  .machine-guide-grid { grid-template-columns: minmax(0, 1fr); }
}
</style>
