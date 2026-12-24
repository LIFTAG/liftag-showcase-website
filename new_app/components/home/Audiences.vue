<script setup lang="ts">
import { AUDIENCE_SYMBOLS } from '~/lib/audienceSymbols'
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
    <NuxtLink v-for="item in audiences" :key="item.id" :to="'#' + item.id" :class="`is-${item.label}`">
      <svg class="symbol" viewBox="0 0 40 40" aria-hidden="true">
        <g :transform="AUDIENCE_SYMBOLS[item.label].turn || undefined">
          <path :d="AUDIENCE_SYMBOLS[item.label].frame" />
          <path v-if="AUDIENCE_SYMBOLS[item.label].slats" class="slats" :d="AUDIENCE_SYMBOLS[item.label].slats" />
        </g>
      </svg>
      <span>{{ t('shell.nav.' + item.label) }}</span>
      <svg class="arrow" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v17M4.5 12.5 12 20l7.5-7.5" />
      </svg>
    </NuxtLink>
  </nav>
</template>

<style scoped>
/* Joined to the hero above it, so it keeps the hero's and the nav's margins
   rather than the capped container of the sections below. */
.audiences {
  --gutter: 5.65vw;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding:
    clamp(14px, 1.65vw, 26px)
    max(var(--gutter), var(--liftag-safe-right))
    clamp(14px, 1.65vw, 26px)
    max(var(--gutter), var(--liftag-safe-left));
  background: var(--liftag-primary);
  color: var(--liftag-ink);
}
a {
  position: relative;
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

/* The nav's hover rule, in ink. The uneven padding drops the capitals onto the
   symbol's centre line. */
a span {
  background: linear-gradient(currentColor 0 0) left bottom / 0 3px no-repeat;
  padding-block: 8px 2px;
}
a:is(:hover, :focus-visible) span { background-size: 100% 3px; }

/* Each symbol does its own job: the dumbbell is pressed level, the shutter rolls
   up a slat, the whistle blows. */
@media (prefers-reduced-motion: no-preference) {
  a span { transition: background-size .42s var(--ease-out-quint); }
  .arrow, .symbol, .slats { transition: transform .42s var(--ease-out-quint); }
  a:is(:hover, :focus-visible) .arrow { transform: translateY(4px); }
  .is-lifters:is(:hover, :focus-visible) .symbol { transform: translateY(-3px) rotate(32deg); }
  .is-owners:is(:hover, :focus-visible) .slats { transform: translateY(-5px); }
  .is-trainers:is(:hover, :focus-visible) .symbol { animation: blow .42s linear; }
}
@keyframes blow {
  20%, 60% { transform: rotate(-7deg); }
  40%, 80% { transform: rotate(7deg); }
}

/* Cells fill from the top, so the symbols stay level when one label wraps. */
@media (max-width: 800px) {
  a {
    flex-direction: column;
    text-align: center;
    padding-inline: 5px;
    font: 650 clamp(14px, 3.6vw, 18px)/1.2 var(--liftag-font-body);
    text-transform: none;
    text-wrap: balance;
    gap: 5px;
  }
  .symbol { width: 28px; }
  .arrow { display: none; }
  a span { padding-block: 0 3px; }
  a:active { background: oklch(16% 0.008 210 / 12%); }
}
@media (max-width: 760px) {
  .audiences { --gutter: 20px; }
}
</style>
