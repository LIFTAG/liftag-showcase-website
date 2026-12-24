<script setup lang="ts">
import type { CatalogIndexMachine } from '~/types/catalog'
import { catalogChrome } from '~/utils/catalogCopy'
import { muscleDisplayName } from '~/utils/catalogLocale'
definePageMeta({ key: route => route.fullPath.split('#')[0] })

const { locale, href } = useSiteLocale()
const chrome = catalogChrome(locale.value)
const description = chrome.machineSeoDescription

const route = useRoute()

const { data: index, error, refresh } = await useCatalogIndex(locale)
if (import.meta.server && error.value) {
  throw createError({ statusCode: 503, statusMessage: 'Machine catalog temporarily unavailable' })
}

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const muscle = ref(typeof route.query.muscle === 'string' ? route.query.muscle : '')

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
  root.style.setProperty('--ma-kb-inset', `${inset >= KEYBOARD_MIN_INSET_PX ? inset : 0}px`)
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

  if (muscle.value) nextTick(centreActiveChip)
})

onBeforeUnmount(() => {
  unlockBodyScroll()
  if (mobileQuery && onMobileChange) mobileQuery.removeEventListener('change', onMobileChange)
  if (onViewportResize) window.visualViewport?.removeEventListener('resize', onViewportResize)
})

const categories = computed(() => index.value?.categories ?? [])
const categoryNames = computed(() => {
  const names = new Map<string, string>()
  for (const category of categories.value) names.set(category.slug, muscleDisplayName(category.slug, category.name, locale.value))
  return names
})

const matching = computed<CatalogIndexMachine[]>(() => {
  const rows = index.value?.machines ?? []
  const tokens = normalizeCatalogQuery(query.value).split(/\s+/).filter(Boolean)
  if (tokens.length === 0) return rows
  return rows.filter((machine) => {
    const haystack = normalizeCatalogQuery(machine.name)
    return tokens.every(token => haystack.includes(token))
  })
})

// Counts follow the search, so the muscle list shows where the matches are.
const machineCategoryCounts = computed(() => {
  const counts = new Map<string, number>()
  for (const machine of matching.value) {
    for (const slug of new Set(machine.categories)) {
      counts.set(slug, (counts.get(slug) ?? 0) + 1)
    }
  }
  return counts
})

const filtered = computed<CatalogIndexMachine[]>(() => muscle.value
  ? matching.value.filter(machine => machine.categories.includes(muscle.value))
  : matching.value)

// Most machines train several muscles. Name up to three, the filtered one
// first, so a tile never contradicts the filter it is listed under.
const MACHINE_LABEL_MUSCLES = 3
function machineLabel(machine: CatalogIndexMachine): string | null {
  const slugs = machine.categories.includes(muscle.value)
    ? [muscle.value, ...machine.categories]
    : machine.categories
  const names = [...new Set(slugs)].flatMap(slug => categoryNames.value.get(slug) ?? [])
  return names.slice(0, MACHINE_LABEL_MUSCLES).join(', ') || null
}

const { page, offset, end, canonicalPath, nextPath, previousPath, reset, showMore } = useCatalogPagination({
  path: () => href('/machines'),
  total: () => filtered.value.length,
  filters: () => ({ q: query.value, muscle: muscle.value }),
})
const visible = computed(() => filtered.value.slice(offset.value, end.value))
const bandPhoto = computed(() =>
  sortCatalogByPopularity(index.value?.exercises ?? []).find(exercise => exercise.imageUrl)?.imageUrl ?? null,
)
useLiftagSeo(() => ({
  title: page.value > 1
    ? `${chrome.machineSeoTitle.split('|')[0]?.trim()} · ${locale.value === 'sk' ? 'Strana' : 'Page'} ${page.value} | LIFTAG`
    : chrome.machineSeoTitle,
  description,
  path: canonicalPath.value,
  noindex: Boolean(query.value || muscle.value || error.value),
  followLinks: true,
}))

