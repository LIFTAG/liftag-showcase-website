<script setup lang="ts">
import { en, sk } from '~/i18n/messages/marketing'

const { t, tm, rt } = useI18n({ useScope: 'local', messages: { en, sk } })
const milestones = computed(() => (tm('marketing.roadmap.items') as typeof en.marketing.roadmap.items)
  .map(item => ({
    title: rt(item.title),
    version: rt(item.version),
    features: item.branches.map(feature => rt(feature)),
  })))
</script>

<template>
  <section id="roadmap" aria-labelledby="roadmap-title">
    <div class="container">
      <header>
        <h2 class="display" id="roadmap-title">{{ t('marketing.roadmap.title') }}</h2>
        <p>{{ t('marketing.roadmap.lead') }}</p>
      </header>
      <ol class="stack">
        <li v-for="(item, i) of milestones" :key="item.version" :aria-current="i === 0 ? 'step' : undefined">
          <div class="plate">
            <span class="bore" aria-hidden="true" />
            <span>{{ item.version }}</span>
          </div>
          <div class="milestone">
            <h3>{{ item.title }}</h3>
            <p>{{ item.features.join(' · ') }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
#roadmap {
  border-top: 1px solid var(--liftag-rule);
  padding-block: clamp(64px, 8vw, 124px);
  background: oklch(20% 0.008 210);
}
.container {
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 7fr);
  align-items: start;
  gap: clamp(32px, 5vw, 86px);
}
h2 {
  font-size: clamp(42px, 5.2vw, 80px);
  font-stretch: 68%;
}
p {
  margin: 0;
  color: var(--liftag-fg-mid);
  font-size: clamp(16px, 1.17vw, 18px);
  line-height: 1.5;
  text-wrap: pretty;
}
header p {
  margin-top: 20px;
  max-width: 32ch;
  font-size: clamp(18px, 1.4vw, 22px);
}
.stack {
  --slot: clamp(78px, 9.5vw, 136px);
  position: relative;
  padding: 18px 0;
  margin: 0;
  list-style: none;
  isolation: isolate;
}
/* Two steel guides run through all four plates. The pin marks the live release. */
.stack::before, .stack::after {
  content: '';
  position: absolute;
  z-index: -1;
  inset-block: 0;
  width: 10px;
  border-radius: 2px;
  background: linear-gradient(90deg, #454a4b, #bfc9c9 20%, #7a8181 48%, #3b4141 84%, #797f80);
  box-shadow: inset 0 1px 1px #ccd4d4, inset 0 -3px 4px #1a1e20;
}
.stack::before { left: 12px; }
.stack::after { left: calc(var(--slot) - 22px); }
li {
  display: grid;
  grid-template-columns: var(--slot) 1fr;
  gap: clamp(20px, 3vw, 48px);
  align-items: stretch;
}
li + li { margin-top: 4px; }
.plate {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12%;
  font: 600 clamp(14px, 1.28vw, 19px)/1 var(--liftag-font-mono);
  color: var(--liftag-fg-tertiary);
  background: linear-gradient(175deg, #383e40, #252a2c 34%, #191d1e);
  border-radius: 9px;
  box-shadow: inset 0 2px 1px #505657, inset 0 -4px 2px #101213, 0 2px 3px #0e1011;
}
.bore {
  width: 23%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #101213;
  box-shadow: inset 1px 3px 4px #080a0b, 0 1px 1px #555c5e;
}
[aria-current] .plate { color: var(--liftag-primary); }
[aria-current] .bore {
  background: var(--liftag-primary);
  transform: scale(1.38);
  box-shadow: inset 0 2px 2px #f4ffc5, inset 0 -4px 2px #7f9e00, 0 5px 7px #101213;
}
.milestone {
  align-self: center;
  padding-block: 18px;
}
li + li .milestone { border-top: 1px solid var(--liftag-rule); }
h3 {
  font: 600 clamp(21px, 1.9vw, 30px)/1.14 var(--liftag-font-body);
  letter-spacing: -.035em;
  margin: 0 0 7px;
  text-wrap: balance;
}
@media (max-width: 860px) {
  .container { grid-template-columns: minmax(0, 1fr); gap: 22px; }
  header p { max-width: 44ch; margin-top: 12px; }
}
@media (max-width: 540px) {
  .stack { --slot: 60px; }
  .plate { flex-direction: column; gap: 10px; }
  .bore { width: 18px; }
  .milestone { padding-block: 14px; }
}
</style>
