<script setup lang="ts">
import { AUDIENCE_SYMBOLS, type AudienceId } from '~/lib/audienceSymbols'
import { scrollToTrainerHandoff } from '~/utils/dashboardScroll'
import { discoveryHref } from '~/utils/discovery'
import { NAV_ACTIVE_PREFIXES, navCurrent, type NavCurrent } from '~/utils/navActive'
import { en, sk } from '~/i18n/messages/shell'

const props = withDefaults(defineProps<{
  deferred?: boolean
  visible?: boolean
}>(), {
  deferred: false,
  visible: true,
})

const scrolled = ref(false)
const open = ref(false)
const isMobileNav = ref(false)
const navRoot = ref<HTMLElement | null>(null)
const mobileToggle = ref<HTMLButtonElement | null>(null)
const drawer = ref<HTMLElement | null>(null)
const route = useRoute()
const { locale, basePath, href } = useSiteLocale()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const localeReady = ref(false)
onMounted(() => { localeReady.value = true })

// True when the browser drives the progress hairline natively via
// animation-timeline: scroll(); the JS fallback then never writes the var.
let nativeScrollTimeline = false

const isHomeLike = computed(() => basePath.value === '/')
const sectionHref = (hash: string) => isHomeLike.value ? hash : href(`/${hash}`)

// `current` is the link's aria-current value, and any value marks it active.
// It is matched on the locale-stripped route path rather than the href, which
// carries a query and changes once the locale is ready.
const current = (prefixes: readonly [string, ...string[]]) => navCurrent(basePath.value, prefixes)

interface PageLink { id: string, label: string, href: string, current: NavCurrent }
interface AudienceLink { id: AudienceId, label: string, hint: string, href: string }

const pageLinks = computed<PageLink[]>(() => [
  { id: 'exercises', label: t('shell.nav.exercises'), href: href('/exercises'), current: current(NAV_ACTIVE_PREFIXES.exercises) },
  { id: 'gyms', label: t('shell.nav.gyms'), href: localeReady.value ? discoveryHref('/explore', locale.value) : href('/explore'), current: current(NAV_ACTIVE_PREFIXES.gyms) },
  { id: 'demo', label: t('shell.nav.demo'), href: href('/demo'), current: current(NAV_ACTIVE_PREFIXES.demo) },
  { id: 'journal', label: t('shell.nav.journal'), href: href('/journal'), current: current(NAV_ACTIVE_PREFIXES.journal) },
  { id: 'pricing', label: t('shell.nav.pricing'), href: href('/pricing'), current: current(NAV_ACTIVE_PREFIXES.pricing) },
])

// The three audiences are homepage sections, which the URL cannot tell apart,
// so none of them is ever current. They sit behind one "Who it's for" menu so
// the bar reads as pages, and each carries a line saying what that side of
// LIFTAG is, rather than leaving a bare "Trainers" to be guessed at.
const audienceLinks = computed<AudienceLink[]>(() => [
  { id: 'lifters', label: t('shell.nav.lifters'), hint: t('shell.nav.liftersHint'), href: sectionHref('#lifters') },
  { id: 'owners', label: t('shell.nav.owners'), hint: t('shell.nav.ownersHint'), href: sectionHref('#gyms') },
  { id: 'trainers', label: t('shell.nav.trainers'), hint: t('shell.nav.trainersHint'), href: sectionHref('#trainers') },
])

// Desktop order: the audience menu keeps the slot the three section links held,
// between the catalog pages and the rest.
const AUDIENCE_SLOT = 2
const leadLinks = computed(() => pageLinks.value.slice(0, AUDIENCE_SLOT))
const trailLinks = computed(() => pageLinks.value.slice(AUDIENCE_SLOT))

// "Trainers" is the MacBook coach chapter, not TrainersSection. Direct
// `#trainers` loads are handled in plugins/trainer-hash-scroll.client.ts;
// this intercepts same-page nav clicks (pushState would not run Vue Router).
function onAudienceClick(id: AudienceId, target: string, event: MouseEvent) {
  open.value = false
  closeAudience()
  if (id !== 'trainers' || !isHomeLike.value) return
  if (!document.getElementById('dashboard')) return

  event.preventDefault()
  window.history.pushState(null, '', target)
  scrollToTrainerHandoff()
}

// "Who it's for" disclosure. A mouse opens it by hovering, with a short intent
// delay so sweeping across the bar does not flash it, and a grace period on the
// way out so the pointer can cross the gap to the panel. Touch and keyboard open
// it by activating the button. A click that lands on a menu the hover already
// opened keeps it open instead of toggling it shut under the pointer.
const AUDIENCE_OPEN_DELAY_MS = 70
const AUDIENCE_CLOSE_DELAY_MS = 220

const audienceOpen = ref(false)
const audienceRoot = ref<HTMLElement | null>(null)
const audienceTrigger = ref<HTMLButtonElement | null>(null)
const audiencePanelId = useId()
let audienceOpenedByHover = false
let audienceTimer: ReturnType<typeof setTimeout> | null = null

function clearAudienceTimer() {
  if (audienceTimer) clearTimeout(audienceTimer)
  audienceTimer = null
}

function closeAudience() {
  clearAudienceTimer()
  audienceOpen.value = false
  audienceOpenedByHover = false
}

function onAudiencePointerEnter(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  clearAudienceTimer()
  if (audienceOpen.value) return
  audienceTimer = setTimeout(() => {
    audienceTimer = null
    audienceOpen.value = true
    audienceOpenedByHover = true
  }, AUDIENCE_OPEN_DELAY_MS)
}

function onAudiencePointerLeave(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  clearAudienceTimer()
  if (audienceOpen.value) audienceTimer = setTimeout(closeAudience, AUDIENCE_CLOSE_DELAY_MS)
}

