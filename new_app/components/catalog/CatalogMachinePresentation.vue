<script setup lang="ts">
import type { GymMachineDetail, DiscoveryLocale } from '~/types/discovery'
import { publicGymHref } from '~/utils/gymAddresses'
import { gymExerciseHref, isCatalogMachinePhoto } from '~/utils/gymCatalog'
import { discoveryCopy } from '~/utils/discoveryCopy'
import { discoveryMuscleName } from '~/utils/discoveryMuscles'
import type { CatalogMachine } from '~/types/catalog'
import { catalogChrome } from '~/utils/catalogCopy'
import { muscleDisplayName } from '~/utils/catalogLocale'
const { href } = useSiteLocale()
/** Exactly one source is supplied: a catalog machine, or a gym's resolved machine. */
const props = withDefaults(
  defineProps<{
    machine?: Pick<
      CatalogMachine,
      'id' | 'name' | 'description' | 'categories' | 'photoUrls' | 'photoUrl' | 'exercises'
    >
    gymMachine?: GymMachineDetail
    locale?: DiscoveryLocale
  }>(),
  { locale: 'en' },
)
const source = computed(() => props.gymMachine ?? props.machine)
const name = computed(() => source.value?.name ?? '')
const description = computed(() => source.value?.description ?? null)
const photos = computed(() => {
  const catalog = props.machine
  if (catalog?.photoUrls?.length) return catalog.photoUrls
  return catalog?.photoUrl ? [catalog.photoUrl] : []
})
const chrome = computed(() => catalogChrome(props.locale))
const categories = computed(() =>
  props.gymMachine
    ? props.gymMachine.muscles.map((slug) => ({ slug, name: discoveryMuscleName(slug, props.locale) }))
    : (props.machine?.categories ?? []).map(category => ({
      ...category,
      name: muscleDisplayName(category.slug, category.name, props.locale),
    })),
)
const media = computed(
  () =>
    props.gymMachine?.media ?? photos.value.map((url) => ({ type: 'image' as const, url, posterUrl: null })),
)
const exercises = computed(() =>
  props.gymMachine
    ? props.gymMachine.exercises.map((exercise) => ({
        id: exercise.id,
        name: exercise.name,
        imageUrl: exercise.image,
        to: gymExerciseHref(props.gymMachine!, exercise, props.locale),
        label: exercise.muscles.map((slug) => discoveryMuscleName(slug, props.locale)).join(' · '),
        video: preferredCatalogVideoUrl(exercise.videos, props.locale),
      }))
    : (props.machine?.exercises ?? []).map((exercise) => ({
        id: exercise.id,
        name: exercise.name,
        imageUrl: exercise.imageUrl,
        to: exercisePath(exercise.slug ?? exercise.id, props.locale),
        label: exercise.primaryCategory
          ? muscleDisplayName(exercise.primaryCategory.slug, exercise.primaryCategory.name, props.locale)
          : undefined,
        video: preferredCatalogVideoUrl(exercise.videos, props.locale),
      })),
)
const heroAlt = computed(() => chrome.value.machineAlt(name.value, name.value))
const activePhoto = shallowRef(0)
const discovery = computed(() => discoveryCopy(props.locale))
/** Only a gym's machine is expected to show its own unit; catalog pages are generic by design. */
const illustrativePhoto = computed(() => {
  const item = props.gymMachine ? media.value[activePhoto.value] : undefined
  return item?.type === 'image' && isCatalogMachinePhoto(item.url)
})
watch(
  () => source.value?.id,
  () => {
    activePhoto.value = 0
  },
)
</script>

