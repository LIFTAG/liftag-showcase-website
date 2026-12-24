<script setup lang="ts">
import { en, sk } from '~/i18n/messages/muscles'
import type { CatalogIndexExercise } from '~/types/catalog'
import { catalogChrome } from '~/utils/catalogCopy'
import { muscleDisplayName } from '~/utils/catalogLocale'
definePageMeta({ key: route => route.fullPath.split('#')[0] })

const route = useRoute()
const param = String(route.params.slug)
const { locale, href } = useSiteLocale()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const hub = muscleHubForLocale(param, locale.value)

if (!hub) {
  throw createError({ statusCode: 404, statusMessage: 'Muscle group not found', fatal: true })
}

const chrome = catalogChrome(locale.value)
const { data: index, error, refresh } = await useCatalogIndex(locale)
if (import.meta.server && error.value) {
  throw createError({ statusCode: 503, statusMessage: 'Exercise catalog temporarily unavailable' })
}

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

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
const chipsEl = ref<HTMLElement | null>(null)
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

// Centre the current muscle in the phone's chip row. Moves the row only:
// scrollIntoView may scroll the page as well.
function centreActiveChip() {
  const row = chipsEl.value
  const chip = row?.querySelector<HTMLElement>('.is-active')
  if (!row || !chip) return
  const rowBox = row.getBoundingClientRect()
  const chipBox = chip.getBoundingClientRect()
  row.scrollLeft += chipBox.left - rowBox.left - (rowBox.width - chipBox.width) / 2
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
  root.style.setProperty('--mu-kb-inset', `${inset >= KEYBOARD_MIN_INSET_PX ? inset : 0}px`)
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

  nextTick(centreActiveChip)
})

onBeforeUnmount(() => {
  unlockBodyScroll()
  if (mobileQuery && onMobileChange) mobileQuery.removeEventListener('change', onMobileChange)
  if (onViewportResize) window.visualViewport?.removeEventListener('resize', onViewportResize)
})

const categories = computed(() => (index.value?.categories ?? []).filter(category => isMuscleSlug(category.slug)))
const categoryNames = computed(() => {
  const names = new Map<string, string>()
  for (const category of categories.value) names.set(category.slug, muscleDisplayName(category.slug, category.name, locale.value))
  return names
})

// The catalog's own category photo, which highlights the muscle on the lifter.
const heroPhoto = computed(() => categories.value.find(category => category.slug === hub.slug)?.imageUrl ?? null)

