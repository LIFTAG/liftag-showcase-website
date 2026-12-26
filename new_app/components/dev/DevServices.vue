<script setup lang="ts">
import type { DevService } from '~/content/dev/service'
import { DEV_PROJECTS, type DevProject } from '~/utils/devBrief'

defineProps<{ items: DevService['services'] }>()
defineEmits<{ choose: [project: DevProject] }>()
const text = useDevText()
const { api } = useDevLinks()
const active = shallowRef(0)
</script>

<template>
  <section id="services" class="dv-section dv-build" aria-labelledby="services-title">
    <div class="dv-container">
      <div class="dv-build__head dv-reveal">
        <div>
          <p class="dv-eyebrow">{{ text('services') }}</p>
          <h2 id="services-title" class="dv-heading">{{ text('buildTitle') + ' ' }}<br />{{ text('buildEm') }}</h2>
        </div>
        <div class="dv-context">
          <p class="dv-body">{{ text('buildIntro') }}</p>
          <a class="dv-link" :href="api + '#sandbox'">{{ text('tryApi') }} <DevArrow /></a>
        </div>
      </div>
      <div class="dv-build__body">
        <div class="dv-services">
          <div v-for="(item, i) of items" :key="item.title" class="dv-service" :class="{ 'is-open': active === i }">
            <h3>
              <button type="button" :aria-expanded="active === i" :aria-disabled="active === i"
                :aria-controls="'service-' + i" @click="active = i">
                <span aria-hidden="true">0{{ i + 1 }}</span>{{ item.title }}
                <DevArrow />
              </button>
            </h3>
            <div v-show="active === i" :id="'service-' + i" class="dv-service__copy">
              <p class="dv-body">{{ item.body }}</p>
              <p>{{ item.example }}</p>
              <a class="dv-link" href="#brief" @click="$emit('choose', DEV_PROJECTS[i]!)">
                {{ text('include') }} <DevArrow />
              </a>
            </div>
          </div>
        </div>
        <DevClassDemo v-model:active="active" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-build__head, .dv-build__body { display: grid; grid-template-columns: 1fr 1.03fr; gap: 7%; }
.dv-build__head { margin-bottom: clamp(42px, 5vw, 88px); align-items: end; }
.dv-context p { max-width: 39ch; font-size: clamp(1.13rem, 1.6vw, 1.8rem); line-height: 1.48; margin-bottom: .4em; }
.dv-build__head h2 { font-size: clamp(3.2rem, 5.85vw, 7rem); }
.dv-build__body { align-items: center; }
.dv-services { border-top: 1px solid var(--dv-line); }
.dv-service { --index: clamp(38px, 4vw, 65px); border-bottom: 1px solid var(--dv-line); }
.dv-service button {
  width: 100%;
  border: none;
  padding: clamp(24px, 2.45vw, 43px) 0;
  display: grid;
  grid-template-columns: var(--index) 1fr auto;
  align-items: center;
  background: none;
  color: var(--dv-muted);
  font-size: clamp(1.45rem, 2.45vw, 2.9rem);
  font-weight: 565;
  line-height: 1.2;
  letter-spacing: -.055em;
  text-align: left;
  transition: color .18s ease-out;
}
.dv-service button span { font: 500 .81rem var(--liftag-font-mono); color: var(--dv-muted); letter-spacing: 0; }
.dv-service button .dv-arrow { width: .86em; height: .86em; transform: rotate(45deg); }
.dv-service.is-open button, .dv-service button:hover { color: var(--dv-fg); }
.dv-service.is-open button { cursor: default; }
.dv-service.is-open :is(button span, .dv-arrow) { color: var(--dv-accent); }
.dv-service.is-open button .dv-arrow { transform: none; }
.dv-service__copy { padding: 0 2% 26px var(--index); }
.dv-service__copy p + p { font-size: .99rem; line-height: 1.52; margin-top: 12px; }
.dv-service__copy a { margin-top: 12px; }
@media (max-width: 850px) {
  .dv-build__head, .dv-build__body { grid-template-columns: 1fr; gap: 28px; }
  .dv-build__head { margin-bottom: 32px; }
  .dv-build__head h2 { font-size: clamp(2.85rem, 10.4vw, 4.5rem); }
  .dv-service__copy { padding: 0 0 18px var(--index); }
  .dv-service button .dv-arrow { transform: rotate(0); }
  .dv-service.is-open button .dv-arrow { transform: rotate(90deg); }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-service .dv-arrow { transition: transform 230ms var(--ease-out-quart); }
  .dv-service__copy { animation: dv-open .26s var(--ease-out-quart); }
}
@keyframes dv-open { from { opacity: .3; transform: translateY(6px); } }
</style>
