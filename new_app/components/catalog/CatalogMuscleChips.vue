<script setup lang="ts">
import type { CatalogCategoryRef } from '~/types/catalog'
import type { CatalogLocale } from '~/utils/catalogLocale'
import { catalogChrome } from '~/utils/catalogCopy'

/**
 * Muscles worked, as links. With a primary muscle the list doubles as the key
 * to the anatomy figure. Default links go to the muscle hub; SK pages pass toFor.
 */
const props = withDefaults(defineProps<{
  primary?: Pick<CatalogCategoryRef, 'slug' | 'name'> | null
  secondary?: Pick<CatalogCategoryRef, 'slug' | 'name'>[]
  ariaLabel?: string
  nameFor?: (slug: string, fallback: string) => string
  toFor?: (slug: string) => string
  locale?: CatalogLocale
}>(), { locale: 'en' })
const chrome = computed(() => catalogChrome(props.locale))

function chipName(slug: string, fallback: string): string {
  return props.nameFor?.(slug, fallback) ?? fallback
}

function chipTo(slug: string): string {
  return props.toFor?.(slug) ?? musclePath(slug)
}
</script>

<template>
  <ul
    class="muscle-chips"
    :class="{ 'has-primary': primary }"
    :aria-label="props.ariaLabel ?? chrome.musclesAria"
  >
    <li v-if="primary">
      <NuxtLink :to="chipTo(primary.slug)" class="muscle-chip muscle-chip--primary">
        {{ chipName(primary.slug, primary.name) }}
      </NuxtLink>
    </li>
    <li v-for="muscle in secondary ?? []" :key="muscle.slug">
      <NuxtLink :to="chipTo(muscle.slug)" class="muscle-chip">
        {{ chipName(muscle.slug, muscle.name) }}
      </NuxtLink>
    </li>
  </ul>
</template>

<style scoped>
.muscle-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0 20px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.muscle-chip {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  min-height: 36px;
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.3;
  text-decoration: underline;
  text-decoration-color: color-mix(in oklab, var(--liftag-chalk) 34%, transparent);
  text-underline-offset: 5px;
}

.muscle-chip:hover {
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 2px;
}

.muscle-chip:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--liftag-primary);
  outline-offset: 2px;
}

/* Swatches repeat the fills of the anatomy figure (PRIMARY_COLOR and
   SECONDARY_COLOR in utils/exerciseAnatomy), so the list is its key. Without a
   primary muscle there is nothing to tell apart, and they stay off. */
.has-primary .muscle-chip::before {
  flex: 0 0 auto;
  width: 12px;
  height: 12px;
  border-radius: 2px;
  background: #5e7814;
  content: '';
}

.has-primary .muscle-chip--primary::before {
  background: var(--liftag-primary);
}
</style>
