<script setup lang="ts">
import { gymCatalogContext, gymExerciseHref, gymMachineDetailHref } from '~/utils/gymCatalog'
import type { CatalogLocale } from '~/utils/catalogLocale'
import type { CatalogMachineRef } from '~/types/catalog'
import { siteLocalePath } from '~/utils/siteLocale'

const props = withDefaults(
  defineProps<{
    locale?: CatalogLocale
    param: string
  }>(),
  {
    locale: 'en',
  },
)

const locale = props.locale
const param = props.param
const chrome = catalogChrome(locale)
const seo = catalogSeo(locale)

const route = useRoute()
const { preference } = useSiteLocale()
const context = (() => {
  try {
    return gymCatalogContext(route.query)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid gym equipment context' })
  }
})()
const { data: resolved, error: loadError } = await useCatalogExerciseResource(param, locale, context)
const exercise = computed(() => resolved.value?.exercise)
const gymMachine = computed(() => resolved.value?.machine)
if (loadError.value) {
  const missing = loadError.value.statusCode === 404
  throw createError({
    statusCode: missing ? 404 : 502,
    statusMessage: missing ? 'Exercise not found' : 'Exercise temporarily unavailable',
    fatal: true,
  })
}
if (!exercise.value) throw createError({ statusCode: 404, statusMessage: 'Exercise not found', fatal: true })
function detailPath(slug: string, language = locale) {
  return resolved.value?.machine && resolved.value.gymExercise
    ? gymExerciseHref(resolved.value.machine, resolved.value.gymExercise, language, slug)
    : exercisePath(slug, language)
}
if (context && !preference.value && gymMachine.value?.locale && gymMachine.value.locale !== locale) {
  await navigateTo(detailPath(exercise.value.slug ?? param, gymMachine.value.locale), {
    redirectCode: 302,
    replace: true,
  })
}
// Keep resolved gym context when canonicalizing UUID links to catalog slugs.
if (exercise.value.slug && exercise.value.slug !== param) {
  await navigateTo(detailPath(exercise.value.slug), { redirectCode: 301, replace: true })
}

const name = computed(() => exercise.value?.name ?? '')
const canonicalSlug = computed(() => exercise.value?.slug ?? param)
const { data: guide } = await useAsyncData(`exercise-guide:${locale}:${canonicalSlug.value}`, async () => ({
  overlay: context ? null : await exerciseOverlay(canonicalSlug.value, locale),
}))
const overlay = computed(() => guide.value?.overlay ?? null)
const path = computed(() => detailPath(canonicalSlug.value))
const indexPath = computed(() => exerciseIndexPath(locale))

const videoUrl = computed(() => preferredCatalogVideoUrl(exercise.value?.videos ?? [], locale))

const secondaryMuscles = computed(() => {
  const primarySlug = exercise.value?.primaryCategory?.slug
  return (exercise.value?.categories ?? []).filter((category) => category.slug !== primarySlug)
})

const anatomySecondary = computed(() =>
  secondaryMuscles.value.map((muscle) => ({
    slug: muscle.slug,
    name: muscleName(muscle.slug, muscle.name),
  })),
)

const showAnatomy = computed(() =>
  hasExerciseAnatomy(
    exercise.value?.primaryCategory?.slug,
    anatomySecondary.value.map((muscle) => muscle.slug),
  ),
)

function muscleName(slug: string, fallback: string): string {
  return muscleDisplayName(slug, fallback, locale)
}

function muscleTo(slug: string): string {
  return muscleChipPath(slug, locale)
}

const movementKind = computed(() => {
  if (exercise.value?.isCompound === true) return chrome.compound
  if (exercise.value?.isCompound === false) return chrome.isolation
  return null
})

const loggingLabel = computed(() => {
  const labels: Record<string, string> = {
    weight_reps: chrome.weightReps,
    time: chrome.time,
    calories: chrome.calories,
  }
  return (exercise.value?.loggingTypes ?? []).map((type) => labels[type] ?? type).join(' · ')
})

const metaLine = computed(() => [movementKind.value, loggingLabel.value].filter(Boolean).join(' · '))