function toggleAudience() {
  clearAudienceTimer()
  if (audienceOpen.value && audienceOpenedByHover) {
    audienceOpenedByHover = false
    return
  }
  audienceOpen.value = !audienceOpen.value
  audienceOpenedByHover = false
}

function audienceItems() {
  return Array.from(audienceRoot.value?.querySelectorAll<HTMLAnchorElement>('.nav-audience__item') ?? [])
}

async function onAudienceKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && audienceOpen.value) {
    event.preventDefault()
    closeAudience()
    audienceTrigger.value?.focus()
    return
  }
  const items = audienceItems()
  if (audienceOpen.value && (event.key === 'Home' || event.key === 'End')) {
    event.preventDefault()
    items.at(event.key === 'Home' ? 0 : -1)?.focus()
    return
  }
  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return

  const index = items.indexOf(document.activeElement as HTMLAnchorElement)
  event.preventDefault()
  if (!audienceOpen.value) {
    audienceOpen.value = true
    audienceOpenedByHover = false
    await nextTick()
  }
  const step = event.key === 'ArrowDown' ? 1 : -1
  const next = index === -1
    ? (step === 1 ? 0 : items.length - 1)
    : (index + step + items.length) % items.length
  items[next]?.focus()
}

// Only a focus move that lands somewhere real closes the menu. A click on a
// panel link in Safari does not focus the link, so the trigger blurs with no
// related target, and closing on that would hide the panel under the click.
// Pointer presses elsewhere are the document listener's job.
function onAudienceFocusOut(event: FocusEvent) {
  const next = event.relatedTarget as Node | null
  if (next && !audienceRoot.value?.contains(next)) closeAudience()
}

function onDocumentPointerDown(event: PointerEvent) {
  if (!audienceRoot.value?.contains(event.target as Node)) closeAudience()
}

watch(audienceOpen, (isOpen, _, onCleanup) => {
  if (!isOpen) return
  document.addEventListener('pointerdown', onDocumentPointerDown, true)
  onCleanup(() => document.removeEventListener('pointerdown', onDocumentPointerDown, true))
})

// Also covers the browser's Back button, which no click handler sees.
watch(() => route.fullPath, () => {
  closeAudience()
  open.value = false
})

let _onScroll: (() => void) | null = null
let _onResize: (() => void) | null = null
let _onViewportChange: (() => void) | null = null
let _onVisualViewportResize: (() => void) | null = null
let _onVisualViewportScroll: (() => void) | null = null
let _mobileQuery: MediaQueryList | null = null

// The bar's height feeds every box that parks under it - today the sticky
// catalog search. Padding, the safe-area inset and the control row all move it,
// so publish the measured value rather than asking each consumer to guess.
// Observed as a border box, not the default content box: most of what moves the
// bar's lower edge is padding, and a content-box observation misses all of it.
let navResizeObserver: ResizeObserver | null = null

function publishNavHeight() {
  const el = navRoot.value
  if (!el) return
  document.documentElement.style.setProperty('--liftag-nav-h', `${el.offsetHeight}px`)
}

// A software keyboard shrinks the visual viewport and pushes it down inside the
// layout viewport. `position: fixed` resolves against the layout viewport, so
// without this offset the bar sits above the visible area for as long as the
// keyboard is open - it looks like the nav vanished the moment the caret lands
// in a field. The bar spends it as top padding rather than as `top`, so its
// surface still covers the strip it is clearing (see the .site-nav padding rule).
// (The catalog's search bar used to consume this var for its sticky
// top as well; it now opens a scroll-locked full-screen search mode instead,
// so the nav is the only consumer left.)
//
// Two dampers, both there because any correction to the bar's position is
// plainly visible:
//
// - The offset is only chased while something has actually taken a large bite
//   out of the visible area. Phone browsers report small transient offsets
//   during ordinary rubber-band scrolling, and following those wobbles the bar
//   for no reason.
// - Once a keyboard is up, small offsets that arrive mid-scroll are held until
//   the scrolling settles. Chasing every event puts the correction a frame or
//   more behind the scroll, which reads as the bar shivering against the page.
//   Anything large still lands immediately, so a real shift never lags.
const KEYBOARD_MIN_INSET_PX = 120
const OFFSET_SETTLE_DELAY_MS = 120
const OFFSET_IMMEDIATE_PX = 8

let publishedViewportTop = 0
let viewportSettleTimer: ReturnType<typeof setTimeout> | null = null

function readVisualViewportTop() {
  const viewport = window.visualViewport
  if (!viewport) return 0
  const inset = document.documentElement.clientHeight - viewport.height
  if (inset < KEYBOARD_MIN_INSET_PX) return 0
  return Math.max(0, Math.round(viewport.offsetTop))
}

function writeVisualViewportTop(offset: number) {
  if (offset === publishedViewportTop) return
  publishedViewportTop = offset
  document.documentElement.style.setProperty('--liftag-vv-top', `${offset}px`)
}

function publishVisualViewportTop(immediate: boolean) {
  if (viewportSettleTimer) {
    clearTimeout(viewportSettleTimer)
    viewportSettleTimer = null
  }

  const offset = readVisualViewportTop()
  if (immediate || Math.abs(offset - publishedViewportTop) >= OFFSET_IMMEDIATE_PX) {
    writeVisualViewportTop(offset)
    return
  }

  viewportSettleTimer = setTimeout(() => {
    viewportSettleTimer = null
    writeVisualViewportTop(readVisualViewportTop())
  }, OFFSET_SETTLE_DELAY_MS)
}

