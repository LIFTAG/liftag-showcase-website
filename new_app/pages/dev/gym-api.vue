<script setup lang="ts">
import { devApi } from '~/content/dev/api'
import { devSandboxOpenApiPath } from '~/utils/devSandbox'

definePageMeta({ layout: 'dev', key: 'liftag-dev-api' })

const { locale } = useSiteLocale()
const { service } = useDevLinks()
const copy = computed(() => devApi[locale.value])
const text = useDevText()
useLiftagDevSeo(() => ({ ...copy.value, api: true }))
</script>

<template>
  <div>
    <div class="dv-container api-top">
      <div>
        <p class="dv-eyebrow">LIFTAG Dev · {{ text('api') }}</p>
        <h1 class="dv-heading">{{ copy.heading.split('. ')[0] + '. ' }}<br /><em>{{ copy.heading.split('. ')[1] }}</em></h1>
        <p class="dv-body">{{ copy.intro }}</p>
        <div class="api-actions">
          <a class="dv-button" href="#sandbox">{{ text('tryApi') }} <DevArrow /></a>
          <a class="dv-link" :href="devSandboxOpenApiPath" download="liftag-dev-gym-api.json">OpenAPI <DevArrow /></a>
        </div>
      </div>
      <figure>
        <img src="/images/dev/club-entry.webp" fetchpriority="high" width="1440" height="960" alt="" />
        <figcaption>{{ text('apiConcept') }}</figcaption>
      </figure>
    </div>

    <DevApiSandbox />

    <section class="dv-section dv-container api-options" aria-labelledby="connections-title">
      <div>
        <p class="dv-eyebrow">{{ text('apiPilot') }}</p>
        <h2 id="connections-title" class="dv-heading">{{ text('apiBuild') }}</h2>
      </div>
      <div class="api-areas">
        <div v-for="(area, i) of copy.areas" :key="area.title">
          <h3><span aria-hidden="true">0{{ i + 1 }}</span>{{ area.title }}</h3>
          <p class="dv-body">{{ area.body }}</p>
        </div>
        <div class="api-actions">
          <a class="dv-button" :href="service('#brief', 'sync')">{{ text('apiAsk') }} <DevArrow /></a>
          <a class="dv-link" :href="service('#brief', 'access')">{{ text('apiAccess') }} <DevArrow /></a>
        </div>
      </div>
    </section>
    <DevFaq :items="copy.faq" />
  </div>
</template>

<style scoped>
.api-top, .api-options { display: grid; grid-template-columns: 1fr 1.05fr; gap: 7%; }
.api-top { align-items: center; padding-block: clamp(44px, 5.7vw, 108px); }
.api-top h1 { font-size: clamp(4.5rem, 7.7vw, 9.5rem); line-height: 1.02; }
.api-top h1 em { display: inline-block; transform: skewX(-9deg); transform-origin: left bottom; }
.api-top .dv-body { margin-top: 26px; font-size: clamp(1.09rem, 1.4vw, 1.45rem); line-height: 1.5; text-wrap: pretty; }
.api-actions { margin-top: 32px; display: flex; flex-wrap: wrap; align-items: center; gap: 12px 28px; }
.api-top .dv-link { color: var(--dv-fg); }
.api-top .dv-link svg { transform: rotate(90deg); }
.api-top figure { position: relative; overflow: hidden; border-radius: 6px; background: var(--dv-panel); }
.api-top img { width: 100%; aspect-ratio: 1.17; height: auto; object-fit: cover; object-position: 45% 65%; }
.api-top figcaption {
  position: absolute;
  inset: auto 0 0;
  background: linear-gradient(transparent, rgb(5 6 6 / .85));
  text-transform: uppercase;
  font: 520 .7rem/1.5 var(--liftag-font-mono);
  letter-spacing: .07em;
  padding: 44px 24px 20px;
}
.api-areas > div:not(.api-actions) { padding-block: 26px; border-top: 1px solid var(--dv-line); }
.api-areas h3 { font-weight: 580; font-size: clamp(1.55rem, 2.45vw, 2.6rem); letter-spacing: -.05em; margin-bottom: 12px; }
.api-areas h3 span { color: var(--dv-accent); font: 550 .84rem var(--liftag-font-mono); vertical-align: middle; margin-right: 20px; letter-spacing: 0; }
@media (max-width: 930px) {
  .api-top, .api-options { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  .api-top h1 { font-size: clamp(3.75rem, 13.8vw, 6.5rem); }
  .api-top .dv-body { max-width: 42ch; }
  .api-top img { aspect-ratio: 1.8; }
  .api-top figcaption { font-size: .62rem; padding: 38px 16px 14px; }
  .api-actions { gap: 10px 20px; margin-top: 24px; }
  .api-top .dv-button { padding-inline: 18px; font-size: .92rem; gap: 10px; }
}
@media (prefers-reduced-motion: no-preference) {
  .api-top img { animation: api-in .85s var(--ease-out-quint); }
}
@keyframes api-in { from { transform: scale(1.05); opacity: .65; } }
</style>