const machines = computed(() =>
  gymMachine.value
    ? [
        {
          id: gymMachine.value.id,
          slug: null,
          name: gymMachine.value.name,
          photoUrl: gymMachine.value.media.find((item) => item.type === 'image')?.url ?? null,
        },
      ]
    : (exercise.value?.machines ?? []),
)

function machineExercisesHref(machine: CatalogMachineRef) {
  const path = gymMachine.value
    ? gymMachineDetailHref(gymMachine.value, locale)
    : siteLocalePath(machinePath(machine), locale)
  return `${path}#exercises`
}

const steps = computed(() => {
  const instructions = resolved.value?.gymExercise?.instructions
  if (instructions)
    return instructions
      .split(/\n+/)
      .map((line) => line.replace(/^\s*(?:\d+[.)]|[-•])\s*/, '').trim())
      .filter(Boolean)
  if (overlay.value?.steps?.length) return overlay.value.steps
  return descriptionToHowToSteps(exercise.value?.description)
})

const overview = computed(() => {
  const description = exercise.value?.description?.trim()
  if (!description) return null
  if (overlay.value?.steps?.length || resolved.value?.gymExercise?.instructions) return description
  const leftover = splitSentences(description).filter((sentence) => !steps.value.includes(sentence))
  return leftover.length ? leftover.join(' ') : null
})

const faqs = computed(() => {
  if (context) return []
  const primaryName = exercise.value?.primaryCategory
    ? muscleName(exercise.value.primaryCategory.slug, exercise.value.primaryCategory.name)
    : null
  const secondaryNames = secondaryMuscles.value.map((muscle) => muscleName(muscle.slug, muscle.name))
  const machineNames = machines.value.map((machine) => machine.name)
  const generated = seo.defaultExerciseFaqs({
    name: name.value,
    primaryMuscle: primaryName,
    secondaryMuscles: secondaryNames,
    machines: machineNames,
    loggingLabel: loggingLabel.value || null,
  })
  const extra = overlay.value?.faqs ?? []
  const seen = new Set(extra.map((item) => item.question.toLowerCase()))
  return [...extra, ...generated.filter((item) => !seen.has(item.question.toLowerCase()))]
})

// Related lifts: localized guide order first, then same primary muscle.
const index = context ? shallowRef(null) : (await useCatalogIndex(locale)).data
const related = computed(() => {
  const rows = index.value?.exercises ?? []
  const currentId = exercise.value?.id
  const bySlug = new Map(rows.map((row) => [row.slug, row]))
  const picked: typeof rows = []
  const seen = new Set<string>()

  for (const slug of overlay.value?.relatedSlugs ?? []) {
    const row = bySlug.get(slug)
    if (!row || row.id === currentId || seen.has(row.id)) continue
    picked.push(row)
    seen.add(row.id)
  }

  const primary = exercise.value?.primaryCategory?.slug
  if (primary) {
    for (const row of rows) {
      if (picked.length >= 8) break
      if (row.id === currentId || seen.has(row.id)) continue
      if (row.primaryCategory !== primary) continue
      picked.push(row)
      seen.add(row.id)
    }
  }

  return picked.slice(0, 8)
})

const primaryMuscleName = computed(() => {
  const category = exercise.value?.primaryCategory
  return category ? muscleName(category.slug, category.name) : null
})
const pageDescription = computed(() =>
  seo.exerciseMetaDescription({
    name: name.value,
    overlay: overlay.value?.metaDescription,
    description: exercise.value?.description,
    isCompound: exercise.value?.isCompound,
    primaryMuscle: primaryMuscleName.value,
  }),
)
const imageAlt = computed(() =>
  seo.exerciseImageAlt({
    name: name.value,
    primaryMuscle: primaryMuscleName.value,
    isCompound: exercise.value?.isCompound,
  }),
)

const muscleHubSlug = computed(() => exercise.value?.primaryCategory?.slug ?? null)
const muscleHubName = computed(() => {
  const category = exercise.value?.primaryCategory
  if (!category) return null
  return muscleName(category.slug, category.name)
})

