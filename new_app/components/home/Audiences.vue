<script setup lang="ts">
import { en, sk } from '~/i18n/messages/shell'

const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const audiences = [
  { id: 'lifters', label: 'lifters' },
  { id: 'gyms', label: 'owners' },
  { id: 'trainers', label: 'trainers' },
] as const
</script>

<template>
  <nav class="audiences" :aria-label="t('shell.nav.audience')">
    <div class="container">
      <NuxtLink v-for="item in audiences" :key="item.id" :to="'#' + item.id">
        <svg class="symbol" viewBox="0 0 40 40" aria-hidden="true">
          <g v-if="item.id === 'lifters'" transform="rotate(-32 20 20)">
            <path d="M2 20h36M5 14v12m30-12v12" />
            <rect x="8" y="9" width="5" height="22" rx="1" />
            <rect x="27" y="9" width="5" height="22" rx="1" />
          </g>
          <path v-else-if="item.id === 'gyms'" d="M4 35h32M7 35V10l26-5v30M12 35V19h16v16m-16-11h16m-16 5h16M7 15l26-5" />
          <g v-else transform="rotate(-20 20 20)">
            <path d="M14 11h23v7l-10 2a11 11 0 1 1-13-9ZM21 11v4h5v-4M7 14 4 9" />
            <circle cx="16" cy="22" r="5" />
          </g>
        </svg>
        <span>{{ t('shell.nav.' + item.label) }}</span>
        <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 4l16 16M5 20h15V5" />
        </svg>
      </NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
.audiences {
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}
.container {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding-block: clamp(14px, 1.65vw, 26px);
}
a {
  display: flex;
  gap: clamp(10px, 1vw, 20px);
  align-items: center;
  min-height: 48px;
  padding-inline: clamp(16px, 3.2vw, 58px);
  color: inherit;
  font: 900 clamp(18px, 2vw, 32px)/1.1 var(--liftag-font-display);
  font-stretch: 78%;
  text-decoration: none;
  text-transform: uppercase;
}
a:first-child { padding-left: 0; }
a:last-child { padding-right: 0; }
a + a { border-inline-start: 1px solid oklch(16% 0.008 210 / 32%); }
a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
svg { flex: none; width: 1.4em; fill: none; stroke: currentColor; stroke-width: 2.4; }
.arrow { width: .84em; margin-left: auto; }
@media (prefers-reduced-motion: no-preference) {
  svg { transition: transform .42s var(--ease-out-quint); }
  a:is(:hover, :focus-visible) .arrow { transform: translate(3px, 3px); }
  a:is(:hover, :focus-visible) .symbol { transform: translateY(-3px) rotate(7deg); }
}
@media (max-width: 800px) {
  a {
    flex-direction: column;
    text-align: center;
    justify-content: center;
    padding-inline: 5px;
    font: 650 clamp(14px, 3.6vw, 18px)/1.2 var(--liftag-font-body);
    text-transform: none;
    text-wrap: balance;
    gap: 5px;
  }
  .symbol { width: 28px; }
  .arrow { display: none; }
}
</style>
