<script setup lang="ts">
import { en, sk } from '~/i18n/messages/muscles'
import { muscleHubsForLocale } from '~/utils/muscles'

const { locale, href } = useSiteLocale()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const description = computed(() => t('indexDescription'))

useLiftagSeo(() => ({
  title: t('indexSeoTitle'),
  description: description.value,
  path: '/muscles',
}))

const { data: index } = await useCatalogIndex(locale)
const hubs = computed(() => muscleHubsForLocale(locale.value))

const counts = computed(() => {
  const map = new Map<string, number>()
  for (const exercise of index.value?.exercises ?? []) {
    for (const slug of new Set([exercise.primaryCategory, ...exercise.categories])) {
      if (!slug) continue
      map.set(slug, (map.get(slug) ?? 0) + 1)
    }
  }
  return map
})

// The catalog's own category photos, which highlight the muscle on the lifter.
const photos = computed(() => {
  const map = new Map<string, string>()
  for (const category of index.value?.categories ?? []) {
    if (category.imageUrl) map.set(category.slug, category.imageUrl)
  }
  return map
})

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagWebPage({
    path: href('/muscles'),
    name: t('indexWebPageName'),
    description: description.value,
    type: 'CollectionPage',
  }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: href('/') },
    { name: t('library'), path: href('/exercises') },
    { name: t('muscles'), path: href('/muscles') },
  ]),
  liftagItemList({
    name: t('indexWebPageName'),
    items: hubs.value.map(hub => ({
      name: hub.name,
      url: `https://liftag.fit${href(musclePath(hub.slug))}`,
    })),
  }),
])
</script>

<template>
  <div class="mu-index">
    <main>
      <header class="mu-hero container">
        <div>
          <p class="mu-eyebrow">{{ t('indexEyebrow') }}</p>
          <h1 class="display mu-title">{{ t('indexTitleLead') }}<span class="lime">{{ t('indexTitleLime') }}</span></h1>
        </div>
        <p class="mu-lead">{{ description }}</p>
      </header>

      <section class="container mu-grid" :aria-label="t('indexAria')">
        <NuxtLink
          v-for="(hub, position) in hubs"
          :key="hub.slug"
          :to="href(musclePath(hub.slug))"
          class="mu-plate"
        >
          <span class="mu-plate__media">
            <img
              v-if="photos.get(hub.slug)"
              :src="photos.get(hub.slug)"
              alt=""
              :loading="position < 2 ? 'eager' : 'lazy'"
              decoding="async"
            >
          </span>
          <h2 class="display mu-plate__title">{{ hub.headline }}</h2>
          <p class="mu-plate__meta">
            <span>{{ hub.name }}</span>
            <template v-if="index">
              <span aria-hidden="true">·</span>
              <span>{{ t('indexCount', { count: counts.get(hub.slug) ?? 0 }) }}</span>
            </template>
          </p>
          <p class="mu-plate__intro">{{ hub.intro }}</p>
        </NuxtLink>
      </section>
    </main>
  </div>
</template>

<style scoped>
.mu-index {
  --dim: color-mix(in oklab, var(--liftag-chalk) 70%, transparent);
  /* SiteNav's resting height. Static on purpose: --liftag-nav-h is measured,
     and padding must not move when it is published. */
  --nav-clear: calc(73px + var(--liftag-safe-top));
  min-height: var(--liftag-stable-vh);
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}

.mu-hero {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 24px 48px;
  align-items: end;
  padding-top: calc(var(--nav-clear) + clamp(32px, 4.4vw, 64px));
  padding-bottom: 40px;
}

.mu-eyebrow {
  margin: 0 0 14px;
  color: var(--dim);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.mu-title {
  max-width: 11ch;
  font-size: clamp(56px, 7vw, 100px);
}

.mu-lead {
  max-width: 52ch;
  margin: 0;
  font-size: 18px;
  line-height: 1.55;
}

/* Thirteen muscles set as rows of 2, 3, 3, 3 and 2: the first and last pairs
   run larger, and no row ends short. */
.mu-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 56px 20px;
  padding-bottom: 96px;
}