// The open drawer is an opaque plate over the whole viewport, so anything still
// animating underneath is paying for frames nobody can see. Publishing the state
// lets the hero park its motion for the duration: `data-liftag-nav-open` drives
// the CSS-only pieces, the event reaches the Three.js phones that CSS cannot
// pause.
function publishNavOpen(isOpen: boolean) {
  if (!import.meta.client) return

  const root = document.documentElement
  if (isOpen) root.setAttribute('data-liftag-nav-open', 'true')
  else root.removeAttribute('data-liftag-nav-open')

  window.dispatchEvent(new CustomEvent('liftag:nav-open-change', {
    detail: { open: isOpen },
  }))
}

// The language menu is a popover above the drawer; Escape belongs to it first.
function closeOnEscape(event: KeyboardEvent) {
  if (event.key !== 'Escape' || document.querySelector(':popover-open')) return
  open.value = false
  mobileToggle.value?.focus()
}

// The open drawer covers the page, so Tab must not walk on into links nobody can
// see. The bar and the drawer form one loop, with the close button inside it.
function keepFocusInMenu(event: KeyboardEvent) {
  if (event.key !== 'Tab' || document.querySelector(':popover-open')) return
  const stops = [navRoot.value, drawer.value]
    .flatMap(root => Array.from(root?.querySelectorAll<HTMLElement>('a[href], button:not(:disabled)') ?? []))
    .filter(stop => stop.getClientRects().length > 0)
  const [from, to] = event.shiftKey ? [stops[0], stops.at(-1)] : [stops.at(-1), stops[0]]
  if (document.activeElement !== from) return
  event.preventDefault()
  to?.focus()
}

// `overscroll-behavior` only holds a drawer that overflows. One that fits hands
// the drag to the page behind it, which would then sit somewhere else on close.
// Cancelling the gesture avoids a scroll lock, and with it the sideways jump the
// bar would make when the page's scrollbar disappears.
function holdPageScroll(event: TouchEvent | WheelEvent) {
  const el = drawer.value
  if (!el || el.scrollHeight > el.clientHeight || !event.cancelable) return
  // Pinch and ctrl + wheel are zoom.
  if ('touches' in event ? event.touches.length > 1 : event.ctrlKey) return
  event.preventDefault()
}

watch(open, (isOpen, _, onCleanup) => {
  publishNavOpen(isOpen)
  if (!isOpen) return
  if (drawer.value) drawer.value.scrollTop = 0
  document.addEventListener('keydown', closeOnEscape)
  document.addEventListener('keydown', keepFocusInMenu)
  onCleanup(() => {
    document.removeEventListener('keydown', closeOnEscape)
    document.removeEventListener('keydown', keepFocusInMenu)
  })
})

// Scrollable distance for the progress hairline, cached. Reading
// documentElement.scrollHeight forces a synchronous layout, and this ran on
// every scroll frame in the browsers that need the JS fallback - Safari among
// them. The number only moves when the document or the viewport resizes, and
// the ResizeObserver below already runs after layout, so measuring there is
// free where measuring mid-scroll was not.
let scrollMax = 0

// Matches the max-width: 1199px block that hands the links to the drawer.
const DESKTOP_NAV_MIN_PX = 1200
let docResizeObserver: ResizeObserver | null = null

function measureScrollMax() {
  scrollMax = document.documentElement.scrollHeight - window.innerHeight
}

function updateScrolled() {
  const threshold = isMobileNav.value ? 0 : 40
  const next = window.scrollY > threshold
  if (next !== scrolled.value) scrolled.value = next

  if (!nativeScrollTimeline && navRoot.value) {
    const p = scrollMax > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollMax)) : 0
    navRoot.value.style.setProperty('--nav-scroll-p', p.toFixed(4))
  }
}

onMounted(() => {
  nativeScrollTimeline = typeof CSS !== 'undefined' && CSS.supports('animation-timeline: scroll()')
  _mobileQuery = window.matchMedia('(max-width: 768px)')
  _onViewportChange = () => {
    isMobileNav.value = Boolean(_mobileQuery?.matches)
    measureScrollMax()
    updateScrolled()
  }
  _onViewportChange()

  // <html> grows with its content, so this covers lazily hydrated sections and
  // late-loading images. It does not cover the viewport half of the subtraction
  // (an unpinned <html> is content-sized, not viewport-sized), which is what the
  // resize listener below is for - mostly the mobile URL bar collapsing.
  if (typeof ResizeObserver !== 'undefined') {
    docResizeObserver = new ResizeObserver(() => {
      measureScrollMax()
      updateScrolled()
    })
    docResizeObserver.observe(document.documentElement)
  }

  _onResize = () => {
    // The hamburger is gone at desktop widths, so an open drawer would have no
    // way to close after a rotation or a window resize.
    if (open.value && window.innerWidth >= DESKTOP_NAV_MIN_PX) open.value = false
    measureScrollMax()
    updateScrolled()
  }
  window.addEventListener('resize', _onResize, { passive: true })

  if (_mobileQuery.addEventListener) {
    _mobileQuery.addEventListener('change', _onViewportChange)
  } else {
    _mobileQuery.addListener(_onViewportChange)
  }

  let queued = false
  _onScroll = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => {
      queued = false
      updateScrolled()
    })
  }
  window.addEventListener('scroll', _onScroll, { passive: true })

  publishNavHeight()
  if (typeof ResizeObserver !== 'undefined') {
    navResizeObserver = new ResizeObserver(publishNavHeight)
    navResizeObserver.observe(navRoot.value!, { box: 'border-box' })
  }

  publishVisualViewportTop(true)
  // The keyboard both resizes the visible area and scrolls it inside the layout
  // viewport, and phone browsers fire those as separate events. A resize is the
  // keyboard itself opening or closing and has to land at once; a scroll is the
  // damped path described above.
  _onVisualViewportResize = () => publishVisualViewportTop(true)
  _onVisualViewportScroll = () => publishVisualViewportTop(false)
  window.visualViewport?.addEventListener('resize', _onVisualViewportResize, { passive: true })
  window.visualViewport?.addEventListener('scroll', _onVisualViewportScroll, { passive: true })
})