<template>
  <div class="ma-detail">
    <div class="ma-main">
      <nav class="container ma-breadcrumb" :aria-label="chrome.breadcrumbAria">
        <NuxtLink
          v-if="gymMachine"
          :to="publicGymHref(gymMachine.gym.websiteSlug ?? gymMachine.gym.id, locale, 'equipment')"
          class="ma-crumb"
        >
          {{ gymMachine.gym.name }}
        </NuxtLink>
        <NuxtLink v-else :to="href('/machines')" class="ma-crumb">
          {{ chrome.breadcrumbMachines }}
        </NuxtLink>
        <span class="ma-crumb-sep" aria-hidden="true">/</span>
        <span class="ma-crumb ma-crumb--current">{{ name }}</span>
      </nav>

      <div class="container ma-stage">
        <header class="ma-head">
          <h1 class="display ma-name">{{ name }}</h1>
        </header>

        <div class="ma-media">
          <div class="ma-photo">
            <CatalogVideoPlayer
              v-if="media[activePhoto]?.type === 'video'"
              :video-url="media[activePhoto]!.url"
              :poster="media[activePhoto]!.posterUrl"
              :name="name"
            />
            <img
              v-else-if="media[activePhoto]"
              :src="media[activePhoto]!.url"
              :alt="heroAlt"
              fetchpriority="high"
              decoding="async"
            />
            <span v-else class="ma-photo__placeholder" aria-hidden="true">{{ name.slice(0, 1) }}</span>
          </div>
          <p v-if="illustrativePhoto" class="ma-photo-note">{{ discovery.illustrativeImageHint }}</p>
          <div
            v-if="media.length > 1"
            class="ma-thumbs"
            role="group"
            :aria-label="chrome.mediaAria"
          >
            <button
              v-for="(item, photoIndex) in media"
              :key="item.url"
              type="button"
              class="ma-thumb"
              :class="{ 'is-active': photoIndex === activePhoto }"
              :aria-label="`${item.type === 'video' ? chrome.video : chrome.photo} ${photoIndex + 1}`"
              :aria-pressed="photoIndex === activePhoto"
              @click="activePhoto = photoIndex"
            >
              <img
                v-if="item.type === 'image' || item.posterUrl"
                :src="item.type === 'image' ? item.url : item.posterUrl!"
                alt=""
                loading="lazy"
                decoding="async"
              />
              <span v-else class="ma-video-thumb" aria-hidden="true">▶</span>
            </button>
          </div>
        </div>

        <div class="ma-info">
          <CatalogMuscleChips
            v-if="categories.length"
            :locale="locale"
            :secondary="categories"
            :to-for="(slug) => muscleChipPath(slug, locale)"
          />

          <CatalogExpandableNote v-if="description" class="ma-description" :text="description" :locale="locale" />
          <slot name="info" />
          <div class="ma-scan-panel">
            <p class="ma-scan-panel__eyebrow">
              {{ chrome.trainEyebrow }}
            </p>
            <p v-if="gymMachine" class="ma-scan-panel__copy">
              {{
                chrome.trainGymCopy
              }}
            </p>
            <p v-else class="ma-scan-panel__copy">
              {{ chrome.trainCatalogCopy(name) }}
            </p>
            <GetAppBtn :label="chrome.trainCta" />
          </div>
        </div>
      </div>

      <section id="exercises" class="container ma-exercises" :aria-label="chrome.exercisesHeading">
        <h2 class="display ma-section-title">
          {{ chrome.exercisesHeading }}
          <span v-if="exercises.length" class="ma-section-count">{{ exercises.length }}</span>
        </h2>

        <div v-if="exercises.length" class="ma-ex-grid">
          <CatalogExerciseTile
            v-for="exercise in exercises"
            :key="exercise.id"
            :to="exercise.to"
            :name="exercise.name"
            :image-url="exercise.imageUrl"
            :label="exercise.label"
            :has-video="Boolean(exercise.video)"
            :preview-video-url="exercise.video"
          />
        </div>

        <div v-else class="ma-ex-empty">
          <p>
            {{
              chrome.noExercises
            }}
          </p>
          <NuxtLink :to="exerciseIndexPath(locale)" class="btn-ghost">
            <HoloPill />
            {{ chrome.browseAllExercises }}
          </NuxtLink>
        </div>
      </section>
    </div>

    <AppCtaBar
      :message="gymMachine ? chrome.trainWithLiftag : chrome.scanTag(name)"
    />
  </div>
</template>

<style scoped>
.ma-detail {
  --dim: color-mix(in oklab, var(--liftag-chalk) 70%, transparent);
  /* SiteNav's resting height. Static on purpose: --liftag-nav-h is measured,
     and padding must not move when it is published. */
  --nav-clear: calc(73px + var(--liftag-safe-top));
  min-height: var(--liftag-stable-vh);
  padding-bottom: 88px;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}

.ma-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 10px;
  align-items: center;
  padding-top: calc(var(--nav-clear) + 28px);
}

.ma-crumb {
  color: var(--dim);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
}

a.ma-crumb:hover {
  color: var(--liftag-primary);
}

.ma-crumb--current {
  font-weight: 400;
}

.ma-crumb-sep {
  color: var(--dim);
  font-size: 14px;
}

.ma-stage {
  display: grid;
  grid-template-columns: minmax(0, 8fr) minmax(0, 5fr);
  column-gap: 48px;
  align-items: start;
}

.ma-head {
  grid-column: 1 / -1;
  padding: 14px 0 28px;
}

.ma-name {
  font-size: clamp(46px, 6.4vw, 92px);
  /* Names keep their own casing: uppercasing reads worse across the Slovak
     carons, and mixed case separates a name from the headings around it. */
  text-transform: none;
}