const seoTitle = computed(() => {
  return overlay.value?.title ?? seo.exerciseTitle(name.value)
})

useLiftagSeo(() => ({
  title: seoTitle.value,
  description: pageDescription.value,
  path: path.value,
  alternates: context
    ? (['en', 'sk'] as const).map((lang) => ({ hreflang: lang, path: detailPath(canonicalSlug.value, lang) }))
    : liftagExerciseAlternates(canonicalSlug.value),
  ...(exercise.value?.imageUrl ? { image: exercise.value.imageUrl } : {}),
}))

const imageObject = computed(() =>
  exercise.value?.imageUrl
    ? liftagImageObject({
        url: exercise.value.imageUrl,
        name: imageAlt.value,
        caption: imageAlt.value,
        description: pageDescription.value,
      })
    : null,
)

const structuredData = computed(() => {
  const crumbs = [
    { name: 'LIFTAG', path: '/' },
    { name: chrome.libraryCrumb, path: indexPath.value },
  ]
  if (muscleHubSlug.value && muscleHubName.value) {
    crumbs.push({ name: muscleHubName.value, path: muscleTo(muscleHubSlug.value) })
  }
  crumbs.push({ name: name.value, path: path.value })

  const graph: Record<string, unknown>[] = [
    liftagOrganization,
    liftagSoftwareApplication,
    liftagWebPage({
      path: path.value,
      name: name.value,
      description: pageDescription.value,
      image: exercise.value?.imageUrl ?? undefined,
      aboutId: `https://liftag.fit${path.value}#exercise`,
      primaryImage: imageObject.value ?? undefined,
      inLanguage: locale,
    }),
    liftagBreadcrumbs(crumbs),
    liftagPhysicalActivity({
      name: name.value,
      description: pageDescription.value,
      path: path.value,
      image: exercise.value?.imageUrl,
      category: muscleHubName.value,
      muscles: [
        muscleHubName.value,
        ...secondaryMuscles.value.map((muscle) => muscleName(muscle.slug, muscle.name)),
      ].filter((item): item is string => Boolean(item)),
    }),
  ]

  if (imageObject.value) graph.push(imageObject.value)

  if (videoUrl.value && exercise.value?.createdAt) {
    graph.push(
      liftagVideoObject({
        name: chrome.videoName(name.value),
        description: pageDescription.value,
        contentUrl: videoUrl.value,
        thumbnailUrl: exercise.value.imageUrl ?? 'https://liftag.fit/og-image.jpg',
        uploadDate: exercise.value.createdAt,
      }),
    )
  }

  if (steps.value.length) {
    graph.push(
      liftagHowTo({
        name: chrome.howToName(name.value),
        description: pageDescription.value,
        steps: steps.value,
        image: exercise.value?.imageUrl ?? undefined,
        videoUrl: videoUrl.value,
        path: path.value,
        stepName: (index) => chrome.stepName(index),
        inLanguage: locale,
      }),
    )
  }

  if (faqs.value.length) graph.push(liftagFAQPage(faqs.value))

  if (related.value.length) {
    graph.push(
      liftagItemList({
        name: chrome.relatedList(muscleHubName.value),
        items: related.value.map((row) => ({
          name: row.name,
          url: `https://liftag.fit${exercisePath(row.slug, locale)}`,
        })),
      }),
    )
  }

  return graph
})

useLiftagStructuredData(structuredData.value)

const heroPlaying = ref(false)
const mediaRef = ref<HTMLElement | null>(null)
useStickyMomentum(mediaRef)
</script>

