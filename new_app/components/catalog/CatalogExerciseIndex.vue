<script setup lang="ts">
import type { CatalogIndexExercise } from '~/types/catalog'
import type { CatalogLocale } from '~/utils/catalogLocale'

const props = withDefaults(defineProps<{
  locale?: CatalogLocale
}>(), {
  locale: 'en',
})

const locale = props.locale
const isSk = locale === 'sk'
const chrome = catalogChrome(locale)
const indexPath = exerciseIndexPath(locale)

const route = useRoute()

const muscleQuery = typeof route.query.muscle === 'string' ? route.query.muscle : ''
if (muscleQuery && isMuscleSlug(muscleQuery)) {
  await navigateTo(muscleChipPath(muscleQuery, locale), { redirectCode: 301, replace: true })
}

const { data: index, error, refresh } = await useCatalogIndex(locale)
if (import.meta.server && error.value) {
  throw createError({ statusCode: 503, statusMessage: 'Exercise catalog temporarily unavailable' })
}

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

const muscleFilter = computed(() => {
  if (!isSk) return ''
  return typeof route.query.muscle === 'string' ? route.query.muscle : ''
})

// Full-screen search mode, phone breakpoint only. Focusing the field enters
// it; only the Cancel button, leaving the page, or growing past the phone
// breakpoint exits. Blur deliberately does not: the keyboard's Search key
// collapses the keyboard and leaves the full-screen list up for browsing.
//
// While the mode is open the input sits at the very top of the layout
// viewport and the page scroll is locked, so iOS never has to offset the
// visual viewport to reveal the caret. The sticky bar this replaces chased
// that offset from JS (--liftag-vv-top), always a frame behind the scroll,
// which is what read as the bar shivering.
const searchOpen = ref(false)
const searchFieldFocused = ref(false)
const rootEl = ref<HTMLElement | null>(null)
const resultsEl = ref<HTMLElement | null>(null)
const isMobile = ref(false)
let mobileQuery: MediaQueryList | null = null
let onMobileChange: (() => void) | null = null

// Body scroll lock, the position: fixed variant - overflow: hidden alone does
// not stop iOS Safari from scrolling the page behind an overlay.
let lockedScrollY = 0
let scrollLocked = false

function lockBodyScroll() {
  if (scrollLocked) return
  scrollLocked = true
  lockedScrollY = window.scrollY
  const body = document.body
  body.style.position = 'fixed'
  body.style.top = `-${lockedScrollY}px`
  body.style.left = '0'
  body.style.right = '0'
  body.style.width = '100%'
}

function unlockBodyScroll() {
  if (!scrollLocked) return
  scrollLocked = false
  const body = document.body
  body.style.position = ''
  body.style.top = ''
  body.style.left = ''
  body.style.right = ''
  body.style.width = ''
  // Instant: the page's smooth scrolling would replay the whole way down.
  window.scrollTo({ top: lockedScrollY, behavior: 'instant' })
}

function activateSearch() {
  searchFieldFocused.value = true
  if (isMobile.value) openSearch()
}

function deactivateSearch() {
  searchFieldFocused.value = false
}

function openSearch() {
  if (searchOpen.value) return
  searchOpen.value = true
  lockBodyScroll()
}

function closeSearch() {
  if (!searchOpen.value) return
  searchOpen.value = false
  const active = document.activeElement
  if (active instanceof HTMLElement) active.blur()
  // Restore the scroll only once the catalog body is back in flow. While it is still
  // fixed the document is one screen tall and clamps the saved position away.
  nextTick(() => {
    unlockBodyScroll()
    updateKeyboardInset()
    if (resultsChangedInSearch) revealResults()
    resultsChangedInSearch = false
  })
}

// A narrower list can end above the current scroll position and strand the
// reader at the footer. Bring the first result back under the pinned bar, and
// leave the page alone when the list already starts below it.
let resultsChangedInSearch = false