onBeforeUnmount(() => {
  publishNavOpen(false)
  clearAudienceTimer()
  docResizeObserver?.disconnect()
  docResizeObserver = null
  navResizeObserver?.disconnect()
  navResizeObserver = null
  if (viewportSettleTimer) clearTimeout(viewportSettleTimer)
  viewportSettleTimer = null
  if (_onVisualViewportResize) {
    window.visualViewport?.removeEventListener('resize', _onVisualViewportResize)
  }
  if (_onVisualViewportScroll) {
    window.visualViewport?.removeEventListener('scroll', _onVisualViewportScroll)
  }
  if (_onScroll) window.removeEventListener('scroll', _onScroll)
  if (_onResize) window.removeEventListener('resize', _onResize)
  if (_mobileQuery && _onViewportChange) {
    if (_mobileQuery.removeEventListener) {
      _mobileQuery.removeEventListener('change', _onViewportChange)
    } else {
      _mobileQuery.removeListener(_onViewportChange)
    }
  }
})
</script>

<template>
  <!-- Pinned to the top edge of the layout viewport. The offset that keeps its
       contents inside the visible area (--liftag-vv-top) is carried by the top
       padding in the stylesheet rather than by `top`, so the bar's surface
       always starts at y=0 - see the padding rule for why that matters. -->
  <header
    ref="navRoot"
    class="site-nav"
    :class="{
      'is-open': open,
      'is-scrolled': scrolled,
      'is-home': isHomeLike,
      'is-deferred': props.deferred,
      'is-deferred-in': props.deferred && props.visible,
    }"
  >
    <span class="nav-scroll-progress" aria-hidden="true"></span>

    <a :href="href('/')" class="nav-logo">
      <img
        src="/assets/logo.svg"
        width="30"
        height="30"
        class="nav-logo__img"
        :alt="t('shell.nav.logoAlt')"
      />
      <span class="nav-logo__wordmark">LIFTAG</span>
    </a>

    <nav class="nav-desktop nav-center-links">
      <a
        v-for="link in leadLinks"
        :key="link.id"
        :href="link.href"
        class="nav-link"
        :class="{ 'is-active': link.current }"
        :aria-current="link.current"
      >{{ link.label }}</a>

      <div
        ref="audienceRoot"
        class="nav-audience"
        :class="{ 'is-open': audienceOpen }"
        @pointerenter="onAudiencePointerEnter"
        @pointerleave="onAudiencePointerLeave"
        @focusout="onAudienceFocusOut"
        @keydown="onAudienceKeydown"
      >
        <button
          ref="audienceTrigger"
          type="button"
          class="nav-link nav-audience__trigger"
          :aria-expanded="audienceOpen"
          :aria-controls="audiencePanelId"
          @click="toggleAudience"
        >
          {{ t('shell.nav.audience') }}
          <svg class="nav-audience__chevron" viewBox="0 0 16 16" width="12" height="12" fill="none" aria-hidden="true">
            <path d="m4 6 4 4 4-4" />
          </svg>
        </button>

        <!-- Closed, the panel is visibility: hidden, which also takes its links
             out of the tab order and the accessibility tree. -->
        <div :id="audiencePanelId" class="nav-audience__panel">
          <a
            v-for="audience in audienceLinks"
            :key="audience.id"
            :href="audience.href"
            class="nav-audience__item"
            :aria-label="audience.label"
            :aria-describedby="`${audiencePanelId}-${audience.id}`"
            @click="onAudienceClick(audience.id, audience.href, $event)"
          >
            <svg class="nav-symbol" viewBox="0 0 40 40" aria-hidden="true">
              <path :transform="AUDIENCE_SYMBOLS[audience.id].turn || undefined" :d="AUDIENCE_SYMBOLS[audience.id].frame + (AUDIENCE_SYMBOLS[audience.id].slats ?? '')" />
            </svg>
            <span class="nav-audience__title">{{ audience.label }}</span>
            <span :id="`${audiencePanelId}-${audience.id}`" class="nav-audience__hint">{{ audience.hint }}</span>
            <svg class="nav-audience__arrow" viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>

      <a
        v-for="link in trailLinks"
        :key="link.id"
        :href="link.href"
        class="nav-link"
        :class="{ 'is-active': link.current }"
        :aria-current="link.current"
      >{{ link.label }}</a>
    </nav>

    <div class="nav-actions">
      <!-- Personalized UI hydrates separately from cached marketing pages. -->
      <ClientOnly>
        <SiteLanguageSelect @select="open = false" />
        <template #fallback><span class="nav-language-placeholder" aria-hidden="true" /></template>
      </ClientOnly>
      <a
        href="https://app.liftag.fit/login"
        rel="nofollow"
        class="nav-link nav-desktop nav-dashboard-cta"
      >{{ t('shell.nav.dashboard') }}</a>
      <span data-magnetic class="nav-desktop nav-app-cta-wrap">
        <NuxtLink
          :to="href('/get')"
          class="btn-primary nav-app-cta"
          @click="open = false"
        >
          {{ t('shell.nav.getApp') }}
        </NuxtLink>
      </span>

      <button
        ref="mobileToggle"
        type="button"
        class="nav-mobile-toggle"
        @click="open = !open"
        :aria-label="t('shell.nav.toggleMenu')"
        :aria-expanded="open"
        aria-controls="mobile-navigation"
      >
        <svg width="26" height="26" viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path class="line line1" d="M20 29h60s14.499-.183 14.533 37.711c.01 11.27-3.567 14.96-9.274 14.958C79.552 81.668 75 74.999 75 74.999L25 25" />
          <path class="line line2" d="M20 50h60" />
          <path class="line line3" d="M20 71h60s14.499.183 14.533-37.711c.01-11.27-3.567-14.96-9.274-14.958-5.707.001-10.259 6.67-10.259 6.67L25 75" />
        </svg>
      </button>
    </div>
  </header>

  <!-- Mobile drawer -->
  <div
    id="mobile-navigation"
    ref="drawer"
    class="nav-mobile-drawer"
    :class="{ 'is-open': open }"
    :aria-hidden="!open"
    @touchmove="holdPageScroll"
    @wheel="holdPageScroll"
  >
    <nav class="nav-drawer-pages">
      <a
        v-for="link in pageLinks"
        :key="link.id"
        :href="link.href"
        class="display nav-drawer-link"
        :class="{ 'is-active': link.current }"
        :aria-current="link.current"
        @click="open = false"
      >{{ link.label }}</a>
    </nav>
    <nav class="nav-drawer-audience" :aria-labelledby="`${audiencePanelId}-drawer`">
      <p :id="`${audiencePanelId}-drawer`" class="nav-drawer-audience__label">{{ t('shell.nav.audience') }}</p>
      <a
        v-for="audience in audienceLinks"
        :key="audience.id"
        :href="audience.href"
        class="nav-drawer-audience__item"
        @click="onAudienceClick(audience.id, audience.href, $event)"
      >
        <svg class="nav-symbol" viewBox="0 0 40 40" aria-hidden="true">
          <path :transform="AUDIENCE_SYMBOLS[audience.id].turn || undefined" :d="AUDIENCE_SYMBOLS[audience.id].frame + (AUDIENCE_SYMBOLS[audience.id].slats ?? '')" />
        </svg>
        <span class="nav-drawer-audience__title">{{ audience.label }}</span>
        <span class="nav-drawer-audience__hint">{{ audience.hint }}</span>
      </a>
    </nav>
    <div class="nav-drawer-actions">
      <a
        href="https://app.liftag.fit/login"
        rel="nofollow"
        class="nav-dashboard-mobile"
        @click="open = false"
      >{{ t('shell.nav.dashboard') }}</a>
      <NuxtLink
        :to="href('/get')"
        class="btn-primary nav-app-cta nav-drawer-get"
        @click="open = false"
      >
        {{ t('shell.nav.getApp') }}
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
/* The bar shares the hero's --gutter and its breakpoint, so the wordmark stands
   on the headline's left edge and the primary action ends on the right one. */
