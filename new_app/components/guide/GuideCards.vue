<script setup lang="ts">
import type { GuideCard } from '~/utils/guideData'

defineProps<{ cards: GuideCard[] }>()
const { href } = useSiteLocale()
</script>

<template>
  <ul class="guide-cards">
    <li v-for="card in cards" :key="card.path">
      <a :href="href(card.path)">
        <strong>{{ card.title }}</strong>
        <span>{{ card.body }}</span>
      </a>
    </li>
  </ul>
</template>

<style scoped>
.guide-cards { margin: 0; padding: 0; list-style: none; border-top: 1px solid var(--guide-line); }
.guide-cards a {
  display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr) 20px; gap: 8px 32px; align-items: baseline;
  padding: 20px 0; border-bottom: 1px solid var(--guide-line); color: inherit; text-decoration: none; transition: color .2s;
}
.guide-cards a::after { content: '→'; color: var(--liftag-primary); }
.guide-cards strong { font-family: var(--liftag-font-headline); font-size: 19px; font-weight: 500; line-height: 1.3; letter-spacing: -.02em; }
.guide-cards span { color: var(--guide-soft); font-size: 14px; line-height: 1.6; }
.guide-cards a:hover strong { color: var(--liftag-primary); }
@media (max-width: 700px) {
  .guide-cards a { grid-template-columns: minmax(0, 1fr) 20px; }
  .guide-cards span { grid-column: 1; grid-row: 2; }
}
</style>
