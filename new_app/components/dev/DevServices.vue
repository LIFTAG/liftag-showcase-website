<script setup lang="ts">
import type { DevService } from '~/content/dev/service'
import type { DevClub } from '~/composables/useDevClub'
import { DEV_PROJECTS, type DevProject } from '~/utils/devBrief'

defineProps<{ items: DevService['services'], club: DevClub }>()
defineEmits<{ choose: [project: DevProject] }>()
const active = defineModel<number>('active', { required: true })
const text = useDevText()
const ready = useDevReady()
const { api } = useDevLinks()
const photos = ['studio', 'desk', 'floor', 'entry'] as const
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
      <div class="dv-switches" role="group" :aria-label="text('shift')">
        <button v-for="(item, i) of items" :key="i" type="button" :aria-pressed="active === i"
          aria-controls="club-example" :disabled="!ready" @click="active = i">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <g v-if="i === 0"><rect x="5.6" y="2" width="12.8" height="20" rx="3"/><path d="M10 5h4m-3 14h2"/></g>
            <g v-else-if="i === 1"><rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M8 4v16m0-10h13"/></g>
            <g v-else-if="i === 2"><path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/></g>
            <g v-else><rect x="2.5" y="4" width="4.5" height="16" rx="1"/><rect x="17" y="4" width="4.5" height="16" rx="1"/><path d="M7 10h10M7 16h10m-5-6v6"/></g>
          </svg>
          {{ item.title }}
        </button>
      </div>
      <div id="club-example" class="dv-stage">
        <div class="dv-service">
          <img v-for="(photo, i) in photos" :key="photo" :class="{ 'is-on': i === active }"
            :src="'/images/dev/club-' + photo + '-detail.webp'" loading="lazy"
            :fetchpriority="i === active ? 'auto' : 'low'" width="1360" height="1068" alt="" />
          <div class="dv-service__copy">
            <div v-for="(item, i) in items" v-show="active === i" :key="item.title">
              <h3>{{ item.title }}</h3>
              <p>{{ item.body }}</p>
              <a class="dv-link" href="#brief" @click="$emit('choose', DEV_PROJECTS[i]!)">
                {{ text('include') }} <DevArrow />
              </a>
            </div>
          </div>
        </div>
        <DevClassDemo v-model:active="active" :club="club" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.dv-build { background: oklch(13% .005 144); }
.dv-build__head {
  display: grid;
  grid-template-columns: 1.28fr 1fr;
  gap: 7%;
  align-items: end;
  margin-bottom: clamp(45px, 4vw, 72px);
}
.dv-context p { max-width: 41ch; font-size: clamp(1.05rem, 1.36vw, 1.43rem); }
.dv-context a { margin-top: 9px; }
.dv-switches {
  display: grid;
  grid-template-columns: 1fr 1.16fr 1fr 1fr;
  border-bottom: 1px solid var(--dv-line);
  margin-bottom: 26px;
}
.dv-switches button {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: clamp(9px, 1vw, 16px);
  border: none;
  background: none;
  padding: 18px 4px 21px;
  color: var(--dv-muted);
  font: 520 clamp(.95rem, 1.34vw, 1.39rem)/1.3 var(--dv-display);
  letter-spacing: -.032em;
}
.dv-switches button::after {
  content: '';
  position: absolute;
  height: 2px;
  inset: auto 0 -1px;
  background: var(--dv-accent);
  transform: scaleX(.73);
  opacity: 0;
}
.dv-switches button[aria-pressed=true] { color: var(--dv-fg); }
.dv-switches button[aria-pressed=true] svg { color: var(--dv-accent); }
.dv-switches button[aria-pressed=true]::after { opacity: 1; transform: scaleX(1); }
.dv-switches svg { flex: none; }
.dv-stage { scroll-margin-top: 114px; display: grid; grid-template-columns: 1.28fr 1fr; overflow: clip; border: 1px solid var(--dv-line); border-radius: 16px; }
.dv-service {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: end;
  background: oklch(12% .008 144);
}
.dv-service img {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
}
.dv-service .is-on { opacity: 1; }
.dv-service::after {
  content: '';
  position: absolute;
  z-index: -1;
  inset: 0;
  background: linear-gradient(0deg, rgb(5 8 7 / .99) 2%, rgb(5 8 7 / .91) 27%, rgb(5 8 7 / .26) 62%, transparent 89%);
}
.dv-service__copy { width: 100%; padding: 160px clamp(27px, 3.3vw, 58px) clamp(22px, 2.45vw, 40px); }
.dv-service__copy h3 { font: 550 clamp(1.8rem, 2.7vw, 3.15rem)/1.15 var(--dv-display); letter-spacing: -.052em; }
.dv-service__copy p { font-size: clamp(.97rem, 1.12vw, 1.17rem); color: oklch(90.5% .006 144); line-height: 1.52; max-width: 48ch; margin-top: 13px; }
.dv-service__copy a { margin-top: 13px; }
@media (hover: hover) and (pointer: fine) {
  .dv-switches button:hover { color: var(--dv-fg); }
}
@media (max-width: 1050px) {
  .dv-stage { grid-template-columns: 1fr 1fr; }
  .dv-switches button { font-size: .92rem; }
}
@media (max-width: 850px) {
  .dv-build__head { grid-template-columns: 1fr; gap: 20px; margin-bottom: 21px; }
  .dv-context p { max-width: 58ch; }
  .dv-stage { grid-template-columns: minmax(0, 1fr); scroll-margin-top: 4px; }
  .dv-switches { grid-template-columns: 1fr 1fr; gap: 7px; border: 0; margin-bottom: 16px; }
  .dv-switches button { font-size: clamp(.84rem, 2.6vw, 1.07rem); padding: 10px 12px; text-align: left; min-height: 51px; border-radius: 7px; justify-content: flex-start; background: var(--dv-panel); line-height: 1.18; }
  .dv-switches button[aria-pressed=true] { background: oklch(30% .042 119); }
  .dv-switches button::after { display: none; }
  .dv-switches svg { width: 18px; }
  .dv-service img { object-position: center 38%; }
  .dv-service__copy { padding: clamp(130px, 20vw, 190px) 24px 12px; }
  .dv-service::after { background: linear-gradient(0deg, rgb(5 8 7 / .98) 0%, rgb(5 8 7 / .88) 45%, transparent 93%); }
  .dv-service__copy h3 { font-size: 1.65rem; }
  .dv-service__copy p { font-size: .946rem; margin-top: 8px; }
  .dv-service__copy a { margin-top: 3px; font-size: .87rem; }
}
@media (max-width: 490px) {
  .dv-service__copy { padding-inline: 18px; }
  .dv-switches button { font-size: .8rem; }
}
@media (max-width: 375px) {
  .dv-switches svg { display: none; }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-switches button::after { transition: transform .24s var(--dv-ease), opacity .14s; }
  .dv-service img { transition: opacity .25s ease-out; }
  .dv-service__copy > div { animation: dv-open .22s var(--dv-ease); }
}
@keyframes dv-open { from { opacity: .46; transform: translateY(6px); } }
</style>