<template>
  <div v-if="exercise" class="ex-detail">
    <main class="ex-main">
      <nav class="container ex-breadcrumb" :aria-label="chrome.breadcrumbAria">
        <NuxtLink
          v-if="gymMachine"
          :to="gymMachineDetailHref(gymMachine, locale)"
          class="ex-crumb"
          >{{ gymMachine.name }}</NuxtLink
        >
        <NuxtLink v-else :to="indexPath" class="ex-crumb">{{ chrome.breadcrumbExercises }}</NuxtLink>
        <span class="ex-crumb-sep" aria-hidden="true">/</span>
        <NuxtLink
          v-if="exercise.primaryCategory"
          :to="muscleTo(exercise.primaryCategory.slug)"
          class="ex-crumb"
        >
          {{ muscleName(exercise.primaryCategory.slug, exercise.primaryCategory.name) }}
        </NuxtLink>
      </nav>

      <div class="container ex-stage" :class="{ 'is-playing': heroPlaying }">
        <header class="ex-head">
          <h1 class="display ex-name">{{ name }}</h1>
          <p v-if="metaLine" class="ex-meta">{{ metaLine }}</p>
        </header>

        <div ref="mediaRef" class="ex-media">
          <div class="ex-media__mass">
            <CatalogVideoPlayer
              :video-url="videoUrl"
              :poster="exercise.imageUrl"
              :name="imageAlt"
              @playing="heroPlaying = $event"
            />
          </div>
        </div>

        <div class="ex-info">
          <div class="ex-anatomy">
            <div v-if="showAnatomy" class="ex-anatomy__head">
              <h2 class="display ex-section-title">{{ chrome.anatomyHeading }}</h2>
              <ul class="ex-anatomy__legend">
                <li>
                  <span class="ex-anatomy__swatch ex-anatomy__swatch--primary" aria-hidden="true" />
                  {{ chrome.anatomyPrimary }}
                </li>
                <li>
                  <span class="ex-anatomy__swatch ex-anatomy__swatch--secondary" aria-hidden="true" />
                  {{ chrome.anatomySecondary }}
                </li>
              </ul>
            </div>

            <CatalogMuscleChips
              :locale="locale"
              :primary="exercise.primaryCategory"
              :secondary="secondaryMuscles"
              :aria-label="chrome.musclesAria"
              :name-for="muscleName"
              :to-for="muscleTo"
            />

            <div v-if="showAnatomy" class="ex-anatomy__stage">
              <ClientOnly>
                <CatalogExerciseAnatomy
                  :primary-slug="exercise.primaryCategory?.slug ?? null"
                  :primary-name="
                    exercise.primaryCategory
                      ? muscleName(exercise.primaryCategory.slug, exercise.primaryCategory.name)
                      : null
                  "
                  :secondary="anatomySecondary"
                  :to-for="muscleTo"
                  :name-for="muscleName"
                  :aria-label="chrome.musclesAria"
                />
                <template #fallback>
                  <div class="ex-anatomy__placeholder" aria-hidden="true" />
                </template>
              </ClientOnly>
            </div>
          </div>

          <p v-if="overview" class="ex-description">{{ overview }}</p>

          <div class="ex-log-panel">
            <p class="ex-log-panel__eyebrow">{{ chrome.inTheApp }}</p>
            <p class="ex-log-panel__copy">
              {{ context ? chrome.contextLogCopy : chrome.logCopy(name) }}
            </p>
            <GetAppBtn :label="chrome.getLiftag" />
          </div>

          <section v-if="machines.length" class="ex-machines" :aria-label="chrome.machinesAria">
            <h2 class="display ex-section-title">{{ chrome.machinesHeading }}</h2>
            <ul class="ex-machine-list">
              <li v-for="machine in machines" :key="machine.id">
                <a :href="machineExercisesHref(machine)" class="ex-machine-link">
                  <img
                    v-if="machine.photoUrl"
                    :src="machine.photoUrl"
                    alt=""
                    loading="lazy"
                    decoding="async"
                    class="ex-machine-link__img"
                  />
                  <span>{{ machine.name }}</span>
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div v-if="steps.length || overlay || faqs.length" class="ex-manual">
        <article class="container ex-article">
          <section v-if="steps.length" class="ex-block" :aria-label="chrome.howToAria">
            <h2 class="display ex-block__title">{{ chrome.howToHeading(name) }}</h2>
            <ol class="ex-steps" role="list">
              <li v-for="(step, stepIndex) in steps" :key="stepIndex">{{ step }}</li>
            </ol>
          </section>

          <section v-if="overlay?.mistakes?.length" class="ex-block">
            <h2 class="display ex-block__title">{{ chrome.commonMistakes }}</h2>
            <ul class="ex-prose-list" role="list">
              <li v-for="mistake in overlay.mistakes" :key="mistake.title">
                <strong>{{ mistake.title }}.</strong>
                {{ mistake.body }}
              </li>
            </ul>
          </section>

          <section v-if="overlay?.variations?.length" class="ex-block">
            <h2 class="display ex-block__title">{{ chrome.variations }}</h2>
            <ul class="ex-link-list" role="list">
              <li v-for="variation in overlay.variations" :key="variation.slug">
                <NuxtLink :to="exercisePath(variation.slug, locale)">{{ variation.name }}</NuxtLink>
                — {{ variation.note }}
              </li>
            </ul>
          </section>

          <section v-if="overlay?.progressions?.length" class="ex-block">
            <h2 class="display ex-block__title">{{ chrome.progressions }}</h2>
            <ol class="ex-steps" role="list">
              <li v-for="(item, itemIndex) in overlay.progressions" :key="itemIndex">{{ item }}</li>
            </ol>
          </section>

          <section v-if="overlay?.programming" class="ex-block">
            <h2 class="display ex-block__title">{{ chrome.programmingNotes }}</h2>
            <p class="ex-prose">{{ overlay.programming }}</p>
          </section>

          <section v-if="overlay?.equipmentAlternatives?.length" class="ex-block">
            <h2 class="display ex-block__title">{{ chrome.equipmentAlternatives }}</h2>
            <ul class="ex-link-list" role="list">
              <li v-for="item in overlay.equipmentAlternatives" :key="item.slug">
                <NuxtLink :to="exercisePath(item.slug, locale)">{{ item.name }}</NuxtLink>
                — {{ item.note }}
              </li>
            </ul>
          </section>

          <section v-if="faqs.length" class="ex-block" :aria-label="chrome.faqsAria">
            <h2 class="display ex-block__title">{{ chrome.faqsHeading }}</h2>
            <FaqAccordion class="ex-faq" :items="faqs" id-prefix="ex-faq" />
          </section>
        </article>
      </div>

      <section v-if="related.length" class="container ex-related" :aria-label="chrome.relatedAria">
        <h2 class="display ex-related__title">
          {{
            chrome.relatedHeading(
              exercise.primaryCategory
                ? muscleName(exercise.primaryCategory.slug, exercise.primaryCategory.name)
                : '',
            )
          }}
        </h2>
        <div class="ex-related-grid">
          <CatalogExerciseTile
            v-for="row in related"
            :key="row.id"
            :to="exercisePath(row.slug, locale)"
            :name="row.name"
            :image-url="row.imageUrl"
            :has-video="row.hasVideo"
            :preview-video-url="row.previewVideoUrl"
          />
        </div>
      </section>
    </main>

    <AppCtaBar :message="chrome.ctaTrack(name)" />
  </div>