// Keep filters shareable without asking Vue Router to navigate on every
// keystroke. A router replace invokes the app's scroll behavior, which can move
// the focused input while the phone keyboard is opening.
watch([query, muscle], ([q, m]) => {
  reset()
  if (!import.meta.client) return

  const url = new URL(window.location.href)
  url.searchParams.delete('page')
  if (q) url.searchParams.set('q', q)
  else url.searchParams.delete('q')
  if (m) url.searchParams.set('muscle', m)
  else url.searchParams.delete('muscle')
  window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`)
  nextTick(revealResults)
})

function toggleMuscle(slug: string) {
  muscle.value = muscle.value === slug ? '' : slug
}

// Machine photos come from the catalog CDN; open the connection before the
// first tile image is requested.
const cdnOrigin = computed(() => {
  const first = index.value?.machines.find(machine => machine.photoUrl)?.photoUrl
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
    name: chrome.machineWebPageName,
    description,
    type: 'CollectionPage',
  }),
  liftagBreadcrumbs([
    { name: 'LIFTAG', path: '/' },
    { name: chrome.breadcrumbMachines, path: href('/machines') },
  ]),
  liftagItemList({
    name: chrome.breadcrumbMachines,
    items: visible.value.map(machine => ({ name: machine.name, url: `https://liftag.fit${href(machinePath(machine))}` })),
  }),
])
</script>

<template>
  <div ref="rootEl" class="ma-index" :class="{ 'is-search-open': searchOpen }">
    <div class="catalog-body">
      <header class="ma-hero container">
        <div>
          <p class="ma-eyebrow">{{ chrome.machineIndexEyebrow }}</p>
          <h1 class="display ma-title">{{ chrome.machineTitleLine1 }}<br><span class="lime">{{ chrome.machineTitleLime }}</span></h1>
        </div>
        <div class="ma-hero__note">
          <p class="ma-lead">{{ chrome.machineIndexLead }}</p>

          <p v-if="index" class="ma-stats">
            <span>{{ chrome.statMachines(index.machines.length) }}</span>
            <span class="ma-stats-dot" aria-hidden="true">·</span>
            <NuxtLink :to="href('/exercises')" class="ma-stats-link">{{ chrome.statExercises(index.exercises.length) }}</NuxtLink>
          </p>
        </div>
      </header>

      <div class="container ma-library">
        <div class="ma-search-anchor">
          <div class="ma-search-shell">
            <div class="container ma-search-tools">
              <div class="ma-search-row">
                <CatalogSearch
                  v-model="query"
                  :placeholder="chrome.machineSearchPlaceholder"
                  :ariaLabel="chrome.machineSearchAria"
                  :clear-aria-label="chrome.clearSearchAria"
                  class="ma-search"
                  @focus="activateSearch"
                  @blur="deactivateSearch"
                />
                <button
                  v-if="searchOpen"
                  type="button"
                  class="ma-search-cancel"
                  @click="closeSearch"
                >
                  {{ chrome.cancel }}
                </button>
              </div>

              <nav v-if="categories.length" ref="chipsEl" class="ma-chips" :aria-label="chrome.browseMusclesAria">
                <button
                  type="button"
                  class="ma-chip"
                  :class="{ 'is-active': muscle === '' }"
                  :aria-pressed="muscle === ''"
                  @click="muscle = ''"
                >
                  {{ chrome.all }}
                </button>
                <button
                  v-for="category in categories"
                  :key="category.slug"
                  type="button"
                  class="ma-chip"
                  :class="{ 'is-active': muscle === category.slug, 'is-empty': !machineCategoryCounts.get(category.slug) }"
                  :aria-pressed="muscle === category.slug"
                  @click="toggleMuscle(category.slug)"
                >
                  {{ categoryNames.get(category.slug) }}
                  <span class="ma-chip__count">{{ machineCategoryCounts.get(category.slug) ?? 0 }}</span>
                </button>
              </nav>
            </div>
          </div>
        </div>

        <section
          ref="resultsEl"
          class="container ma-results"
          :aria-label="chrome.breadcrumbMachines"
          @touchmove.passive="onResultsTouchMove"
        >
          <!-- Always mounted, so a screen reader hears the count change on every filter. -->
          <p class="ma-status" :class="{ 'sr-only': !(query || muscle) || filtered.length === 0 }" role="status">{{ (query || muscle) && index ? chrome.statMachines(filtered.length) : '' }}</p>

          <div v-if="error" class="ma-empty">
            <p>{{ chrome.loadError }}</p>
            <button type="button" class="btn-ghost" @click="() => refresh()"><HoloPill />{{ chrome.tryAgain }}</button>
          </div>

          <div v-else-if="index && filtered.length === 0" class="ma-empty">
            <p>{{ chrome.noMachineMatchLead }} <strong v-if="query">“{{ query }}”</strong><template v-else>{{ chrome.thisFilter }}</template>.</p>
            <button type="button" class="btn-ghost" @click="query = ''; muscle = ''"><HoloPill />{{ chrome.clearSearch }}</button>
          </div>

          <template v-else>
            <div class="ma-grid">
              <CatalogExerciseTile
                v-for="machine in visible"
                :key="machine.id"
                :to="href(machinePath(machine))"
                :name="machine.name"
                :image-url="machine.photoUrl"
                :label="machineLabel(machine)"
              />
            </div>
            <CatalogPagination :next-path="nextPath" :previous-path="previousPath" :remaining="Math.max(0, filtered.length - end)" :locale="locale" @more="showMore" />
          </template>
        </section>
      </div>

      <section class="ma-exercises-band">
        <div class="container ma-exercises-band__inner">
          <div class="ma-exercises-band__text">
            <p class="ma-exercises-band__eyebrow">{{ chrome.machineBrowseEyebrow }}</p>
            <h2 class="display ma-exercises-band__title">{{ chrome.machineBandLead }}<span class="lime">{{ chrome.machineBandLime }}</span></h2>
            <p class="ma-exercises-band__copy">{{ chrome.machineBandCopy }}</p>
            <NuxtLink :to="href('/exercises')" class="btn-primary ma-exercises-band__cta">{{ chrome.browseExercises }}</NuxtLink>
          </div>
          <img
            v-if="bandPhoto"
            class="ma-exercises-band__photo"
            :src="bandPhoto"
            alt=""
            loading="lazy"
            decoding="async"
          >
        </div>
      </section>
    </div>

    <AppCtaBar :message="chrome.scanCta" />
  </div>
