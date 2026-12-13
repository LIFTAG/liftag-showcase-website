<script setup lang="ts">
import type { DiscoveryLocale } from '~/types/discovery'
import type { WorkoutAuthor, WorkoutsGym } from '~/types/gymWorkouts'
import type { AppTarget } from '~/utils/gymWorkouts'
/**
 * The frame a workout and a plan share: cover, who recommends it, title, the
 * numbers that size it up, then its content and the way into the app.
 */
const props = defineProps<{
  gym: WorkoutsGym
  locale: DiscoveryLocale
  title: string
  author: WorkoutAuthor
  description: string | null
  /** Up to three figures, most telling first. */
  stats: { value: string; label: string }[]
  /** The gym's workouts page. */
  listTo: string
  /** The plan this workout is a day of, when it was reached through one. */
  parent?: { to: string; name: string } | null
  cta: string
  target: AppTarget
}>()
defineEmits<{ install: [] }>()
const t = useGymWorkoutsCopy(() => props.locale)
/** Authors paste whole programmes into descriptions. Past this, the rest waits behind a tap. */
const LONG_DESCRIPTION = 260
const expanded = shallowRef(false)
const long = computed(
  () =>
    (props.description?.length ?? 0) > LONG_DESCRIPTION || (props.description?.split('\n').length ?? 0) > 5,
)
</script>
<template>
  <article class="gw-detail gw-wrap">
    <div class="gw-detail__main">
      <div class="gw-detail__cover"><slot name="cover" /></div>
      <header class="gw-detail__head">
        <div class="gw-detail__tags">
          <NuxtLink :to="listTo" class="gw-detail__rec">
            <GymWorkoutsLogo :gym="gym" :size="20" />
            {{ t('recommendedBy', { gym: gym.shortName }) }}
          </NuxtLink>
          <NuxtLink v-if="parent" :to="parent.to" class="gw-detail__rec gw-detail__rec--plan">
            <GymWorkoutsIcon name="calendar" :size="13" :stroke="2.2" />
            {{ t('partOfPlan', { name: parent.name }) }}
          </NuxtLink>
        </div>
        <h1>{{ title }}</h1>
        <GymWorkoutsAuthor :author="author" :locale="locale" />
        <dl v-if="stats.length" class="gw-detail__stats" :style="{ '--gw-stats': stats.length }">
          <div v-for="stat in stats" :key="stat.label">
            <dt>{{ stat.label }}</dt>
            <dd>{{ stat.value }}</dd>
          </div>
        </dl>
        <div v-if="$slots.pills" class="gw-detail__pills"><slot name="pills" /></div>
        <template v-if="description">
          <p class="gw-detail__desc" :class="{ 'is-clamped': long && !expanded }">{{ description }}</p>
          <button
            v-if="long"
            type="button"
            class="gw-detail__more"
            :aria-expanded="expanded"
            @click="expanded = !expanded"
          >
            {{ t(expanded ? 'readLess' : 'readMore') }}
          </button>
        </template>
      </header>
      <slot />
    </div>
    <GymWorkoutsCta :label="cta" :target="target" :locale="locale" class="gw-detail__cta" @install="$emit('install')" />
  </article>
</template>
<style scoped>
.gw-detail {
  animation: gw-rise 0.5s var(--gw-ease) backwards;
}
/* Edge to edge on a phone, fading into the page so the title can sit on it. */
.gw-detail__cover {
  position: relative;
  overflow: hidden;
  height: 262px;
  margin-inline: calc(var(--gw-gutter) * -1);
  background: #050505;
}
.gw-detail__cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0.5) 0, transparent 26%, transparent 56%, #000 100%);
  pointer-events: none;
}
.gw-detail__cover > :deep(*) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.gw-detail__cover > :deep(img) {
  object-fit: cover;
}
.gw-detail__head {
  position: relative;
  margin-top: -34px;
}
.gw-detail__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.gw-detail__rec {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 28px;
  max-width: 100%;
  padding: 3px 10px 3px 4px;
  border: 1px solid var(--gw-line-2);
  border-radius: 9px;
  background: rgba(22, 22, 22, 0.82);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.9);
  font: 600 0.65625rem/1.3 var(--gw-mono);
  letter-spacing: 0.09em;
  text-transform: uppercase;
}
.gw-detail__rec :deep(.gw-logo) {
  border-radius: 6px;
}
.gw-detail__rec--plan {
  padding-left: 9px;
  color: var(--gw-lime);
}
.gw-detail h1 {
  margin: 14px 0;
  font: 600 clamp(1.875rem, 8.5vw, 2.0625rem) / 1.04 var(--gw-head);
  letter-spacing: -0.035em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.gw-detail__stats {
  display: grid;
  grid-template-columns: repeat(var(--gw-stats), minmax(0, 1fr));
  margin: 20px 0 0;
  border: 1px solid var(--gw-line);
  border-radius: 20px;
  background: var(--gw-s1);
}
.gw-detail__stats div {
  display: flex;
  flex-direction: column-reverse;
  padding: 14px 6px 13px;
  text-align: center;
}
.gw-detail__stats div + div {
  border-left: 1px solid var(--gw-line);
}
.gw-detail__stats dd {
  margin: 0;
  font: 600 1.6875rem/1 var(--gw-head);
  letter-spacing: -0.03em;
}
.gw-detail__stats dt {
  margin-top: 6px;
  color: var(--gw-muted);
  font: 500 0.625rem/1.3 var(--gw-mono);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.gw-detail__pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 16px;
}
.gw-detail__pills:empty {
  display: none;
}
.gw-detail__desc {
  margin-top: 16px;
  color: rgba(255, 255, 255, 0.72);
  font-size: 0.9375rem;
  line-height: 1.5;
  white-space: pre-line;
  overflow-wrap: anywhere;
}
.gw-detail__desc.is-clamped {
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}
.gw-detail__more {
  min-height: 40px;
  color: #fff;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: underline;
  text-decoration-color: rgba(255, 255, 255, 0.3);
  text-underline-offset: 3px;
  cursor: pointer;
}
.gw-detail__cta {
  margin-top: 26px;
}
@media (min-width: 720px) {
  .gw-detail {
    padding-top: calc(var(--gw-bar) + 16px);
  }
  .gw-detail__cover {
    height: auto;
    aspect-ratio: 16 / 8;
    max-height: 380px;
    margin-inline: 0;
    border: 1px solid var(--gw-line);
    border-radius: 26px;
  }
  .gw-detail__cover::after {
    background: linear-gradient(180deg, transparent 60%, rgba(0, 0, 0, 0.55) 100%);
  }
  .gw-detail__head {
    margin-top: 24px;
  }
  .gw-detail h1 {
    font-size: clamp(2.25rem, 4vw, 3rem);
  }
  .gw-detail__desc {
    max-width: 62ch;
  }
}
@media (min-width: 1024px) {
  .gw-detail {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 372px;
    align-items: start;
    column-gap: 56px;
    padding-top: calc(var(--gw-bar) + 28px);
  }
  .gw-detail__cta {
    margin-top: 0;
  }
}
</style>