.site-nav,
.nav-mobile-drawer {
  --nav-gutter: 20px;
  --nav-left: max(var(--nav-gutter), var(--liftag-safe-left));
  --nav-right: max(var(--nav-gutter), var(--liftag-safe-right));
  --nav-dim: color-mix(in srgb, var(--liftag-chalk) 76%, transparent);
  --nav-ease: cubic-bezier(0.16, 1, 0.3, 1);
}
@media (min-width: 761px) {
  .site-nav,
  .nav-mobile-drawer {
    --nav-gutter: 5.65vw;
  }
}

/* 14 + 44 + 15 = 73px, the height --liftag-nav-h falls back to before SiteNav
   has measured itself.

   --liftag-vv-top is a term in the top padding rather than the element's `top`.
   It is how far the visible area has been pushed down inside the layout viewport
   this bar is fixed to, so offsetting the box by it would leave that strip of
   page uncovered above the bar. Growing the padding keeps the box anchored at
   y=0, so the surface runs unbroken from the top of the layout viewport while
   the contents still land where they can be seen. */
.site-nav {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  padding:
    calc(14px + var(--liftag-safe-top) + var(--liftag-vv-top))
    var(--nav-right)
    15px
    var(--nav-left);
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  font-size: 15px;
  font-weight: 600;
  transition: background-color 200ms ease-out;
}
.site-nav.is-scrolled,
.site-nav.is-open {
  background-color: var(--liftag-ink);
}
/* A drag that starts on the bar must not scroll the page behind the drawer. */
.site-nav.is-open {
  touch-action: pinch-zoom;
}

/* The rule the bar stands on. Over a hero it spans the page margins; once the
   bar has a surface it runs edge to edge. */
.site-nav::after {
  content: '';
  position: absolute;
  right: var(--nav-right);
  bottom: 0;
  left: var(--nav-left);
  height: 1px;
  background: var(--liftag-rule);
  pointer-events: none;
}
.site-nav.is-scrolled::after,
.site-nav.is-open::after {
  right: 0;
  left: 0;
}

/* The home hero is dark by design. Everywhere else the first pixels can be a
   photo, so the labels get some ink behind them until the surface arrives. */
.site-nav:not(.is-home, .is-scrolled, .is-open)::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(color-mix(in srgb, var(--liftag-ink) 70%, transparent), transparent);
  pointer-events: none;
}

/* Only the home page gets an entrance. Every other link in the bar is a full
   page load, and a header that re-enters each time reads as a flicker.
   `backwards`, not `both`, so no transform outlives the animation. */
.site-nav.is-home {
  animation: navIn 640ms var(--nav-ease) backwards;
}
@keyframes navIn {
  from { opacity: 0; transform: translate3d(0, -14px, 0); }
}

.site-nav.is-deferred {
  animation: none;
  opacity: 0;
  transform: translate3d(0, -14px, 0);
  pointer-events: none;
  transition:
    opacity 640ms var(--nav-ease),
    transform 640ms var(--nav-ease),
    background-color 200ms ease-out;
}
.site-nav.is-deferred.is-deferred-in {
  opacity: 1;
  transform: none;
  pointer-events: auto;
}