</template>

<style scoped>
.ma-index {
  --dim: color-mix(in oklab, var(--liftag-chalk) 70%, transparent);
  /* SiteNav's resting height. Static on purpose: --liftag-nav-h is measured,
     and padding must not move when it is published. */
  --nav-clear: calc(73px + var(--liftag-safe-top));
  min-height: var(--liftag-stable-vh);
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
}

.ma-hero {
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: 24px 48px;
  align-items: end;
  padding-top: calc(var(--nav-clear) + clamp(32px, 4.4vw, 64px));
  padding-bottom: 32px;
}

.ma-eyebrow {
  margin: 0 0 14px;
  color: var(--dim);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.4;
}

.ma-title {
  font-size: clamp(56px, 7vw, 100px);
}

.ma-lead {
  max-width: 52ch;
  margin: 0;
  font-size: 18px;
  line-height: 1.55;
}

.ma-stats {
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

.ma-stats > :not(.ma-stats-dot) {
  white-space: nowrap;
}

.ma-stats-link {
  color: var(--liftag-chalk);
  text-decoration: underline;
  text-decoration-color: var(--liftag-primary);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.ma-stats-link:hover {
  color: var(--liftag-primary);
}

/* Below the rail breakpoint the wrapper dissolves, so the search bar stays a
   direct layout child of the catalog body, that is what lets it pin for the whole results
   scroll on a phone and lets the full-screen search mode lay the catalog body out as a
   flex column. */
.ma-library {
  display: contents;
}

.ma-search-tools {
  padding-top: 12px;
  padding-bottom: 8px;
}

.ma-search-row {
  display: flex;
  gap: 6px;
  align-items: center;
}

.ma-search {
  flex: 1 1 auto;
}

/* Rendered only while the full-screen search mode is open (phone only). */
.ma-search-cancel {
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

.ma-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding-top: 12px;
}

.ma-chip {
  display: inline-flex;
  flex: 0 0 auto;
  gap: 8px;
  align-items: center;
  min-height: 38px;
  padding: 0 12px;
  border: 0;
  border-radius: 4px;
  background: transparent;
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.2;
  white-space: nowrap;
  cursor: pointer;
}

.ma-chip:hover {
  background: color-mix(in oklab, var(--liftag-chalk) 12%, transparent);
}

.ma-chip:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: -2px;
}

.ma-chip.is-active {
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}

.ma-chip.is-active:focus-visible {
  outline-color: var(--liftag-ink);
  outline-offset: -5px;
}

.ma-chip__count {
  color: var(--dim);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}

.ma-chip.is-active .ma-chip__count {
  color: inherit;
}

/* No match for the current search: still a way out, but not the next step. */
.ma-chip.is-empty:not(.is-active) {
  color: var(--dim);
}

.ma-results {
  padding-top: 24px;
  padding-bottom: 72px;
}

.ma-status {
  margin: 0 0 16px;
  color: var(--dim);
  font-size: 15px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  line-height: 1.4;
}

.ma-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px 20px;
}