function revealResults() {
  const results = resultsEl.value
  if (!results) return
  if (searchOpen.value) {
    results.scrollTop = 0
    resultsChangedInSearch = true
    return
  }
  const inset = (Number.parseFloat(getComputedStyle(results).scrollMarginTop) || 0)
    + (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
  if (results.getBoundingClientRect().top < inset - 1) {
    results.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
}

// The software keyboard covers the bottom of the internal results scroller,
// so pad the scroller by the keyboard's height. visualViewport resize is a
// discrete open/close event - unlike the per-frame scroll events the old
// sticky compensation chased - so this padding cannot shiver mid-scroll.
// Same threshold SiteNav uses to tell a keyboard from URL-bar wobble.
const KEYBOARD_MIN_INSET_PX = 120
let onViewportResize: (() => void) | null = null

function updateKeyboardInset() {
  const root = rootEl.value
  if (!root) return
  const viewport = window.visualViewport
  const inset = searchOpen.value && viewport
    ? Math.round(document.documentElement.clientHeight - viewport.height)
    : 0
  root.style.setProperty('--ex-kb-inset', `${inset >= KEYBOARD_MIN_INSET_PX ? inset : 0}px`)
}

// Native lists drop the keyboard as soon as you start browsing the results.
function onResultsTouchMove() {
  if (!searchOpen.value || !searchFieldFocused.value) return
  const active = document.activeElement
  if (active instanceof HTMLElement) active.blur()
}

onMounted(() => {
  mobileQuery = window.matchMedia('(max-width: 768px)')
  onMobileChange = () => {
    isMobile.value = Boolean(mobileQuery?.matches)
    if (!isMobile.value) closeSearch()
  }
  onMobileChange()
  mobileQuery.addEventListener('change', onMobileChange)

  onViewportResize = () => updateKeyboardInset()
  window.visualViewport?.addEventListener('resize', onViewportResize, { passive: true })
})

onBeforeUnmount(() => {
  unlockBodyScroll()
  if (mobileQuery && onMobileChange) mobileQuery.removeEventListener('change', onMobileChange)
  if (onViewportResize) window.visualViewport?.removeEventListener('resize', onViewportResize)
})

const categories = computed(() => (index.value?.categories ?? []).filter(category => isMuscleSlug(category.slug)))
const categoryNames = computed(() => {
  const names = new Map<string, string>()
  for (const category of categories.value) {
    names.set(category.slug, muscleDisplayName(category.slug, category.name, locale))
  }
  return names
})

const matching = computed(() => {
  const rows = index.value?.exercises ?? []
  const tokens = normalizeCatalogQuery(query.value).split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return rows
  return rows.filter((exercise) => {
    const haystack = isSk
      ? normalizeCatalogQuery(`${exercise.name} ${exercise.aliases ?? ''}`)
      : `${normalizeCatalogQuery(exercise.name)} ${exercise.aliases ?? ''}`
    return tokens.every(token => haystack.includes(token))
  })
})

// Counts follow the search, so the muscle list shows where the matches are.
const categoryCounts = computed(() => {
  const counts = new Map<string, number>()
  for (const exercise of matching.value) {
    for (const slug of new Set([exercise.primaryCategory, ...exercise.categories])) {
      if (!slug) continue
      counts.set(slug, (counts.get(slug) ?? 0) + 1)
    }
  }
  return counts
})

const nameLocale = isSk ? 'sk' : undefined

const grouped = computed(() => {
  const rows = matching.value
  if (muscleFilter.value) {
    return partitionExercisesByMuscle(rows, muscleFilter.value, nameLocale)
  }
  return { primary: sortCatalogByPopularity(rows, nameLocale), secondary: [] as CatalogIndexExercise[] }
})

const filtered = computed(() => [...grouped.value.primary, ...grouped.value.secondary])
const { page, offset, end, visibleCount, canonicalPath, nextPath, previousPath, reset, showMore } = useCatalogPagination({
  path: indexPath,
  total: () => filtered.value.length,
  filters: () => ({ q: query.value, muscle: muscleFilter.value }),
})
const sliced = computed(() =>
  catalogPageGroups(grouped.value.primary, grouped.value.secondary, offset.value, visibleCount.value),
)
useLiftagSeo(() => ({
  title: page.value > 1
    ? `${chrome.libraryCrumb} · ${isSk ? 'Strana' : 'Page'} ${page.value} | LIFTAG`
    : chrome.indexSeoTitle,
  description: chrome.indexSeoDescription,
  path: canonicalPath.value,
  noindex: Boolean(query.value || muscleFilter.value || error.value),
  followLinks: true,
  ...(isSk ? { lang: 'sk', locale: 'sk_SK' } : {}),
}))
// The unfiltered first page opens with its most popular lift at a larger size.
// Filters and searches keep an even grid, so results do not resize while typing.
const hasLead = computed(() => page.value === 1 && !query.value && !muscleFilter.value)
const bandPhoto = computed(() => index.value?.machines.find(machine => machine.photoUrl)?.photoUrl ?? null)
const filterMuscleName = computed(() => {
  if (!muscleFilter.value) return ''
  return categoryNames.value.get(muscleFilter.value) ?? muscleFilter.value
})

// A muscle picked mid-search narrows the same search; "All" is this page, clean.
function chipTo(slug?: string): string {
  return slug ? catalogPagePath(muscleChipPath(slug, locale), 1, { q: query.value }) : indexPath
}

// Keep filters shareable without asking Vue Router to navigate on every
// keystroke. A router replace invokes the app's scroll behavior, which can move
// the focused input while the phone keyboard is opening.
watch(query, (q) => {
  reset()
  if (!import.meta.client) return

  const url = new URL(window.location.href)
  url.searchParams.delete('page')
  if (q) url.searchParams.set('q', q)
  else url.searchParams.delete('q')
  if (!isSk) url.searchParams.delete('muscle')
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
  nextTick(revealResults)
})

watch(muscleFilter, () => {
  reset()
})

// Exercise photos come from the catalog CDN; open the connection before the
// first tile image is requested.
const cdnOrigin = computed(() => {
  const first = index.value?.exercises.find(exercise => exercise.imageUrl)?.imageUrl
  try {
    return first ? new URL(first).origin : null
  }
  catch {
    return null
  }
})

useHead(() => ({
  link: cdnOrigin.value
    ? [{ rel: 'preconnect', href: cdnOrigin.value, crossorigin: 'anonymous' as const }]
    : [],
}))

useLiftagStructuredData(() => [
  liftagOrganization,
  liftagSoftwareApplication,
  liftagWebPage({
    path: canonicalPath.value,
    name: chrome.indexWebPageName,
    description: chrome.indexSeoDescription,
    type: 'CollectionPage',
    inLanguage: isSk ? 'sk' : 'en',
  }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: '/' },
    { name: chrome.libraryCrumb, path: indexPath },
  ]),
  liftagItemList({
    name: chrome.muscleGroupsName,
    items: MUSCLE_HUBS.map(hub => ({
      name: muscleDisplayName(hub.slug, hub.name, locale),
      url: `https://liftag.fit${muscleChipPath(hub.slug, locale)}`,
    })),
  }),
  liftagItemList({
    name: chrome.libraryCrumb,
    items: [...sliced.value.visiblePrimary, ...sliced.value.visibleSecondary].map(exercise => ({
      name: exercise.name,
      url: `https://liftag.fit${exercisePath(exercise.slug, locale)}`,
    })),
  }),
])
</script>