</template>

<style scoped>
.ex-detail {
  --dim: color-mix(in oklab, var(--liftag-chalk) 70%, transparent);
  /* SiteNav's resting height. Static on purpose: --liftag-nav-h is measured,
     and padding must not move when it is published. */
  --nav-clear: calc(73px + var(--liftag-safe-top));
  min-height: var(--liftag-stable-vh);
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}

.ex-breadcrumb {
  display: flex;
  gap: 10px;
  align-items: center;
  padding-top: calc(var(--nav-clear) + 28px);
}

.ex-crumb {
  color: var(--dim);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
}

.ex-crumb:hover {
  color: var(--liftag-primary);
}

.ex-crumb-sep {
  color: var(--dim);
  font-size: 14px;
}

.ex-stage {
  display: grid;
  grid-template-columns: minmax(0, 8fr) minmax(0, 5fr);
  column-gap: 48px;
  align-items: start;
  padding-bottom: 88px;
}

.ex-head {
  display: flex;
  flex-wrap: wrap;
  grid-column: 1 / -1;
  gap: 8px 40px;
  align-items: flex-end;
  justify-content: space-between;
  padding: 14px 0 28px;
}

.ex-name {
  flex: 0 1 auto;
  min-width: 0;
  font-size: clamp(46px, 6.4vw, 92px);
  /* Names keep their own casing: uppercasing reads worse across the Slovak
     carons, and mixed case separates a name from the headings around it. */
  text-transform: none;
}

