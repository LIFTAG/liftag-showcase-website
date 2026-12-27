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
        <h1 class="dv-heading">{{ copy.heading }}</h1>
        <p class="dv-body">{{ copy.intro }}</p>
        <div class="api-actions">
          <a class="dv-button" href="#sandbox">{{ text('tryApi') }} <DevArrow /></a>
          <a class="dv-link" :href="devSandboxOpenApiPath" download="liftag-dev-gym-api.json">
            OpenAPI
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor"
              stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4" />
            </svg>
          </a>
        </div>
      </div>
      <figure>
        <img src="/images/dev/club-entry-detail.webp" fetchpriority="high" width="1274" height="1000" alt="" />
        <figcaption>{{ text('apiConcept') }}</figcaption>
      </figure>
    </div>

    <DevApiSandbox />

    <section class="dv-section dv-container api-options" aria-labelledby="connections-title">
      <p class="dv-eyebrow">{{ text('apiPilot') }}</p>
      <h2 id="connections-title" class="dv-heading">{{ copy.pilot }}</h2>
      <ol>
        <li v-for="(area, i) of copy.areas" :key="area.title">
          <span aria-hidden="true">0{{ i + 1 }}</span>
          <h3>{{ area.title }}</h3>
          <p class="dv-body">{{ area.body }}</p>
        </li>
      </ol>
      <div class="api-project">
        <p class="dv-body">{{ copy.requirements }}</p>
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
.api-top {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.14fr);
  align-items: center;
  gap: 5%;
  padding-block: clamp(52px, 5.3vw, 106px);
}
.api-top h1 { font-size: clamp(3.3rem, 6.7vw, 7.8rem); max-width: 7em; line-height: 1.01; }
.api-top h1:lang(sk) { font-size: clamp(3rem, 6.14vw, 7.15rem); line-height: 1.06; }
.api-top .dv-body {
  margin-top: clamp(20px, 2vw, 34px);
  max-width: 44ch;
  font-size: clamp(1.05rem, 1.38vw, 1.39rem);
  line-height: 1.52;
  text-wrap: pretty;
}
.api-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 12px clamp(20px, 2vw, 38px); }
.api-top .api-actions { margin-top: clamp(26px, 2.45vw, 44px); }
.api-actions .dv-link { color: var(--dv-fg); }
.api-top figure { isolation: isolate; position: relative; }
.api-top img { width: 100%; aspect-ratio: 1.274; height: auto; object-fit: contain; }
.api-top figcaption {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 16px;
  margin-top: 10px;
  color: var(--dv-muted);
  font: 450 .72rem/1.5 var(--liftag-font-mono);
  letter-spacing: .01em;
}
.api-top figcaption::before { content: ''; height: 1px; background: var(--dv-line); flex: 1; }
.api-options h2 { font-size: clamp(2.35rem, 4.65vw, 5.1rem); }
.api-options ol { padding: 0; margin-block: clamp(36px, 4.4vw, 76px); list-style: none; }
.api-options li {
  border-top: 1px solid var(--dv-line);
  padding-block: clamp(24px, 2.65vw, 50px);
  display: grid;
  grid-template-columns: 6% 37% minmax(0, 1fr);
  gap: 3%;
  align-items: baseline;
}
.api-options li:last-child { border-bottom: 1px solid var(--dv-line); }
.api-options li span { color: var(--dv-accent); font: 500 .81rem var(--liftag-font-mono); }
.api-options h3 { font: 560 clamp(1.5rem, 2.18vw, 2.65rem)/1.14 var(--dv-display); letter-spacing: -.042em; }
.api-options .dv-body { text-wrap: pretty; }
.api-project { display: flex; gap: 24px 5%; align-items: center; justify-content: space-between; flex-wrap: wrap; }
.api-project p { max-width: 49ch; color: var(--dv-fg); }
@media (max-width: 880px) {
  .api-top { grid-template-columns: minmax(0, 1fr); gap: 32px; padding-block: 48px 36px; }
  .api-top h1 { font-size: clamp(2.7rem, 13.9vw, 6rem); }
  .api-top h1:lang(sk) { font-size: clamp(2.5rem, 13.1vw, 5.8rem); }
  .api-top .dv-body { max-width: 48ch; }
  .api-top figure { width: min(100%, 560px); justify-self: center; }
  .api-actions { gap: 12px 20px; }
  .api-actions .dv-button { padding-inline: 18px; font-size: .925rem; gap: 12px; }
  .api-top figcaption { font-size: .65rem; }
  .api-options li { grid-template-columns: 28px minmax(0, 1fr); gap: 12px; }
  .api-options li p { grid-column: 2; }
}
@media (max-width: 390px) {
  .api-top .api-actions { column-gap: 14px; }
  .api-top .dv-link { font-size: .89rem; gap: 6px; }
}
</style>