<template>
  <div ref="rootEl" class="ex-index" :class="{ 'is-search-open': searchOpen }">
    <div class="catalog-body">
      <header class="ex-hero container">
        <div>
          <p class="ex-eyebrow">{{ chrome.indexEyebrow }}</p>
          <h1 class="display ex-title">{{ chrome.indexTitleLine1 }}<br><span class="lime">{{ chrome.indexTitleLime }}</span></h1>
        </div>
        <div class="ex-hero__note">
          <p class="ex-lead">
            {{ chrome.indexLead }}
          </p>

          <p v-if="index" class="ex-stats">
            <span>{{ chrome.statExercises(index.exercises.length) }}</span>
            <span class="ex-stats-dot" aria-hidden="true">·</span>
            <NuxtLink :to="siteLocalePath('/machines', locale)" class="ex-stats-link">{{ chrome.statMachines(index.machines.length) }}</NuxtLink>
            <span class="ex-stats-dot" aria-hidden="true">·</span>
            <span>{{ chrome.statMuscles(index.categories.filter(c => c.slug !== 'cardio').length) }}</span>
          </p>
        </div>
      </header>

      <div class="container ex-library">
        <div class="ex-search-anchor">
          <div class="ex-search-shell">
            <div class="container ex-search-tools">
              <div class="ex-search-row">
                <CatalogSearch
                  v-model="query"
                  :placeholder="chrome.searchPlaceholder"
                  :ariaLabel="chrome.searchAria"
                  :clear-aria-label="chrome.clearSearchAria"
                  class="ex-search"
                  @focus="activateSearch"
                  @blur="deactivateSearch"
                />
                <button
                  v-if="searchOpen"
                  type="button"
                  class="ex-search-cancel"
                  @click="closeSearch"
                >
                  {{ chrome.cancel }}
                </button>
              </div>

              <nav v-if="categories.length" class="ex-chips" :aria-label="chrome.browseMusclesAria">
                <NuxtLink
                  :to="chipTo()"
                  class="ex-chip"
                  :class="{ 'is-active': !isSk || !muscleFilter }"
                  :aria-current="!isSk || !muscleFilter ? 'page' : undefined"
                >
                  {{ chrome.all }}
                </NuxtLink>
                <NuxtLink
                  v-for="category in categories"
                  :key="category.slug"
                  :to="chipTo(category.slug)"
                  class="ex-chip"
                  :class="{ 'is-active': isSk && muscleFilter === category.slug, 'is-empty': !categoryCounts.get(category.slug) }"
                  :aria-current="isSk && muscleFilter === category.slug ? 'page' : undefined"
                >
                  {{ categoryNames.get(category.slug) }}
                  <span class="ex-chip__count">{{ categoryCounts.get(category.slug) ?? 0 }}</span>
                </NuxtLink>
              </nav>
            </div>
          </div>
        </div>

        <section
          ref="resultsEl"
          class="container ex-results"
          :aria-label="chrome.resultsAria"
          @touchmove.passive="onResultsTouchMove"
        >
          <!-- Always mounted, so a screen reader hears the count change while typing. -->
          <p class="ex-status" :class="{ 'sr-only': !query || filtered.length === 0 }" role="status">{{ query && index ? chrome.statExercises(filtered.length) : '' }}</p>

          <div v-if="error" class="ex-empty">
            <p>{{ chrome.loadError }}</p>
            <button type="button" class="btn-ghost" @click="() => refresh()"><HoloPill />{{ chrome.tryAgain }}</button>
          </div>

          <div v-else-if="index && filtered.length === 0" class="ex-empty">
            <p>{{ chrome.noMatchLead }} <strong v-if="query">“{{ query }}”</strong><template v-else>{{ chrome.thisFilter }}</template>.</p>
            <button type="button" class="btn-ghost" @click="query = ''"><HoloPill />{{ chrome.clearSearch }}</button>
          </div>

          <template v-else>
            <div class="ex-grid" :class="{ 'has-lead': hasLead }">
              <CatalogExerciseTile
                v-for="(exercise, position) in sliced.visiblePrimary"
                :key="exercise.id"
                :to="exercisePath(exercise.slug, locale)"
                :name="exercise.name"
                :image-url="exercise.imageUrl"
                :label="exercise.primaryCategory ? categoryNames.get(exercise.primaryCategory) : null"
                :has-video="exercise.hasVideo"
                :preview-video-url="exercise.previewVideoUrl"
                :priority="hasLead && position === 0"
              />
              <CatalogMuscleSplit
                v-if="sliced.showSplit"
                :label="chrome.alsoTrains(filterMuscleName)"
                :count="grouped.secondary.length"
                :leading="sliced.visiblePrimary.length === 0"
              />
              <CatalogExerciseTile
                v-for="exercise in sliced.visibleSecondary"
                :key="exercise.id"
                :to="exercisePath(exercise.slug, locale)"
                :name="exercise.name"
                :image-url="exercise.imageUrl"
                :label="exercise.primaryCategory ? categoryNames.get(exercise.primaryCategory) : null"
                :has-video="exercise.hasVideo"
                :preview-video-url="exercise.previewVideoUrl"
              />
            </div>
            <CatalogPagination :next-path="nextPath" :previous-path="previousPath" :remaining="Math.max(0, filtered.length - end)" :locale="locale" @more="showMore" />
          </template>
        </section>
      </div>

      <section class="ex-machines-band">
        <div class="container ex-machines-band__inner">
          <div class="ex-machines-band__text">
            <p class="ex-machines-band__eyebrow">{{ chrome.exerciseBandEyebrow }}</p>
            <h2 class="display ex-machines-band__title">{{ chrome.exerciseBandLead }}<span class="lime">{{ chrome.exerciseBandLime }}</span></h2>
            <p class="ex-machines-band__copy">{{ chrome.exerciseBandCopy }}</p>
            <NuxtLink :to="siteLocalePath('/machines', locale)" class="btn-primary ex-machines-band__cta">{{ chrome.exerciseBandCta }}</NuxtLink>
          </div>
          <img
            v-if="bandPhoto"
            class="ex-machines-band__photo"
            :src="bandPhoto"
            alt=""
            loading="lazy"
            decoding="async"
          >
        </div>
      </section>
    </div>

    <AppCtaBar :message="chrome.indexCta" />
  </div>