.ex-meta {
  margin: 0 0 0.5em;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.4;
}

.ex-media {
  --stick-y: 0;
  position: sticky;
  top: 96px;
}

.ex-media__mass {
  transform: translate3d(0, calc(var(--stick-y) * 1px), 0);
  will-change: transform;
}

.ex-section-title {
  font-size: 28px;
}

.ex-anatomy {
  --anatomy-h: 320px;
}

.ex-anatomy__head {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 10px;
}

.ex-anatomy__legend {
  display: flex;
  flex-wrap: wrap;
  gap: 4px 16px;
  margin: 0;
  padding: 0;
  list-style: none;
  color: var(--dim);
  font-size: 13px;
  font-weight: 600;
}

.ex-anatomy__legend li {
  display: inline-flex;
  gap: 7px;
  align-items: center;
}

.ex-anatomy__swatch {
  width: 12px;
  height: 12px;
  border-radius: 2px;
}

.ex-anatomy__swatch--primary {
  background: var(--liftag-primary);
}

.ex-anatomy__swatch--secondary {
  background: #5e7814;
}

/* Height matches --anatomy-h so the ClientOnly fallback does not shift layout. */
.ex-anatomy__stage {
  min-height: var(--anatomy-h);
  height: var(--anatomy-h);
  margin-top: 20px;
  overflow: visible;
}

.ex-anatomy__placeholder {
  min-height: var(--anatomy-h);
  height: var(--anatomy-h);
}

.ex-description {
  margin: 28px 0 0;
  font-size: 17px;
  line-height: 1.6;
  white-space: pre-line;
}

.ex-log-panel {
  display: grid;
  justify-items: start;
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--liftag-rule);
}

.ex-log-panel__eyebrow {
  margin: 0;
  color: var(--liftag-primary);
  font-size: 15px;
  font-weight: 700;
}

.ex-log-panel__copy {
  margin: 6px 0 18px;
  color: var(--dim);
  font-size: 16px;
  line-height: 1.55;
}

.ex-machines {
  margin-top: 36px;
}

.ex-machine-list {
  margin: 14px 0 0;
  padding: 0;
  list-style: none;
}

.ex-machine-list li {
  border-top: 1px solid var(--liftag-rule);
}

.ex-machine-link {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 10px 0;
  color: var(--liftag-chalk);
  font-size: 17px;
  font-weight: 700;
  line-height: 1.3;
  text-decoration: none;
}

.ex-machine-link:hover {
  color: var(--liftag-primary);
}

.ex-machine-link:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--liftag-primary);
  outline-offset: 2px;
}

.ex-machine-link__img {
  flex: 0 0 auto;
  width: 112px;
  height: 76px;
  border-radius: 4px;
  background: #000;
  object-fit: cover;
  /* Machines are photographed black on black; same lift as the machine index. */
  filter: brightness(1.25);
}

/* The written half of the page: ink on chalk, headings in the margin and one
   comfortable text column. */
.ex-manual {
  --line: color-mix(in oklab, var(--liftag-ink) 22%, transparent);
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}

.ex-article {
  padding-top: 24px;
  padding-bottom: 40px;
}

.ex-block {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 8fr);
  gap: 20px 56px;
  align-items: start;
  padding: 52px 0;
  border-top: 1px solid var(--line);
}

.ex-block:first-child {
  border-top: 0;
}

.ex-block__title {
  font-size: clamp(32px, 3.3vw, 46px);
}

.ex-steps,
.ex-prose-list,
.ex-link-list {
  display: grid;
  gap: 22px;
  max-width: 66ch;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 18px;
  line-height: 1.6;
}

.ex-steps {
  counter-reset: step;
}

.ex-steps li {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  align-items: start;
  counter-increment: step;
}