.ma-empty {
  display: grid;
  gap: 20px;
  justify-items: start;
  padding: 40px 0 72px;
}

.ma-empty p {
  margin: 0;
  font-size: 20px;
  line-height: 1.5;
}

/* Chalk is the reading surface; the photo keeps its own black ground on it. */
.ma-exercises-band {
  background: var(--liftag-chalk);
  color: var(--liftag-ink);
}

.ma-exercises-band__inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 32px 56px;
  align-items: center;
  padding-top: 64px;
  padding-bottom: 64px;
}

.ma-exercises-band__text {
  display: grid;
  justify-items: start;
}

.ma-exercises-band__eyebrow {
  margin: 0 0 14px;
  font-size: 14px;
  font-weight: 600;
}

.ma-exercises-band__title {
  font-size: clamp(38px, 4.6vw, 64px);
}

/* Lime text has no contrast on chalk, so here it works as a highlighter. */
.ma-exercises-band__title .lime {
  padding: 0 0.12em;
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  -webkit-box-decoration-break: clone;
  box-decoration-break: clone;
}

.ma-exercises-band__copy {
  max-width: 46ch;
  margin: 20px 0 28px;
  font-size: 18px;
  line-height: 1.55;
}

.ma-exercises-band__cta {
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  text-decoration: none;
}

.ma-exercises-band__cta:focus-visible {
  outline: 2px solid var(--liftag-ink);
  outline-offset: 3px;
}

.ma-exercises-band__photo {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 4px;
  object-fit: cover;
}

/* Most machines are photographed black on black. Lifting the midtones separates
   the frame from its background; true black stays black. */
.ma-grid :deep(.ex-tile__media img) {
  filter: brightness(1.25);
}

/* Index rail: search and muscles stay beside the photos for the whole scroll. */
@media (min-width: 1100px) {
  .ma-library {
    display: grid;
    grid-template-columns: 236px minmax(0, 1fr);
    column-gap: 44px;
    align-items: start;
  }

  .ma-search-anchor {
    position: sticky;
    top: calc(var(--liftag-nav-h) + 20px);
    max-height: calc(100vh - var(--liftag-nav-h) - 40px);
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: var(--liftag-rule) transparent;
  }

  .ma-search-tools,
  .ma-results {
    width: auto;
    max-width: none;
    margin: 0;
    padding-right: 0;
    padding-left: 0;
  }

  .ma-search-tools,
  .ma-results {
    padding-top: 0;
  }

  .ma-search-tools {
    padding-bottom: 0;
  }

  /* With the page's scroll padding, this lines the results up with the rail. */
  .ma-results {
    scroll-margin-top: 17px;
  }

  .ma-chips {
    flex-direction: column;
    flex-wrap: nowrap;
    gap: 0;
    padding-top: 14px;
  }

  .ma-chip {
    justify-content: space-between;
    min-height: 37px;
  }
}