</template>

<style scoped>
.ex-index {
  --dim: color-mix(in oklab, var(--liftag-chalk) 70%, transparent);
  /* SiteNav's resting height. Static on purpose: --liftag-nav-h is measured,
     and padding must not move when it is published. */
  --nav-clear: calc(73px + var(--liftag-safe-top));
  min-height: var(--liftag-stable-vh);
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}

.ex-hero {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 24px 48px;
  align-items: end;
  padding-top: calc(var(--nav-clear) + clamp(32px, 4.4vw, 64px));
  padding-bottom: 32px;
}

.ex-eyebrow {
  margin: 0 0 14px;
  color: var(--dim);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.ex-title {
  font-size: clamp(56px, 7vw, 100px);
}

.ex-lead {
  max-width: 52ch;
  margin: 0;
  font-size: 18px;
  line-height: 1.55;
}

.ex-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0 8px;
  align-items: center;
  margin: 14px 0 0;
  color: var(--dim);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.6;
}

.ex-stats > :not(.ex-stats-dot) {
  white-space: nowrap;
}

.ex-stats-link {
  color: var(--liftag-chalk);
  text-decoration: underline;
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.ex-stats-link:hover {
  color: var(--liftag-primary);
}

/* Below the rail breakpoint the wrapper dissolves, so the search bar stays a
   direct layout child of the catalog body, that is what lets it pin for the whole results
   scroll on a phone and lets the full-screen search mode lay the catalog body out as a
   flex column. */
.ex-library {
  display: contents;
}

.ex-search-tools {
  padding-top: 12px;
  padding-bottom: 8px;
}

.ex-search-row {
  display: flex;
  gap: 6px;
  align-items: center;
}

.ex-search {
  flex: 1 1 auto;
}

/* Rendered only while the full-screen search mode is open (phone only). */
.ex-search-cancel {
  flex: 0 0 auto;
  min-height: 44px;
  padding: 0 0 0 12px;
  border: none;
  background: transparent;
  color: var(--liftag-primary);
  font-family: var(--liftag-font-body);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.ex-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding-top: 12px;
}

.ex-chip {
  display: inline-flex;
  flex: 0 0 auto;
  gap: 8px;
  align-items: center;
  min-height: 38px;
  padding: 0 12px;
  border-radius: 4px;
  color: var(--liftag-chalk);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  text-decoration: none;
  white-space: nowrap;
}

.ex-chip:hover {
  background: color-mix(in oklab, var(--liftag-chalk) 12%, transparent);
}

.ex-chip:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: -2px;
}