.ex-steps li::before {
  content: counter(step);
  font-family: var(--liftag-font-display);
  font-size: 44px;
  font-stretch: 76%;
  font-weight: 900;
  /* Numeral and first line of the step share a cap height line. */
  line-height: 0.72;
  padding-top: 9px;
}

.ex-prose-list strong {
  display: block;
  font-size: 20px;
  line-height: 1.35;
}

.ex-prose {
  max-width: 66ch;
  margin: 0;
  font-size: 18px;
  line-height: 1.6;
}

.ex-link-list a {
  color: inherit;
  font-weight: 700;
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.ex-link-list a:hover {
  background: var(--liftag-primary);
}

.ex-link-list a:focus-visible {
  outline: 2px solid var(--liftag-ink);
  outline-offset: 3px;
}

/* The shared accordion is drawn from the page tokens, so on chalk it only needs
   them pointed at ink. */
.ex-faq {
  --liftag-chalk: var(--liftag-ink);
  --liftag-primary: var(--liftag-ink);
  --liftag-rule: var(--line);
  --liftag-fg-mid: color-mix(in oklab, var(--liftag-ink) 84%, transparent);
  --liftag-fg-tertiary: color-mix(in oklab, var(--liftag-ink) 66%, transparent);
}

.ex-related {
  padding-top: 72px;
  padding-bottom: 88px;
}

.ex-related__title {
  margin-bottom: 28px;
  font-size: clamp(34px, 4vw, 56px);
}

.ex-related-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 32px 20px;
}

@media (max-width: 1024px) {
  .ex-stage {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: 32px;
  }

  .ex-anatomy {
    --anatomy-h: 280px;
  }

  .ex-related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

/* The player's landscape cinema mode is position: fixed, which a transformed
   ancestor would trap. Same query as cinemaViewport in CatalogVideoPlayer. */
@media (orientation: landscape) and (max-width: 1024px) and (max-height: 600px) and (pointer: coarse) {
  .ex-media__mass {
    transform: none;
    will-change: auto;
  }
}

@media (max-width: 768px) {
  .ex-breadcrumb {
    display: none;
  }

  .ex-stage {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    max-width: none;
    margin: 0;
    padding: 0 0 48px;
  }

  /* Photo first on a phone. It starts below the nav on the same black as the
     studio backdrop, so neither the lifter nor the video controls sit under
     the bar. */
  .ex-media {
    position: relative;
    top: auto;
    order: -1;
    padding-top: var(--nav-clear);
    background: #000;
  }

  .ex-media__mass {
    transform: none;
    will-change: auto;
  }

  .ex-media :deep(.cat-player:not(.is-cinema)) {
    border-radius: 0;
  }

  .ex-media :deep(.cat-player:not(.is-cinema):not(.is-playing)) {
    aspect-ratio: 4 / 3;
    max-height: 62svh;
    width: 100%;
  }

  .ex-head,
  .ex-info {
    padding-right: max(16px, var(--liftag-safe-right));
    padding-left: max(16px, var(--liftag-safe-left));
  }

  .ex-head {
    display: block;
    padding-top: 20px;
    padding-bottom: 24px;
  }

  .ex-name {
    font-size: clamp(38px, 11.4vw, 60px);
  }

  .ex-meta {
    margin: 8px 0 0;
    font-size: 16px;
  }

  .ex-section-title {
    font-size: 26px;
  }

  .ex-anatomy {
    --anatomy-h: 300px;
  }

  .ex-block {
    grid-template-columns: minmax(0, 1fr);
    padding: 36px 0;
  }

  .ex-article {
    padding-top: 8px;
    padding-bottom: 16px;
  }

  .ex-steps,
  .ex-prose-list,
  .ex-link-list,
  .ex-prose {
    font-size: 17px;
  }

  .ex-steps li {
    grid-template-columns: 42px minmax(0, 1fr);
  }

  .ex-steps li::before {
    font-size: 38px;
  }

  .ex-related {
    padding-top: 44px;
    padding-bottom: 56px;
  }

  .ex-related__title {
    margin-bottom: 20px;
  }

  .ex-related-grid {
    gap: 22px 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ex-media__mass {
    transform: none;
  }
}
</style>