const matching = computed(() => {
  const rows = index.value?.exercises ?? []
  const tokens = normalizeCatalogQuery(query.value).split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return rows
  return rows.filter((exercise) => {
    const haystack = normalizeCatalogQuery(`${exercise.name} ${exercise.aliases ?? ''}`)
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

const allForMuscle = computed(() =>
  partitionExercisesByMuscle(index.value?.exercises ?? [], hub.slug),
)
const exercises = computed(() => [...allForMuscle.value.primary, ...allForMuscle.value.secondary])

const grouped = computed(() => partitionExercisesByMuscle(matching.value, hub.slug))

// Every lift on this page trains this muscle, so a label with only its name
// says nothing. Add the others: primary first, then this muscle, then the rest.
const TILE_LABEL_MUSCLES = 3
function tileLabel(exercise: CatalogIndexExercise): string | null {
  const slugs = [
    ...(exercise.primaryCategory ? [exercise.primaryCategory] : []),
    ...(exercise.categories.includes(hub!.slug) ? [hub!.slug] : []),
    ...exercise.categories,
  ]
  const names = [...new Set(slugs)].flatMap(slug => categoryNames.value.get(slug) ?? [])
  return names.slice(0, TILE_LABEL_MUSCLES).join(', ') || null
}

// Muscle links and "All" keep the current search.
function withQuery(target: string): string {
  return catalogPagePath(target, 1, { q: query.value })
}

const filtered = computed(() => [...grouped.value.primary, ...grouped.value.secondary])
const path = href(musclePath(hub.slug))
const { page, offset, end, visibleCount, canonicalPath, nextPath, previousPath, reset, showMore } = useCatalogPagination({
  path,
  total: () => filtered.value.length,
  filters: () => ({ q: query.value }),
})
const sliced = computed(() =>
  catalogPageGroups(grouped.value.primary, grouped.value.secondary, offset.value, visibleCount.value),
)
const listForSchema = computed(() => [...sliced.value.visiblePrimary, ...sliced.value.visibleSecondary])

const otherHubs = muscleHubsForLocale(locale.value).filter(item => item.slug !== hub.slug)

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
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
  nextTick(revealResults)
})

useLiftagSeo(() => ({
  title: page.value > 1
    ? `${hub.name} ${chrome.breadcrumbExercises.toLocaleLowerCase(locale.value)} · ${locale.value === 'sk' ? 'Strana' : 'Page'} ${page.value} | LIFTAG`
    : `${hub.name} ${t('hubSeoSuffix')} | LIFTAG`,
  description: hub.description,
  path: canonicalPath.value,
  noindex: Boolean(query.value || error.value),
  followLinks: true,
}))

const cdnOrigin = computed(() => {
  const first = exercises.value.find(exercise => exercise.imageUrl)?.imageUrl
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
    name: hub.headline,
    description: hub.description,
    type: 'CollectionPage',
  }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: '/' },
    { name: chrome.libraryCrumb, path: href('/exercises') },
    { name: t('muscles'), path: href('/muscles') },
    { name: hub.name, path },
  ]),
  liftagItemList({
    name: `${hub.headline} | LIFTAG`,
    items: listForSchema.value.map(exercise => ({
      name: exercise.name,
      url: `https://liftag.fit${href(`/exercises/${exercise.slug}`)}`,
    })),
  }),
])
</script>