.ex-chip.is-active {
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}

.ex-chip.is-active:focus-visible {
  outline-color: var(--liftag-ink);
  outline-offset: -5px;
}

.ex-chip__count {
  color: var(--dim);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.ex-chip.is-active .ex-chip__count {
  color: inherit;
}

/* No match for the current search: still a way out, but not the next step. */
.ex-chip.is-empty:not(.is-active) {
  color: var(--dim);
}

.ex-results {
  padding-top: 24px;
  padding-bottom: 72px;
}

.ex-status {
  margin: 0 0 16px;
  color: var(--dim);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.4;
}

.ex-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px 20px;
}

.ex-empty {
  display: grid;
  gap: 20px;
  justify-items: start;
  padding: 40px 0 72px;
}

.ex-empty p {
  margin: 0;
  font-size: 20px;
  line-height: 1.5;
}

/* Chalk is the reading surface; the photo keeps its own black ground on it. */
.ex-machines-band {
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}

.ex-machines-band__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 32px 56px;
  align-items: center;
  padding-top: 64px;
  padding-bottom: 64px;
}

.ex-machines-band__text {
  display: grid;
  justify-items: start;
}

.ex-machines-band__eyebrow {
  margin: 0 0 14px;
  font-size: 14px;
  font-weight: 600;
}

.ex-machines-band__title {
  font-size: clamp(38px, 4.6vw, 64px);
}