/* Page scroll progress, drawn on the bar's rule. Driven by the native CSS scroll
   timeline where supported, otherwise by --nav-scroll-p written from the
   existing rAF scroll handler. Scroll-proportional motion, so it intentionally
   stays active under prefers-reduced-motion. */
.nav-scroll-progress {
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 1;
  height: 2px;
  background: var(--liftag-primary);
  opacity: 0;
  pointer-events: none;
  transform: scaleX(var(--nav-scroll-p, 0));
  transform-origin: left center;
  transition: opacity 200ms ease-out;
}
.site-nav.is-scrolled:not(.is-open) .nav-scroll-progress {
  opacity: 1;
}
@keyframes navScrollProgressFill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@supports (animation-timeline: scroll()) {
  .nav-scroll-progress {
    animation: navScrollProgressFill linear both;
    animation-timeline: scroll(root block);
  }
}

/* The lockup from the LIFTAG tag and the hero's dumbbell cap: mark, then
   upright Space Grotesk. */
.nav-logo {
  grid-column: 1;
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 9px;
  height: 44px;
  color: inherit;
  text-decoration: none;
}
.nav-logo__wordmark {
  font-family: var(--liftag-font-headline);
  font-weight: 700;
  font-size: 23px;
  line-height: 1;
  letter-spacing: -0.02em;
}

/* One label style for pages, the audience trigger and the dashboard link. Hover
   draws an empty bar under the label; the page you are on has it loaded, in
   lime, with a pair of plates at each end. */
.nav-center-links {
  grid-column: 2;
  display: flex;
  align-items: center;
  gap: clamp(20px, 1.95vw, 36px);
  margin-inline: 24px;
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 44px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--nav-dim);
  font: inherit;
  line-height: 20px;
  letter-spacing: -0.005em;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: color 160ms ease-out;
}
.nav-link::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 6px;
  left: 0;
  height: 2px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: left center;
  transition: transform 260ms var(--nav-ease);
}
.nav-link.is-active {
  color: var(--liftag-chalk);
}
.nav-link.is-active::after {
  --plate: linear-gradient(var(--liftag-primary) 0 0);
  bottom: 2px;
  height: 10px;
  background:
    var(--plate) center / 100% 2px,
    var(--plate) left 2px center / 2px 6px,
    var(--plate) left 5px center / 3px 10px,
    var(--plate) right 2px center / 2px 6px,
    var(--plate) right 5px center / 3px 10px;
  background-repeat: no-repeat;
  transform: none;
}
.nav-audience.is-open .nav-link {
  color: var(--liftag-chalk);
}
.nav-audience.is-open .nav-link::after {
  transform: none;
}
@media (hover: hover) and (pointer: fine) {
  .nav-link:hover {
    color: var(--liftag-chalk);
  }
  .nav-link:hover::after {
    transform: none;
  }
}

.site-nav :is(a, button):focus-visible,
.nav-mobile-drawer a:focus-visible {
  outline: 2px solid var(--liftag-chalk);
  outline-offset: 4px;
}

.nav-audience {
  position: relative;
  display: flex;
}
.nav-audience__chevron {
  flex-shrink: 0;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 200ms var(--nav-ease);
}
.nav-audience.is-open .nav-audience__chevron {
  transform: rotate(180deg);
}

/* Hangs off the bar's rule: the trigger is 44px tall in a 73px bar, which puts
   the rule 14px below it. The symbols start on the trigger's left edge. */
.nav-audience__panel {
  --nav-panel-gap: 14px;
  position: absolute;
  top: calc(100% + var(--nav-panel-gap));
  left: -21px;
  z-index: 2;
  width: 412px;
  border: 1px solid var(--liftag-rule);
  background: var(--liftag-ink);
  opacity: 0;
  visibility: hidden;
  transform: translate3d(0, -6px, 0);
  transition:
    opacity 120ms ease-out,
    transform 180ms var(--nav-ease),
    visibility 0s linear 180ms;
}
.nav-audience.is-open .nav-audience__panel {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-delay: 0s;
}
/* Bridges the gap between the trigger and the panel, so a pointer travelling
   down to it never leaves the menu on the way. */
.nav-audience__panel::before {
  content: '';
  position: absolute;
  right: 0;
  bottom: 100%;
  left: 0;
  height: calc(var(--nav-panel-gap) + 2px);
}
.nav-audience__item {
  display: grid;
  grid-template-columns: 30px 1fr auto;
  align-items: center;
  gap: 3px 18px;
  padding: 17px 20px 18px;
  color: var(--liftag-chalk);
  text-decoration: none;
  transition: background-color 140ms ease-out;
}
.nav-audience__item + .nav-audience__item {
  border-top: 1px solid var(--liftag-rule);
}
.nav-symbol {
  flex: none;
  width: 30px;
  height: 30px;
  fill: none;
  stroke: currentColor;
  stroke-width: 2.4;
}
.nav-audience__item .nav-symbol {
  grid-row: 1 / span 2;
  align-self: start;
  margin-top: 3px;
  color: var(--nav-dim);
  transition: color 140ms ease-out;
}
.nav-audience__title {
  font-size: 17px;
  line-height: 1.3;
  letter-spacing: -0.01em;
}
.nav-audience__hint {
  grid-column: 2;
  color: var(--nav-dim);
  font-size: 14px;
  font-weight: 400;
  line-height: 1.45;
  text-wrap: pretty;
}
.nav-audience__arrow {
  grid-column: 3;
  grid-row: 1 / span 2;
  color: var(--nav-dim);
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: color 140ms ease-out, transform 220ms var(--nav-ease);
}
.site-nav .nav-audience__item:focus-visible {
  outline-offset: -4px;
}
.nav-audience__item:focus-visible .nav-audience__arrow {
  color: var(--liftag-chalk);
}
.nav-audience__item:focus-visible .nav-symbol {
  color: var(--liftag-primary);
}
@media (hover: hover) and (pointer: fine) {
  .nav-audience__item:hover {
    background: color-mix(in srgb, var(--liftag-chalk) 7%, transparent);
  }
  .nav-audience__item:hover .nav-symbol {
    color: var(--liftag-primary);
  }
  .nav-audience__item:hover .nav-audience__arrow {
    color: var(--liftag-chalk);
    transform: translate3d(4px, 0, 0);
  }
}