<template>
  <div ref="rootEl" class="mu-hub" :class="{ 'is-search-open': searchOpen }">
    <div class="catalog-body">
      <header class="mu-hero container" :class="{ 'has-photo': heroPhoto }">
        <div>
          <nav class="mu-breadcrumb" :aria-label="t('breadcrumbAria')">
            <NuxtLink :to="href('/exercises')" class="mu-crumb">{{ chrome.breadcrumbExercises }}</NuxtLink>
            <span class="mu-crumb-sep" aria-hidden="true">/</span>
            <NuxtLink :to="href('/muscles')" class="mu-crumb">{{ t('muscles') }}</NuxtLink>
          </nav>
          <h1 class="display mu-title">{{ hub.headline }} <span class="lime">{{ t('logThem') }}</span></h1>
          <p class="mu-lead">{{ hub.intro }}</p>
          <p class="mu-stats">
            <span>{{ chrome.statExercises(exercises.length) }}</span>
            <span class="mu-stats-dot" aria-hidden="true">·</span>
            <NuxtLink :to="href('/exercises')" class="mu-stats-link">{{ chrome.libraryCrumb }}</NuxtLink>
            <span class="mu-stats-dot" aria-hidden="true">·</span>
            <NuxtLink :to="href('/machines')" class="mu-stats-link">{{ t('machines') }}</NuxtLink>
          </p>
        </div>
        <!-- Lazy, so phones and tablets, which hide the plate, never fetch it. -->
        <span v-if="heroPhoto" class="mu-hero__photo">
          <img :src="heroPhoto" alt="" loading="lazy" decoding="async">
        </span>
      </header>

      <div class="container mu-library">
        <div class="mu-search-anchor">
          <div class="mu-search-shell">
            <div class="container mu-search-tools">
              <div class="mu-search-row">
                <CatalogSearch
                  v-model="query"
                  :placeholder="chrome.searchPlaceholder"
                  :ariaLabel="chrome.searchAria"
                  :clear-aria-label="chrome.clearSearchAria"
                  class="mu-search"
                  @focus="activateSearch"
                  @blur="deactivateSearch"
                />
                <button
                  v-if="searchOpen"
                  type="button"
                  class="mu-search-cancel"
                  @click="closeSearch"
                >
                  {{ chrome.cancel }}
                </button>
              </div>

              <nav v-if="categories.length" ref="chipsEl" class="mu-chips" :aria-label="chrome.browseMusclesAria">
                <NuxtLink :to="withQuery(href('/exercises'))" class="mu-chip">
                  {{ chrome.all }}
                  <span v-if="query" class="mu-chip__count">{{ matching.length }}</span>
                </NuxtLink>
                <NuxtLink
                  v-for="category in categories"
                  :key="category.slug"
                  :to="withQuery(href(musclePath(category.slug)))"
                  class="mu-chip"
                  :class="{ 'is-active': category.slug === hub.slug, 'is-empty': !categoryCounts.get(category.slug) }"
                  :aria-current="category.slug === hub.slug ? 'page' : undefined"
                >
                  {{ categoryNames.get(category.slug) }}
                  <span class="mu-chip__count">{{ categoryCounts.get(category.slug) ?? 0 }}</span>
                </NuxtLink>
              </nav>
            </div>
          </div>
        </div>

        <section
          ref="resultsEl"
          class="container mu-results"
          :aria-label="`${hub.name} ${chrome.resultsAria.toLocaleLowerCase(locale)}`"
          @touchmove.passive="onResultsTouchMove"
        >
          <!-- Always mounted, so a screen reader hears the count change while typing. -->
          <p class="mu-status" :class="{ 'sr-only': !query || filtered.length === 0 }" role="status">{{ query && index ? chrome.statExercises(filtered.length) : '' }}</p>

          <div v-if="error" class="mu-empty">
            <p>{{ chrome.loadError }}</p>
            <button type="button" class="btn-ghost" @click="() => refresh()"><HoloPill />{{ chrome.tryAgain }}</button>
          </div>

          <div v-else-if="index && exercises.length === 0" class="mu-empty">
            <p>{{ chrome.noMatchLead }} {{ hub.name.toLocaleLowerCase(locale) }}.</p>
            <NuxtLink :to="href('/exercises')" class="btn-ghost"><HoloPill />{{ chrome.browseExercises }}</NuxtLink>
          </div>

          <div v-else-if="index && filtered.length === 0" class="mu-empty">
            <p>{{ chrome.noMatchLead }} <strong v-if="query">“{{ query }}”</strong><template v-else>{{ chrome.thisFilter }}</template>.</p>
            <div class="mu-empty__actions">
              <!-- The search misses this muscle but hits others: go there with it. -->
              <NuxtLink v-if="matching.length > 0" :to="withQuery(href('/exercises'))" class="btn-ghost"><HoloPill />{{ chrome.libraryCrumb }} ({{ matching.length }})</NuxtLink>
              <button type="button" class="btn-ghost" @click="query = ''"><HoloPill />{{ chrome.clearSearch }}</button>
            </div>
          </div>

          <template v-else>
            <div class="mu-grid">
              <CatalogExerciseTile
                v-for="exercise in sliced.visiblePrimary"
                :key="exercise.id"
                :to="href(`/exercises/${exercise.slug}`)"
                :name="exercise.name"
                :image-url="exercise.imageUrl"
                :label="tileLabel(exercise)"
                :has-video="exercise.hasVideo"
                :preview-video-url="exercise.previewVideoUrl"
              />
              <CatalogMuscleSplit
                v-if="sliced.showSplit"
                :label="chrome.alsoTrains(hub.name)"
                :count="grouped.secondary.length"
                :leading="sliced.visiblePrimary.length === 0"
              />
              <CatalogExerciseTile
                v-for="exercise in sliced.visibleSecondary"
                :key="exercise.id"
                :to="href(`/exercises/${exercise.slug}`)"
                :name="exercise.name"
                :image-url="exercise.imageUrl"
                :label="tileLabel(exercise)"
                :has-video="exercise.hasVideo"
                :preview-video-url="exercise.previewVideoUrl"
              />
            </div>
            <CatalogPagination :next-path="nextPath" :previous-path="previousPath" :remaining="Math.max(0, filtered.length - end)" :locale="locale" @more="showMore" />
          </template>
        </section>
      </div>

      <section class="mu-others" :aria-label="t('otherAria')">
        <div class="container mu-others__inner">
          <h2 class="display mu-others__title">{{ t('otherHeading') }}</h2>
          <ul class="mu-others__list">
            <li v-for="item in otherHubs" :key="item.slug">
              <NuxtLink :to="href(musclePath(item.slug))" class="mu-others__link">{{ item.name }}</NuxtLink>
            </li>
          </ul>
        </div>
      </section>
    </div>

    <AppCtaBar :message="t('cta', { name: hub.name.toLocaleLowerCase(locale) })" />
  </div>