/* Lime text has no contrast on chalk, so here it works as a highlighter. */
.ex-machines-band__title .lime {
  padding: 0 0.12em;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.ex-machines-band__copy {
  max-width: 46ch;
  margin: 20px 0 28px;
  font-size: 18px;
  line-height: 1.55;
}

.ex-machines-band__cta {
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  text-decoration: none;
}

.ex-machines-band__cta:focus-visible {
  outline: 2px solid var(--liftag-ink);
  outline-offset: 3px;
}

.ex-machines-band__photo {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  object-fit: cover;
}

/* The most popular lift opens the unfiltered library at four cells. One lead
   plus the other 47 on a page fills 17 rows of three with no hole at the end. */
@media (min-width: 769px) {
  .ex-grid.has-lead :deep(.ex-tile:first-child) {
    grid-column: span 2;
    grid-row: span 2;
  }

  .ex-grid.has-lead :deep(.ex-tile:first-child .ex-tile__media) {
    flex: 1 0 auto;
  }

  .ex-grid.has-lead :deep(.ex-tile:first-child .ex-tile__name) {
    font-family: var(--liftag-font-display);
    font-size: clamp(32px, 3.4vw, 46px);
    font-stretch: 76%;
    font-weight: 900;
    line-height: 1.08;
  }

  .ex-grid.has-lead :deep(.ex-tile:first-child .ex-tile__label) {
    font-size: 16px;
  }
}

/* Index rail: search and muscles stay beside the photos for the whole scroll. */
@media (min-width: 1100px) {
  .ex-library {
    display: grid;
    grid-template-columns: 236px minmax(0, 1fr);
    column-gap: 44px;
    align-items: start;
  }

  .ex-search-anchor {
    position: sticky;
    top: calc(var(--liftag-nav-h) + 20px);
    max-height: calc(100vh - var(--liftag-nav-h) - 40px);
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--liftag-rule) transparent;
  }

  .ex-search-tools,
  .ex-results {
    width: auto;
    max-width: none;
    margin: 0;
    padding-right: 0;
    padding-left: 0;
  }

  .ex-search-tools,
  .ex-results {
    padding-top: 0;
  }

  .ex-search-tools {
    padding-bottom: 0;
  }

  /* With the page's scroll padding, this lines the results up with the rail. */
  .ex-results {
    scroll-margin-top: 17px;
  }

  .ex-chips {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 0;
    padding-top: 14px;
  }

  .ex-chip {
    justify-content: space-between;
    min-height: 37px;
  }
}

