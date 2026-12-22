<script setup lang="ts">
import {
  ATTRIBUTION_LICENCE_URL,
  PUBLIC_DOMAIN_LICENCE_URL,
  attributionModels,
  en,
  publicDomainModels,
  sk,
} from '~/content/company/credits'

const { locale, href } = useSiteLocale()
const copy = computed(() => locale.value === 'sk' ? sk : en)
const path = '/credits'

const groups = computed(() => [
  { ...copy.value.attribution, models: attributionModels, licenceUrl: ATTRIBUTION_LICENCE_URL },
  { ...copy.value.publicDomain, models: publicDomainModels, licenceUrl: PUBLIC_DOMAIN_LICENCE_URL },
])

useLiftagSeo(() => ({
  title: copy.value.seoTitle,
  description: copy.value.seoDescription,
  path,
}))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: copy.value.breadcrumbName, path: href(path) },
  ]),
])
</script>

<template>
  <div class="credits-page">
    <main>
      <header class="credits-hero container">
        <p class="protocol credits-eyebrow">{{ copy.eyebrow }}</p>
        <h1 class="display credits-title" v-html="copy.titleHtml"></h1>
        <p class="credits-lead">{{ copy.lead }}</p>
      </header>

      <div class="container credits-body">
        <section v-for="group in groups" :key="group.licenceUrl">
          <h2>{{ group.title }}</h2>
          <p>{{ group.body }} <a :href="group.licenceUrl" rel="license">{{ group.licence }}</a>.</p>
          <ul class="credits-list">
            <li v-for="model in group.models" :key="model.object">
              <span class="credits-object">{{ copy.objects[model.object] }}</span>
              <span class="credits-model">
                <a :href="model.url">{{ model.title }}</a>{{ copy.by }} <a :href="model.authorUrl">{{ model.author }}</a>
                <small v-if="copy.notes[model.object]">{{ copy.notes[model.object] }}</small>
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h2>{{ copy.changes.title }}</h2>
          <p>{{ copy.changes.body }}</p>
        </section>

        <section>
          <h2>{{ copy.contact.title }}</h2>
          <p>{{ copy.contact.body }} <a href="mailto:support@liftag.fit">support@liftag.fit</a></p>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped>
.credits-page {
  min-height: var(--liftag-stable-vh);
  background:
    radial-gradient(circle at 82% 18%, rgba(204, 255, 0, 0.09), transparent 34%),
    radial-gradient(circle at 18% 76%, rgba(255, 45, 85, 0.04), transparent 36%),
    #000;
  color: #fff;
}
.credits-hero { padding-block: 150px 60px; }
.credits-eyebrow { color: var(--liftag-primary); margin: 0 0 18px; }
.credits-title { max-width: 920px; font-size: clamp(48px, 7.4vw, 112px); }
.credits-lead {
  max-width: 760px; margin: 28px 0 0; color: rgba(255, 255, 255, 0.66);
  font-size: clamp(18px, 2vw, 23px); font-weight: 300; line-height: 1.55;
}
.credits-body { padding-block: 32px 80px; }
.credits-body section { max-width: 880px; padding: 36px 0; border-top: 1px solid rgba(255, 255, 255, 0.06); }
.credits-body h2 {
  margin: 0 0 18px; font-family: var(--liftag-font-headline);
  font-size: clamp(28px, 3.6vw, 44px); font-style: italic; text-transform: uppercase; line-height: 1;
}
.credits-body p { margin: 0; color: rgba(255, 255, 255, 0.74); font-size: 16.5px; font-weight: 300; line-height: 1.7; }
.credits-body a {
  color: var(--liftag-primary); text-decoration: underline;
  text-decoration-color: rgba(204, 255, 0, 0.4); text-underline-offset: 3px;
}
.credits-list { margin: 20px 0 0; padding: 0; list-style: none; }
.credits-list li {
  display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); gap: 4px 28px; align-items: baseline;
  padding: 15px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.credits-list li:last-child { border-bottom: 0; }
.credits-object { font-family: var(--liftag-font-headline); font-size: 19px; font-weight: 700; line-height: 1.3; }
.credits-model { color: rgba(255, 255, 255, 0.6); font-size: 15.5px; font-weight: 300; line-height: 1.6; overflow-wrap: anywhere; }
.credits-model small { display: block; margin-top: 4px; font-size: 13.5px; }
@media (max-width: 900px) { .credits-hero { padding-top: calc(120px + var(--liftag-safe-top)); } }
@media (max-width: 620px) {
  .credits-hero { padding-block: calc(108px + var(--liftag-safe-top)) 48px; }
  .credits-list li { grid-template-columns: minmax(0, 1fr); }
}
</style>