@media (max-width: 900px) {
  .ma-hero {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 768px) {
  .ma-hero {
    gap: 14px;
    padding-top: calc(var(--nav-clear) + 20px);
    padding-bottom: 12px;
  }

  .ma-eyebrow {
    margin-bottom: 10px;
    font-size: 13px;
  }

  .ma-title {
    font-size: clamp(44px, 14vw, 72px);
  }

  .ma-lead {
    font-size: 16px;
  }

  .ma-stats {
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
  .ma-search-anchor {
    position: sticky;
    top: var(--liftag-nav-h);
    z-index: 30;
  }

  /* Same flat ink as the page, so the pinned row is invisible until it has
     content scrolling under it. */
  .ma-search-shell {
    border-bottom: 1px solid var(--liftag-rule);
    background: var(--liftag-ink);
  }

  .ma-search-tools {
    padding-top: 8px;
    padding-bottom: 6px;
  }

  .ma-search {
    max-width: none;
  }

  .ma-search :deep(.cat-search__input) {
    padding-top: 12px;
    padding-bottom: 12px;
  }

  .ma-search :deep(.cat-search__clear) {
    width: 44px;
    height: 44px;
    margin-right: 0;
  }

  /* The muscle row scrolls edge to edge; its padding restores the gutter. */
  .ma-chips {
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

  .ma-chips::-webkit-scrollbar {
    display: none;
  }

  .ma-chip {
    gap: 6px;
    min-height: 40px;
    font-size: 15px;
  }

  .ma-chip__count {
    font-size: 13px;
  }

  /* The margin is the pinned search bar's height, on top of the page's own
     scroll padding for the nav. */
  .ma-results {
    padding-top: 16px;
    padding-bottom: 40px;
    scroll-margin-top: 106px;
  }

  .ma-status {
    margin-bottom: 12px;
    font-size: 14px;
  }

  .ma-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px 12px;
  }

  .ma-exercises-band__inner {
    grid-template-columns: minmax(0, 1fr);
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .ma-exercises-band__copy {
    margin: 14px 0 22px;
    font-size: 16px;
  }

  /* Full-screen search mode: the whole catalog body becomes a fixed flex column
     above the nav, the search row is its pinned header, and the results grid
     is an internal scroller. Nothing in here tracks the visual viewport while
     scrolling, which is what made the old keyboard-compensated sticky bar
     shiver. */
  .ma-index.is-search-open .catalog-body {
    position: fixed;
    inset: 0;
    z-index: 120;
    display: flex;
    flex-direction: column;
    background: var(--liftag-ink);
    animation: maSearchModeIn 200ms ease-out;
  }

  .ma-index.is-search-open .ma-hero,
  .ma-index.is-search-open .ma-exercises-band,
  .ma-index.is-search-open :deep(.app-cta) {
    display: none;
  }

  .ma-index.is-search-open .ma-search-anchor {
    position: static;
    flex: 0 0 auto;
  }

  /* The overlay covers the nav, so its header row takes over the safe-area
     inset the nav normally absorbs. */
  .ma-index.is-search-open .ma-search-tools {
    padding-top: calc(var(--liftag-safe-top) + 10px);
  }

  /* --ma-kb-inset is the software keyboard's height, written from discrete
     visualViewport open/close resizes, so the tail of the list stays reachable
     while typing. */
  .ma-index.is-search-open .ma-results {
    flex: 1 1 auto;
    align-self: stretch;
    width: 100%;
    min-width: 0;
    min-height: 0;
    margin-right: 0;
    margin-left: 0;
    padding-top: 0;
    padding-bottom: calc(20px + var(--liftag-safe-bottom) + var(--ma-kb-inset, 0px));
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
  }

  .ma-index.is-search-open .ma-status:not(.sr-only) {
    margin: 0;
    padding: 12px 0 6px;
  }

  .ma-index.is-search-open .ma-grid {
    width: 100%;
    grid-template-columns: minmax(0, 1fr);
    justify-items: stretch;
    gap: 0;
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile) {
    display: grid;
    grid-template-columns: 96px minmax(0, 1fr) 14px;
    gap: 14px;
    align-items: center;
    width: 100%;
    min-width: 0;
    padding: 8px 2px 8px 0;
    border-bottom: 1px solid var(--liftag-rule);
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile:active) {
    background: color-mix(in oklab, var(--liftag-chalk) 8%, transparent);
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile::after) {
    width: 8px;
    height: 8px;
    border-top: 2px solid var(--dim);
    border-right: 2px solid var(--dim);
    content: '';
    transform: rotate(45deg);
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile__media) {
    width: 96px;
    height: 72px;
    aspect-ratio: auto;
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile__body) {
    min-width: 0;
    padding: 0;
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile__name) {
    font-size: 16px;
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile__label) {
    overflow: hidden;
    font-size: 14px;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .ma-index.is-search-open .ma-grid :deep(.ex-tile__play) {
    right: 4px;
    bottom: 4px;
    width: 22px;
    height: 22px;
  }
}

/* The transform clears at animation end (no fill), so the fixed overlay is
   not left inside a transform containing block. */
@keyframes maSearchModeIn {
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
  .ma-index.is-search-open .catalog-body {
    animation: none;
  }
}
</style>