.nav-actions {
  grid-column: 3;
  justify-self: end;
  display: flex;
  align-items: center;
  gap: clamp(12px, 1.25vw, 22px);
}
.nav-language-placeholder {
  display: block;
  flex: 0 0 88px;
  height: 44px;
}
.nav-app-cta-wrap {
  display: inline-flex;
}

/* The one filled control in the bar. It restates .btn-primary flat: no glow, no
   glint, and a press that goes down rather than a hover that floats up. */
.nav-app-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 clamp(16px, 1.45vw, 24px);
  background: var(--liftag-primary);
  color: var(--liftag-ink);
  box-shadow: none;
  font: 650 1em/1 var(--liftag-font-body);
  letter-spacing: -0.01em;
  text-transform: none;
  white-space: nowrap;
  transition: background-color 160ms ease-out, transform 120ms ease-out;
}
.nav-app-cta::after {
  content: none;
}
@media (hover: hover) and (pointer: fine) {
  .nav-app-cta:hover {
    background: var(--liftag-chalk);
    box-shadow: none;
    transform: none;
  }
}
.nav-app-cta:active {
  transform: translateY(1px) scale(0.985);
}

/* The hit area is 44px; the negative margin puts the drawn lines, not the box,
   on the page margin. */
.nav-mobile-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  margin-right: -14px;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--liftag-chalk);
  cursor: pointer;
}
.site-nav .nav-mobile-toggle:focus-visible {
  outline-offset: -4px;
}
.nav-mobile-toggle .line {
  fill: none;
  stroke: currentColor;
  stroke-width: 7;
  transition:
    stroke-dasharray 420ms cubic-bezier(0.4, 0, 0.2, 1),
    stroke-dashoffset 420ms cubic-bezier(0.4, 0, 0.2, 1);
}
.nav-mobile-toggle .line1,
.nav-mobile-toggle .line3 {
  stroke-dasharray: 60 207;
}
.nav-mobile-toggle .line2 {
  stroke-dasharray: 60 60;
}
.site-nav.is-open .nav-mobile-toggle .line1,
.site-nav.is-open .nav-mobile-toggle .line3 {
  stroke-dasharray: 90 207;
  stroke-dashoffset: -134;
}
.site-nav.is-open .nav-mobile-toggle .line2 {
  stroke-dasharray: 1 60;
  stroke-dashoffset: -30;
}

/* The drawer is the same plate as the bar, continued to the bottom of the
   screen: pages set large, the audiences under them, and the two actions held at
   the thumb. */
.nav-mobile-drawer {
  --drawer-row: clamp(52px, 9.2svh, 78px);
  position: fixed;
  /* Follow the measured bar, including language controls and safe-area insets. */
  top: var(--liftag-nav-h, calc(73px + var(--liftag-safe-top) + var(--liftag-vv-top)));
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 99;
  display: flex;
  flex-direction: column;
  padding: 4px var(--nav-right) 0 var(--nav-left);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: var(--liftag-ink);
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: translate3d(0, -12px, 0);
  transition:
    opacity 140ms ease-out,
    transform 240ms var(--nav-ease),
    visibility 0s linear 240ms;
}
.nav-mobile-drawer.is-open {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: none;
  transition-delay: 0s;
}

.nav-drawer-pages {
  display: flex;
  flex-direction: column;
}
.nav-drawer-link {
  position: relative;
  display: flex;
  align-items: center;
  min-height: var(--drawer-row);
  border-bottom: 1px solid var(--liftag-rule);
  color: var(--liftag-chalk);
  font-size: clamp(32px, 10.4vw, 46px);
  text-decoration: none;
  transition: color 140ms ease-out;
}
.nav-drawer-link.is-active {
  border-bottom: 2px solid var(--liftag-primary);
  color: var(--liftag-primary);
}
/* The same loaded bar as the desktop label, seen from its right sleeve: the row's
   own rule is the bar. Without it a lime rule reads as just another divider. */
.nav-drawer-link.is-active::after {
  --plate: linear-gradient(var(--liftag-primary) 0 0);
  content: '';
  position: absolute;
  right: 0;
  bottom: -14px;
  width: 26px;
  height: 26px;
  background:
    var(--plate) right 8px center / 4px 14px,
    var(--plate) right 14px center / 5px 26px;
  background-repeat: no-repeat;
  pointer-events: none;
}
.nav-drawer-link:active {
  color: var(--liftag-primary);
}
@media (prefers-reduced-motion: no-preference) {
  .nav-drawer-link.is-active::after {
    opacity: 0;
    transform: translate3d(26px, 0, 0);
  }
  .nav-mobile-drawer.is-open .nav-drawer-link.is-active::after {
    opacity: 1;
    transform: none;
    transition: opacity 120ms ease-out 120ms, transform 420ms var(--nav-ease) 120ms;
  }
}

