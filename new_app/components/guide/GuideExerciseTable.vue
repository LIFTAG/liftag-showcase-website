<script setup lang="ts">
import type { SlotView } from '~/utils/slotView'
import { en, sk } from '~/i18n/messages/guides'

const props = defineProps<{ slots: SlotView[], label?: string }>()
const { t } = useI18n({ useScope: 'local', messages: { en, sk } })
const { href } = useSiteLocale()
const hasRest = computed(() => props.slots.some(slot => slot.rest))
const hasSwaps = computed(() => props.slots.some(slot => slot.swaps.length))
</script>

<template>
  <div class="exercise-table-wrap">
    <table class="exercise-table" :aria-label="label">
      <thead>
        <tr>
          <th scope="col">{{ t('guides.plans.exercise') }}</th>
          <th scope="col">{{ t('guides.plans.sets') }}</th>
          <th v-if="hasRest" scope="col">{{ t('guides.plans.rest') }}</th>
          <th v-if="hasSwaps" scope="col">{{ t('guides.plans.swap') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="slot in slots" :key="slot.slug">
          <th scope="row">
            <div class="exercise-cell">
              <img :src="slot.photo" width="320" height="180" loading="lazy" decoding="async" alt="">
              <div>
                <a :href="href(slot.path)">{{ slot.name }}</a>
                <span class="exercise-cue">{{ slot.cue }}</span>
              </div>
            </div>
          </th>
          <td class="exercise-dose" :data-label="t('guides.plans.sets')">{{ slot.dose }}</td>
          <td v-if="hasRest" class="exercise-rest" :data-label="t('guides.plans.rest')">{{ slot.rest }}</td>
          <td v-if="hasSwaps" class="exercise-swap" :data-label="t('guides.plans.swap')">
            <template v-for="(swap, index) in slot.swaps" :key="swap.path"><template v-if="index">, </template><a :href="href(swap.path)">{{ swap.name }}</a></template>
            <template v-if="!slot.swaps.length">–</template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.exercise-table { width: 100%; border-collapse: collapse; }
.exercise-table thead th { padding: 0 16px 10px 0; color: oklch(68% .008 115); font-size: 12px; font-weight: 500; text-align: left; white-space: nowrap; }
.exercise-table tbody th,
.exercise-table td { padding: 16px 16px 16px 0; border-top: 1px solid var(--guide-line); text-align: left; vertical-align: middle; font-weight: 400; }
.exercise-cell { display: grid; grid-template-columns: 112px minmax(0, 1fr); gap: 16px; align-items: center; }
.exercise-cell img { display: block; width: 100%; height: auto; border-radius: 9px; background: #000; filter: brightness(1.2); }
.exercise-cell a { color: oklch(96% .007 115); font-size: 16px; font-weight: 600; line-height: 1.35; text-decoration: none; }
.exercise-cell a:hover { color: var(--liftag-primary); }
.exercise-cue { display: block; max-width: 46ch; margin-top: 4px; color: var(--guide-soft); font-size: 13px; line-height: 1.5; }
.exercise-dose { color: var(--liftag-primary); font-size: 16px; font-weight: 600 !important; font-variant-numeric: tabular-nums; white-space: nowrap; }
.exercise-rest { color: var(--guide-soft); font-size: 14px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.exercise-swap { width: 22%; color: var(--guide-soft); font-size: 13px; line-height: 1.5; }
.exercise-swap a { color: inherit; text-decoration-color: oklch(45% .01 115); text-underline-offset: 3px; }

/* On phones each row becomes a card: the table is read between sets, one exercise at a time. */
@media screen and (max-width: 760px) {
  .exercise-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .exercise-table, .exercise-table tbody { display: block; }
  .exercise-table tr { display: grid; grid-template-columns: auto auto minmax(0, 1fr); gap: 10px 24px; padding: 18px 0; border-top: 1px solid var(--guide-line); }
  .exercise-table tbody th { grid-column: 1 / -1; }
  .exercise-table tbody th, .exercise-table td { display: block; width: auto; padding: 0; border: 0; }
  .exercise-table td::before { content: attr(data-label); display: block; margin-bottom: 2px; color: oklch(68% .008 115); font-size: 12px; font-weight: 400; }
  .exercise-swap { grid-column: 1 / -1; }
  .exercise-cell { grid-template-columns: 96px minmax(0, 1fr); gap: 14px; align-items: start; }
}
@media print { .exercise-table tr { break-inside: avoid; } }
</style>