</template>

<style scoped>
.mu-hub {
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
  gap: 24px 48px;
  align-items: end;
  padding-top: calc(var(--nav-clear) + 28px);
  padding-bottom: 36px;
}

.mu-hero.has-photo {
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
}

.mu-hero__photo {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 4px;
  background: #000;
}

.mu-hero__photo img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.mu-breadcrumb {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 18px;
}

.mu-crumb {
  color: var(--dim);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
  text-decoration: none;
}

.mu-crumb:hover {
  color: var(--liftag-primary);
}

.mu-crumb:focus-visible,
.mu-stats-link:focus-visible {
  border-radius: 2px;
  outline: 2px solid var(--liftag-primary);
  outline-offset: 4px;
}

.mu-crumb-sep {
  color: var(--dim);
  font-size: 14px;
}

.mu-title {
  font-size: clamp(52px, 6vw, 88px);
}

.mu-title .lime {
  display: block;
}

.mu-lead {
  max-width: 52ch;
  margin: 20px 0 0;
  font-size: 18px;
  line-height: 1.55;
}

.mu-stats {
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

.mu-stats > :not(.mu-stats-dot) {
  white-space: nowrap;
}

.mu-stats-link {
  color: var(--liftag-chalk);
  text-decoration: underline;
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.mu-stats-link:hover {
  color: var(--liftag-primary);
}

/* Below the rail breakpoint the wrapper dissolves, so the search bar stays a
   direct layout child of the catalog body, that is what lets it pin for the whole results
   scroll on a phone and lets the full-screen search mode lay the catalog body out as a
   flex column. */
.mu-library {
  display: contents;
}

.mu-search-tools {
  padding-top: 12px;
  padding-bottom: 8px;
}

.mu-search-row {
  display: flex;
  gap: 6px;
  align-items: center;
}

.mu-search {
  flex: 1 1 auto;
}

/* Rendered only while the full-screen search mode is open (phone only). */
.mu-search-cancel {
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

.mu-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding-top: 12px;
}

.mu-chip {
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

.mu-chip:hover {
  background: color-mix(in oklab, var(--liftag-chalk) 12%, transparent);
}

.mu-chip:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: -2px;
}

.mu-chip.is-active {
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}

.mu-chip.is-active:focus-visible {
  outline-color: var(--liftag-ink);
  outline-offset: -5px;
}

.mu-chip__count {
  color: var(--dim);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.mu-chip.is-active .mu-chip__count {
  color: inherit;
}

/* No match for the current search: still a way out, but not the next step. */
.mu-chip.is-empty:not(.is-active) {
  color: var(--dim);
}

.mu-results {
  padding-top: 24px;
  padding-bottom: 72px;
}

.mu-status {
  margin: 0 0 16px;
  color: var(--dim);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.4;
}

.mu-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px 20px;
}

.mu-empty {
  display: grid;
  gap: 20px;
  justify-items: start;
  padding: 40px 0 72px;
}

.mu-empty__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.mu-empty .btn-ghost {
  text-decoration: none;
}

.mu-empty p {
  margin: 0;
  font-size: 20px;
  line-height: 1.5;
}

/* The way on, at the end of a long list: chalk, like the band that closes the
   exercise and machine indexes. */
.mu-others {
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}

.mu-others__inner {
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: 24px 56px;
  align-items: start;
  padding-top: 56px;
  padding-bottom: 56px;
}

.mu-others__title {
  font-size: clamp(34px, 3.8vw, 52px);
}

.mu-others__list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  column-gap: 24px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.mu-others__link {
  display: flex;
  align-items: center;
  min-height: 48px;
  border-bottom: 1px solid color-mix(in oklab, var(--liftag-ink) 22%, transparent);
  color: inherit;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.25;
  text-decoration: none;
}

.mu-others__link:hover {
  box-shadow: inset 0 -3px 0 var(--liftag-ink);
}

.mu-others__link:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--liftag-ink);
  outline-offset: 2px;
}