.ma-media {
  position: sticky;
  top: 96px;
}

.ma-photo {
  position: relative;
  overflow: hidden;
  aspect-ratio: 3 / 2;
  border-radius: 4px;
  background: #000;
}

.ma-photo img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* A gym's own video fills the same frame as its photos. */
.ma-photo :deep(.cat-player:not(.is-cinema)) {
  width: 100%;
  height: 100%;
  border-radius: 0;
}

.ma-photo__placeholder {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: color-mix(in oklab, var(--liftag-chalk) 34%, transparent);
  font-family: var(--liftag-font-display);
  font-size: 140px;
  font-stretch: 76%;
  font-weight: 900;
}

.ma-photo-note {
  margin: 10px 0 0;
  color: var(--dim);
  font-size: 14px;
  line-height: 1.45;
}

.ma-thumbs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}

.ma-thumb {
  position: relative;
  width: 96px;
  height: 68px;
  padding: 0;
  overflow: hidden;
  border: 0;
  border-radius: 4px;
  background: #000;
  cursor: pointer;
  opacity: 0.62;
  transition: opacity 160ms ease;
}

.ma-thumb img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.ma-thumb:hover {
  opacity: 1;
}

.ma-thumb.is-active {
  opacity: 1;
}

.ma-thumb.is-active::after {
  position: absolute;
  inset: 0;
  border: 2px solid var(--liftag-primary);
  border-radius: inherit;
  content: '';
}

.ma-thumb:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: 2px;
}

.ma-video-thumb {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  color: var(--liftag-chalk);
}

.ma-description {
  margin: 20px 0 0;
  font-size: 18px;
  line-height: 1.6;
  white-space: pre-line;
}

.ma-scan-panel {
  display: grid;
  justify-items: start;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--liftag-rule);
}

.ma-scan-panel__eyebrow {
  margin: 0;
  color: var(--liftag-primary);
  font-size: 15px;
  font-weight: 700;
}

.ma-scan-panel__copy {
  margin: 6px 0 18px;
  color: var(--dim);
  font-size: 16px;
  line-height: 1.55;
}

.ma-exercises {
  padding-top: 88px;
}

.ma-section-title {
  margin-bottom: 28px;
  font-size: clamp(34px, 4vw, 56px);
}

.ma-section-count {
  color: var(--liftag-primary);
}

.ma-ex-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 36px 20px;
}

.ma-ex-empty {
  display: grid;
  gap: 20px;
  justify-items: start;
  padding: 28px 0 0;
  border-top: 1px solid var(--liftag-rule);
}

.ma-ex-empty p {
  margin: 0;
  font-size: 18px;
  line-height: 1.5;
}

.ma-ex-empty a {
  text-decoration: none;
}

@media (max-width: 1024px) {
  .ma-stage {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 32px;
  }

  .ma-ex-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 768px) {
  .ma-detail {
    padding-bottom: 56px;
  }

  .ma-breadcrumb {
    display: none;
  }

  .ma-stage {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 0;
  }

  /* Photo first on a phone. It starts below the nav on the same black as the
     studio backdrop, so neither the machine nor the video controls sit under
     the bar. */
  .ma-media {
    position: relative;
    top: auto;
    order: -1;
    padding-top: var(--nav-clear);
    background: linear-gradient(#000, #000) 0 0 / 100% var(--nav-clear) no-repeat;
  }

  .ma-photo {
    max-height: 62svh;
    aspect-ratio: 4 / 3;
    border-radius: 0;
  }

  .ma-head,
  .ma-info,
  .ma-photo-note {
    padding-right: max(16px, var(--liftag-safe-right));
    padding-left: max(16px, var(--liftag-safe-left));
  }

  .ma-head {
    padding-top: 20px;
    padding-bottom: 12px;
  }

  .ma-name {
    font-size: clamp(38px, 11.4vw, 60px);
  }

  .ma-thumbs {
    flex-wrap: nowrap;
    padding: 0 max(16px, var(--liftag-safe-right)) 0 max(16px, var(--liftag-safe-left));
    overflow-x: auto;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .ma-thumbs::-webkit-scrollbar {
    display: none;
  }

  .ma-thumb {
    flex: 0 0 auto;
  }

  .ma-thumb:focus-visible {
    outline-offset: -4px;
  }

  .ma-description {
    margin-top: 12px;
    font-size: 17px;
  }

  .ma-scan-panel {
    margin-top: 24px;
    padding-top: 20px;
  }

  .ma-exercises {
    padding-top: 48px;
  }

  .ma-section-title {
    margin-bottom: 20px;
  }

  .ma-ex-grid {
    gap: 22px 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ma-thumb {
    transition: none;
  }
}
</style>