@media (max-width: 900px) {
  .ex-hero {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 768px) {
  .ex-hero {
    gap: 14px;
    padding-top: calc(var(--nav-clear) + 20px);
    padding-bottom: 12px;
  }

  .ex-eyebrow {
    margin-bottom: 10px;
    font-size: 13px;
  }

  .ex-title {
    font-size: clamp(44px, 14vw, 72px);
  }

  .ex-lead {
    font-size: 16px;
  }

  .ex-stats {
    margin-top: 10px;
    font-size: 14px;
  }

  /* Browsing state: the search workspace stays in normal flow and pins below
     the fixed nav for the full results scroll. --liftag-nav-h is the bar's
     measured height published by SiteNav (a hardcoded 76px left a visible gap
     under the nav's progress hairline). The top is a constant while scrolling
     - the old --liftag-vv-top keyboard term is gone; a JS-chased offset always
     lands a frame behind the compositor and read as the bar shivering. The
     keyboard case now belongs to the full-screen search mode below, where the
     input sits at the top of the layout viewport and the page scroll is
     locked, so the visual viewport never offsets in the first place. */
  .ex-search-anchor {
    position: sticky;
    top: var(--liftag-nav-h);
    z-index: 30;
  }

  /* Same flat ink as the page, so the pinned row is invisible until it has
     content scrolling under it. */
  .ex-search-shell {
    border-bottom: 1px solid var(--liftag-rule);
    background: var(--liftag-ink);
  }

  .ex-search-tools {
    padding-top: 8px;
    padding-bottom: 6px;
  }

  .ex-search {
    max-width: none;
  }

  .ex-search :deep(.cat-search__input) {
    padding-top: 12px;
    padding-bottom: 12px;
  }

  .ex-search :deep(.cat-search__clear) {
    width: 44px;
    height: 44px;
    margin-right: 0;
  }

  /* The muscle row scrolls edge to edge; its padding restores the gutter. */
  .ex-chips {
    --gutter-left: max(16px, var(--liftag-safe-left));
    --gutter-right: max(16px, var(--liftag-safe-right));
    flex-wrap: nowrap;
    gap: 2px;
    margin-right: calc(var(--gutter-right) * -1);
    margin-left: calc(var(--gutter-left) * -1);
    padding: 6px var(--gutter-right) 0 var(--gutter-left);
    overflow-x: auto;
    overscroll-behavior-inline: contain;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;
  }

  .ex-chips::-webkit-scrollbar {
    display: none;
  }

  .ex-chip {
    gap: 6px;
    min-height: 40px;
    font-size: 15px;
  }

  .ex-chip__count {
    font-size: 13px;
  }

  /* The margin is the pinned search bar's height, on top of the page's own
     scroll padding for the nav. */
  .ex-results {
    padding-top: 16px;
    padding-bottom: 40px;
    scroll-margin-top: 106px;
  }

  .ex-status {
    margin-bottom: 12px;
    font-size: 14px;
  }

  .ex-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 12px;
  }

  .ex-machines-band__inner {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .ex-machines-band__copy {
    margin: 14px 0 22px;
    font-size: 16px;
  }

  /* Full-screen search mode: the whole catalog body becomes a fixed flex column
     above the nav, the search row is its pinned header, and the results grid
     is an internal scroller. Nothing in here tracks the visual viewport while
     scrolling, which is what made the old keyboard-compensated sticky bar
     shiver. */
  .ex-index.is-search-open .catalog-body {
    position: fixed;
    inset: 0;
    z-index: 120;
    display: flex;
    flex-direction: column;
    background: var(--liftag-ink);
    animation: exSearchModeIn 200ms ease-out;
  }

  .ex-index.is-search-open .ex-hero,
  .ex-index.is-search-open .ex-machines-band,
  .ex-index.is-search-open :deep(.app-cta) {
    display: none;
  }

  .ex-index.is-search-open .ex-search-anchor {
    position: static;
    flex: 0 0 auto;
  }

  /* The overlay covers the nav, so its header row takes over the safe-area
     inset the nav normally absorbs. */
  .ex-index.is-search-open .ex-search-tools {
    padding-top: calc(var(--liftag-safe-top) + 10px);
  }

  /* --ex-kb-inset is the software keyboard's height, written from discrete
     visualViewport open/close resizes, so the tail of the list stays reachable
     while typing. */
  .ex-index.is-search-open .ex-results {
    flex: 1 1 auto;
    align-self: stretch;
    width: 100%;
    min-width: 0;
    min-height: 0;
    margin-right: 0;
    margin-left: 0;
    padding-top: 0;
    padding-bottom: calc(20px + var(--liftag-safe-bottom) + var(--ex-kb-inset, 0px));
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }

  .ex-index.is-search-open .ex-status:not(.sr-only) {
    margin: 0;
    padding: 12px 0 6px;
  }

  .ex-index.is-search-open .ex-grid {
    width: 100%;
    grid-template-columns: minmax(0, 1fr);
    justify-items: stretch;
    gap: 0;
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile) {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) 14px;
    gap: 14px;
    align-items: center;
    width: 100%;
    min-width: 0;
    padding: 8px 2px 8px 0;
    border-bottom: 1px solid var(--liftag-rule);
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile:active) {
    background: color-mix(in oklab, var(--liftag-chalk) 8%, transparent);
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile::after) {
    width: 8px;
    height: 8px;
    border-top: 2px solid var(--dim);
    border-right: 2px solid var(--dim);
    content: '';
    transform: rotate(45deg);
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile__media) {
    width: 96px;
    height: 72px;
    aspect-ratio: auto;
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile__body) {
    min-width: 0;
    padding: 0;
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile__name) {
    font-size: 16px;
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile__label) {
    overflow: hidden;
    font-size: 14px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ex-index.is-search-open .ex-grid :deep(.ex-tile__play) {
    right: 4px;
    bottom: 4px;
    width: 22px;
    height: 22px;
  }

  .ex-index.is-search-open .ex-grid :deep(.cat-split) {
    margin: 0;
    padding: 24px 0 10px;
    border-top: 0;
  }
}

/* The transform clears at animation end (no fill), so the fixed overlay is
   not left inside a transform containing block. */
@keyframes exSearchModeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }

  to {
    opacity: 1;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ex-index.is-search-open .catalog-body {
    animation: none;
  }
}
</style>