/* Index rail: search and muscles stay beside the photos for the whole scroll. */
@media (min-width: 1100px) {
  .mu-library {
    display: grid;
    grid-template-columns: 236px minmax(0, 1fr);
    column-gap: 44px;
    align-items: start;
  }

  .mu-search-anchor {
    position: sticky;
    top: calc(var(--liftag-nav-h) + 20px);
    max-height: calc(100vh - var(--liftag-nav-h) - 40px);
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--liftag-rule) transparent;
  }

  .mu-search-tools,
  .mu-results {
    width: auto;
    max-width: none;
    margin: 0;
    padding-right: 0;
    padding-left: 0;
  }

  .mu-search-tools,
  .mu-results {
    padding-top: 0;
  }

  .mu-search-tools {
    padding-bottom: 0;
  }

  /* With the page's scroll padding, this lines the results up with the rail. */
  .mu-results {
    scroll-margin-top: 17px;
  }

  .mu-chips {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 0;
    padding-top: 14px;
  }

  .mu-chip {
    justify-content: space-between;
    min-height: 37px;
  }
}

@media (max-width: 900px) {
  .mu-hero.has-photo {
    grid-template-columns: minmax(0, 1fr);
  }

  /* The first exercises matter more than the plate once the page is one column. */
  .mu-hero__photo {
    display: none;
  }
}