.mu-plate {
  display: flex;
  flex-direction: column;
  grid-column: span 2;
  min-width: 0;
  color: inherit;
  text-decoration: none;
}

.mu-plate:nth-child(-n + 2),
.mu-plate:nth-child(n + 12) {
  grid-column: span 3;
}

.mu-plate:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--liftag-primary);
  outline-offset: 6px;
}

.mu-plate__media {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 4px;
  background: #000;
}

.mu-plate:nth-child(-n + 2) .mu-plate__media,
.mu-plate:nth-child(n + 12) .mu-plate__media {
  aspect-ratio: 16 / 10;
}

.mu-plate__media::after {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  height: 4px;
  background: var(--liftag-primary);
  content: '';
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 260ms cubic-bezier(0.16, 1, 0.3, 1);
}

.mu-plate__media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
}

.mu-plate:focus-visible .mu-plate__media::after {
  transform: scaleX(1);
}

/* Touch browsers hold :hover after a tap. */
@media (hover: hover) {
  .mu-plate:hover .mu-plate__media::after {
    transform: scaleX(1);
  }

  .mu-plate:hover .mu-plate__media img {
    transform: scale(1.03);
  }
}

.mu-plate__title {
  margin-top: 18px;
  font-size: clamp(30px, 3vw, 42px);
}

.mu-plate:nth-child(-n + 2) .mu-plate__title,
.mu-plate:nth-child(n + 12) .mu-plate__title {
  font-size: clamp(36px, 4.2vw, 58px);
}

.mu-plate__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0 6px;
  margin: 8px 0 0;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.5;
}

.mu-plate__intro {
  max-width: 58ch;
  margin: 8px 0 0;
  color: var(--dim);
  font-size: 16px;
  line-height: 1.55;
}

@media (max-width: 900px) {
  .mu-hero {
    grid-template-columns: minmax(0, 1fr);
  }

  .mu-grid {
    gap: 44px 20px;
  }

  .mu-plate {
    grid-column: span 3;
  }

  /* Two per row leaves the thirteenth alone, so the opener takes a full row. */
  .mu-plate:first-child {
    grid-column: 1 / -1;
  }
}

@media (max-width: 620px) {
  .mu-hero {
    gap: 14px;
    padding-top: calc(var(--nav-clear) + 20px);
    padding-bottom: 24px;
  }

  .mu-eyebrow {
    margin-bottom: 10px;
    font-size: 13px;
  }

  .mu-title {
    font-size: clamp(44px, 14vw, 72px);
  }

  .mu-lead {
    font-size: 16px;
  }

  .mu-grid {
    display: block;
    padding-bottom: 48px;
  }

  /* On a phone the plates become index rows, so all thirteen muscles stay a
     short scroll apart. */
  .mu-plate {
    display: grid;
    grid-template-columns: 124px minmax(0, 1fr);
    grid-template-rows: auto 1fr;
    column-gap: 16px;
    padding: 18px 0;
    border-top: 1px solid var(--liftag-rule);
  }

  .mu-plate__media,
  .mu-plate:nth-child(-n + 2) .mu-plate__media,
  .mu-plate:nth-child(n + 12) .mu-plate__media {
    grid-row: 1 / 3;
    align-self: start;
    aspect-ratio: 1;
  }

  .mu-plate__title,
  .mu-plate:nth-child(-n + 2) .mu-plate__title,
  .mu-plate:nth-child(n + 12) .mu-plate__title {
    align-self: end;
    margin-top: 0;
    font-size: clamp(26px, 8vw, 34px);
  }

  .mu-plate__meta {
    align-content: start;
    margin-top: 6px;
    font-size: 14px;
  }

  .mu-plate__intro {
    grid-column: 1 / -1;
    margin-top: 12px;
    font-size: 15px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .mu-plate__media::after,
  .mu-plate__media img {
    transition: none;
  }

  .mu-plate:hover .mu-plate__media img {
    transform: none;
  }
}
</style>