/* On phones the audiences are the homepage strip in outline: three symbols in
   one row, which keeps the app download on the first screen of the drawer. The
   hints come back where there is a column for them. Cells fill from the top so
   the symbols stay level when one label takes two lines. */
.nav-drawer-audience {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding-bottom: 8px;
}
.nav-drawer-audience__label {
  grid-column: 1 / -1;
  margin: 14px 0 6px;
  color: var(--nav-dim);
  font-size: 14px;
  line-height: 1.4;
}
.nav-drawer-audience__hint {
  display: none;
}
.nav-drawer-audience__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  min-height: 72px;
  padding: 8px 6px;
  color: var(--liftag-chalk);
  text-align: center;
  text-decoration: none;
  transition: color 140ms ease-out;
}
.nav-drawer-audience__item + .nav-drawer-audience__item {
  border-left: 1px solid var(--liftag-rule);
}
.nav-drawer-audience__title {
  font-size: 15px;
  font-weight: 600;
  line-height: 1.25;
  text-wrap: balance;
}
.nav-drawer-audience__item:active {
  color: var(--liftag-primary);
}

.nav-drawer-actions {
  display: flex;
  gap: 10px;
  margin-top: auto;
  padding-block: 12px calc(20px + var(--liftag-safe-bottom));
  background: var(--liftag-ink);
}
/* Where the list is taller than the screen it scrolls under the actions and
   fades out at their edge. A landscape phone has no height to spare for that. */
@media (min-height: 480px) {
  .nav-mobile-drawer {
    scroll-padding-bottom: calc(96px + var(--liftag-safe-bottom));
  }
  .nav-drawer-actions {
    position: sticky;
    bottom: 0;
  }
  .nav-drawer-actions::before {
    content: '';
    position: absolute;
    right: 0;
    bottom: 100%;
    left: 0;
    height: 20px;
    background: linear-gradient(transparent, var(--liftag-ink));
    pointer-events: none;
  }
}
.nav-dashboard-mobile,
.nav-drawer-get {
  height: 54px;
  padding: 0 clamp(12px, 4.4vw, 20px);
  font: 650 16px/1 var(--liftag-font-body);
  letter-spacing: -0.01em;
}
.nav-dashboard-mobile {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid color-mix(in srgb, var(--liftag-chalk) 36%, transparent);
  border-radius: var(--liftag-r-pill);
  color: var(--liftag-chalk);
  text-decoration: none;
  transition: transform 120ms ease-out;
}
.nav-dashboard-mobile:active {
  transform: translateY(1px) scale(0.985);
}
.nav-drawer-get {
  flex: 1 1 auto;
}

@media (hover: hover) and (pointer: fine) {
  .nav-drawer-link:hover {
    color: var(--liftag-primary);
  }
  .nav-drawer-audience__item:hover {
    color: var(--liftag-primary);
  }
}

/* Phones held sideways: two columns of pages instead of a long scroll. */
@media (max-width: 768px) and (max-height: 479px) {
  .nav-drawer-pages {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 32px;
  }
  .nav-drawer-link {
    font-size: 30px;
  }
}

/* Tablets and small laptops: the bar already carries the dashboard and download
   actions here, so the drawer drops its copies and sets pages beside audiences. */
@media (min-width: 769px) {
  .nav-mobile-drawer {
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
    align-content: start;
    column-gap: 7vw;
    padding-top: 20px;
    padding-bottom: calc(20px + var(--liftag-safe-bottom));
    scroll-padding-bottom: 0;
  }
  .nav-drawer-link {
    font-size: clamp(40px, 5vw, 56px);
  }
  .nav-drawer-audience {
    display: block;
    padding-bottom: 0;
  }
  /* As tall as a page row, so the first rules of both columns meet. */
  .nav-drawer-audience__label {
    display: flex;
    align-items: center;
    min-height: var(--drawer-row);
    margin: 0;
    border-bottom: 1px solid var(--liftag-rule);
    font-size: 15px;
  }
  .nav-drawer-audience__item {
    display: grid;
    grid-template-columns: 34px 1fr;
    align-items: start;
    gap: 3px 20px;
    padding: 18px 0;
    text-align: left;
  }
  .nav-drawer-audience__item + .nav-drawer-audience__item {
    border-top: 1px solid var(--liftag-rule);
    border-left: 0;
  }
  .nav-drawer-audience__item .nav-symbol {
    grid-row: 1 / span 2;
    width: 34px;
    height: 34px;
  }
  .nav-drawer-audience__title {
    font-size: 20px;
  }
  .nav-drawer-audience__hint {
    display: block;
    color: var(--nav-dim);
    font-size: 15px;
    line-height: 1.45;
    text-wrap: pretty;
  }
  .nav-drawer-actions {
    display: none;
  }
}

/* Five links and one menu fit a 1200px laptop in both languages; the hamburger
   only takes over below that. Matches DESKTOP_NAV_MIN_PX. */
@media (min-width: 1200px) {
  .site-nav {
    font-size: clamp(14px, 1.04vw, 16px);
  }
  .nav-mobile-drawer {
    display: none;
  }
}
@media (max-width: 1199px) {
  .nav-center-links {
    display: none;
  }
  .nav-mobile-toggle {
    display: flex;
  }
}
@media (max-width: 768px) {
  .nav-actions {
    gap: 2px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-nav.is-home {
    animation: none;
  }
  .site-nav.is-deferred,
  .nav-link::after,
  .nav-audience__chevron,
  .nav-audience__arrow,
  .nav-app-cta,
  .nav-dashboard-mobile,
  .nav-mobile-toggle .line {
    transition: none;
  }
  /* These still fade, they just do not travel. */
  .nav-audience__panel,
  .nav-mobile-drawer {
    transform: none;
  }
}
</style>