@media (max-width: 768px) {
  .mu-hero {
    gap: 14px;
    padding-top: calc(var(--nav-clear) + 20px);
    padding-bottom: 12px;
  }

  .mu-breadcrumb {
    margin-bottom: 12px;
  }

  /* A step below the index pages: these headlines carry the muscle's name. */
  .mu-title {
    font-size: clamp(40px, 12vw, 64px);
  }

  .mu-lead {
    margin-top: 14px;
    font-size: 16px;
  }

  .mu-stats {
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
  .mu-search-anchor {
    position: sticky;
    top: var(--liftag-nav-h);
    z-index: 30;
  }

  /* Same flat ink as the page, so the pinned row is invisible until it has
     content scrolling under it. */
  .mu-search-shell {
    border-bottom: 1px solid var(--liftag-rule);
    background: var(--liftag-ink);
  }

  .mu-search-tools {
    padding-top: 8px;
    padding-bottom: 6px;
  }

  .mu-search {
    max-width: none;
  }

  .mu-search :deep(.cat-search__input) {
    padding-top: 12px;
    padding-bottom: 12px;
  }

  .mu-search :deep(.cat-search__clear) {
    width: 44px;
    height: 44px;
    margin-right: 0;
  }

  /* The muscle row scrolls edge to edge; its padding restores the gutter. */
  .mu-chips {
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

  .mu-chips::-webkit-scrollbar {
    display: none;
  }

  .mu-chip {
    gap: 6px;
    min-height: 40px;
    font-size: 15px;
  }

  .mu-chip__count {
    font-size: 13px;
  }

  /* The margin is the pinned search bar's height, on top of the page's own
     scroll padding for the nav. */
  .mu-results {
    padding-top: 16px;
    padding-bottom: 40px;
    scroll-margin-top: 106px;
  }

  .mu-status {
    margin-bottom: 12px;
    font-size: 14px;
  }

  .mu-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 12px;
  }

  .mu-others__inner {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .mu-others__list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 20px;
  }

  .mu-others__link {
    font-size: 17px;
  }

  /* Full-screen search mode: the whole catalog body becomes a fixed flex column
     above the nav, the search row is its pinned header, and the results grid
     is an internal scroller. Nothing in here tracks the visual viewport while
     scrolling, which is what made the old keyboard-compensated sticky bar
     shiver. */
  .mu-hub.is-search-open .catalog-body {
    position: fixed;
    inset: 0;
    z-index: 120;
    display: flex;
    flex-direction: column;
    background: var(--liftag-ink);
    animation: muSearchModeIn 200ms ease-out;
  }

  .mu-hub.is-search-open .mu-hero,
  .mu-hub.is-search-open .mu-others,
  .mu-hub.is-search-open :deep(.app-cta) {
    display: none;
  }

  .mu-hub.is-search-open .mu-search-anchor {
    position: static;
    flex: 0 0 auto;
  }

  /* The overlay covers the nav, so its header row takes over the safe-area
     inset the nav normally absorbs. */
  .mu-hub.is-search-open .mu-search-tools {
    padding-top: calc(var(--liftag-safe-top) + 10px);
  }

  /* --mu-kb-inset is the software keyboard's height, written from discrete
     visualViewport open/close resizes, so the tail of the list stays reachable
     while typing. */
  .mu-hub.is-search-open .mu-results {
    flex: 1 1 auto;
    align-self: stretch;
    width: 100%;
    min-width: 0;
    min-height: 0;
    margin-right: 0;
    margin-left: 0;
    padding-top: 0;
    padding-bottom: calc(20px + var(--liftag-safe-bottom) + var(--mu-kb-inset, 0px));
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }

  .mu-hub.is-search-open .mu-status:not(.sr-only) {
    margin: 0;
    padding: 12px 0 6px;
  }

  .mu-hub.is-search-open .mu-grid {
    width: 100%;
    grid-template-columns: minmax(0, 1fr);
    justify-items: stretch;
    gap: 0;
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile) {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) 14px;
    gap: 14px;
    align-items: center;
    width: 100%;
    min-width: 0;
    padding: 8px 2px 8px 0;
    border-bottom: 1px solid var(--liftag-rule);
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile:active) {
    background: color-mix(in oklab, var(--liftag-chalk) 8%, transparent);
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile::after) {
    width: 8px;
    height: 8px;
    border-top: 2px solid var(--dim);
    border-right: 2px solid var(--dim);
    content: '';
    transform: rotate(45deg);
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile__media) {
    width: 96px;
    height: 72px;
    aspect-ratio: auto;
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile__body) {
    min-width: 0;
    padding: 0;
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile__name) {
    font-size: 16px;
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile__label) {
    overflow: hidden;
    font-size: 14px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .mu-hub.is-search-open .mu-grid :deep(.ex-tile__play) {
    right: 4px;
    bottom: 4px;
    width: 22px;
    height: 22px;
  }

  .mu-hub.is-search-open .mu-grid :deep(.cat-split) {
    margin: 0;
    padding: 24px 0 10px;
    border-top: 0;
  }
}

/* The transform clears at animation end (no fill), so the fixed overlay is
   not left inside a transform containing block. */
@keyframes muSearchModeIn {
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
  .mu-hub.is-search-open .catalog-body {
    animation: none;
  }
}
</style>
