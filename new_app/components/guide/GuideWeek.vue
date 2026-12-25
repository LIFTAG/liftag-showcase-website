<script setup lang="ts">
import { en, sk } from '~/i18n/messages/guides'

/** Seven entries, Monday to Sunday. `rest` days are quieter than training days. */
defineProps<{ days: { label: string, rest: boolean }[] }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const weekdays = computed(() => t('guides.plans.weekdays').split(','))
</script>

<template>
  <ol class="guide-week">
    <li v-for="(day, index) in days" :key="weekdays[index]" :class="{ rest: day.rest }">
      <span>{{ weekdays[index] }}</span><strong>{{ day.label }}</strong>
    </li>
  </ol>
</template>

<style scoped>
.guide-week { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 8px; margin: 0; padding: 0; list-style: none; }
.guide-week li { min-height: 86px; padding: 14px; border: 1px solid rgba(204, 255, 0, .3); border-radius: 12px; background: rgba(204, 255, 0, .06); }
.guide-week li.rest { border-color: var(--guide-line); background: transparent; }
.guide-week span { display: block; margin-bottom: 8px; color: oklch(68% .008 115); font-size: 12px; }
.guide-week strong { font-size: 15px; font-weight: 600; line-height: 1.3; }
.guide-week .rest strong { color: oklch(68% .008 115); font-weight: 400; }
@media screen and (max-width: 760px) {
  .guide-week { grid-template-columns: minmax(0, 1fr); gap: 0; border-top: 1px solid var(--guide-line); }
  .guide-week li, .guide-week li.rest { display: flex; align-items: baseline; gap: 18px; min-height: 0; padding: 11px 0; border: 0; border-bottom: 1px solid var(--guide-line); border-radius: 0; background: transparent; }
  .guide-week span { width: 32px; margin: 0; font-size: 13px; }
  .guide-week li:not(.rest) strong { color: var(--liftag-primary); }
}
</style>
