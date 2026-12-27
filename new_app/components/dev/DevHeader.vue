<script setup lang="ts">
const text = useDevText()
const ready = useDevReady()
const { service, guide, api } = useDevLinks()
const menu = shallowRef(false)
const toggle = useTemplateRef<HTMLButtonElement>('toggle')
const menuId = useId()
const items = ['services', 'work', 'process'] as const
const to = (key: typeof items[number]) => service('#' + key)

function toggleMenu() {
  // WebKit can leave focus outside the header on tap. Keep Escape and Tab
  // working from the disclosure in every browser.
  toggle.value?.focus({ preventScroll: true })
  menu.value = !menu.value
}

function closeMenu() {
  if (menu.value) toggle.value?.focus({ preventScroll: true })
  menu.value = false
}

function onFocusOut(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && !(event.currentTarget as HTMLElement).contains(event.relatedTarget))
    menu.value = false
}
</script>

<template>
  <header class="dv-bar" @keydown.esc="closeMenu" @focusout="onFocusOut">
    <div class="dv-container dv-bar__inner">
      <a class="dv-brand" :href="service()" aria-label="LIFTAG Dev" @click="menu = false">
        <DevWordmark />
      </a>
      <nav class="dv-links" :aria-label="text('navLabel')">
        <a v-for="key in items" :key="key" :href="to(key)">{{ text(key) }}</a>
        <a :href="api">{{ text('api') }}</a>
        <a :href="guide">{{ text('guide') }}</a>
      </nav>
      <div class="dv-bar__end">
        <SiteLanguageSelect include-code-in-label @select="menu = false" />
        <a class="dv-button dv-talk" :href="service('#brief')" @click="menu = false">
          {{ text('talk') }} <DevArrow />
        </a>
        <button ref="toggle" type="button" class="dv-toggle" :disabled="!ready" :aria-expanded="menu" :aria-controls="menuId"
          :aria-label="text(menu ? 'closeMenu' : 'menu')" @click="toggleMenu">
          <span /><span />
        </button>
      </div>
    </div>
    <div v-if="menu" class="dv-cover" aria-hidden="true" @click="closeMenu" />
    <nav v-show="menu" :id="menuId" class="dv-drawer" :aria-label="text('navLabel')" @click="menu = false">
      <a v-for="key in items" :key="key" :href="to(key)">{{ text(key) }} <DevArrow /></a>
      <a :href="api">{{ text('api') }} <DevArrow /></a>
      <a :href="guide">{{ text('guide') }} <DevArrow /></a>
      <a :href="service('#faq')">{{ text('questions') }} <DevArrow /></a>
      <a :href="service('#brief')">{{ text('start') }} <DevArrow /></a>
    </nav>
  </header>
</template>

<style scoped>
.dv-bar {
  position: sticky;
  top: 0;
  z-index: 20;
  padding-top: var(--liftag-safe-top);
  background: var(--dv-bg);
  border-bottom: 1px solid var(--dv-line);
}
.dv-bar__inner, .dv-bar__end, .dv-brand, .dv-links { display: flex; align-items: center; }
.dv-bar__inner { min-height: var(--dv-bar); justify-content: space-between; gap: 1rem; }
.dv-brand { color: var(--dv-fg); text-decoration: none; }
.dv-bar__end { gap: clamp(.5rem, 1.4vw, 1.7rem); }
.dv-links { gap: clamp(20px, 2.4vw, 48px); }
.dv-links a, .dv-drawer a {
  color: oklch(86% .005 136);
  font-size: .91rem;
  font-weight: 510;
  letter-spacing: -.02em;
  text-decoration: none;
  padding-block: 14px;
  transition: color .18s ease-out;
}
.dv-links a:is(:hover, :focus-visible), .dv-drawer a:focus-visible { color: var(--dv-accent); }
.dv-talk {
  white-space: nowrap;
  min-height: 44px;
  padding: 0 20px;
  gap: 14px;
  border: 1px solid oklch(95% .005 144 / .37);
  color: var(--dv-fg);
  background: transparent;
  border-radius: 8px;
  font-size: .875rem;
}
.dv-talk .dv-arrow { width: 17px; color: var(--dv-accent); transform: rotate(-45deg); }
@media (hover: hover) and (pointer: fine) {
  .dv-bar .dv-talk:hover { background: var(--dv-fg); color: var(--dv-bg); }
  .dv-talk:hover .dv-arrow { color: currentColor; }
}
.dv-toggle, .dv-drawer, .dv-cover { display: none; }
@media (max-width: 1080px) {
  .dv-links { display: none; }
  .dv-bar__end { margin-right: -10px; }
  .dv-toggle {
    display: grid;
    place-content: center;
    gap: 6px;
    width: 44px;
    height: 44px;
    border: 0;
    background: transparent;
    color: var(--dv-fg);
  }
  .dv-toggle span { display: block; width: 24px; height: 2px; background: currentColor; }
  .dv-toggle[aria-expanded=true] span:first-child { transform: translateY(4px) rotate(45deg); }
  .dv-toggle[aria-expanded=true] span:last-child { transform: translateY(-4px) rotate(-45deg); }
  .dv-drawer {
    display: grid;
    position: absolute;
    top: 100%;
    width: 100%;
    max-height: calc(100dvh - var(--dv-bar) - var(--liftag-safe-top));
    overflow: auto;
    background: var(--dv-bg);
    padding: 0 var(--dv-gap) 22px;
  }
  .dv-drawer a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font: 530 1.65rem/1.1 var(--dv-display);
    letter-spacing: -.05em;
    border-top: 1px solid var(--dv-line);
  }
  .dv-drawer a:last-child { color: var(--dv-accent); }
  .dv-cover {
    display: block;
    position: fixed;
    inset: calc(var(--dv-bar) + var(--liftag-safe-top)) 0 0;
    background: rgb(5 6 6 / .7);
  }
}
@media (max-width: 640px) {
  .dv-bar__end { gap: 6px; }
  .dv-bar__inner { gap: 0; }
  .dv-talk { padding: 0 12px; min-height: 38px; gap: 6px; font-size: .8rem; }
  .dv-talk .dv-arrow { width: 16px; }
  .dv-bar :deep(.site-language) { width: 52px; flex-basis: 52px; }
  .dv-bar :deep(.site-language-globe) { display: none; }
}
@media (max-width: 380px) {
  .dv-talk { display: none; }
}
@media (min-width: 381px) and (max-width: 420px) {
  .dv-talk .dv-arrow { display: none; }
  .dv-bar :deep(.dv-mark) { font-size: 1.16rem; }
}
@media (prefers-reduced-motion: no-preference) {
  .dv-toggle span { transition: transform 180ms var(--ease-out-quart); }
  .dv-drawer { animation: dv-menu-in 210ms var(--ease-out-quart); }
}
@keyframes dv-menu-in { from { opacity: .25; transform: translateY(-10px); } }
</style>
