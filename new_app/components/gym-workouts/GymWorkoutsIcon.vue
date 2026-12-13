<script lang="ts">
/** Module scope: a workout list draws dozens of icons off this one table. */
const paths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'm9 6 6 6-6 6',
  back: 'm15 6-6 6 6 6',
  share: 'M12 15V4M8 7.5l4-4 4 4M5 12v6.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V12',
  close: 'm6 6 12 12M18 6 6 18',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2',
  list: 'M4 7h16M4 12h16M4 17h10',
  calendar: 'M6.5 5h11a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3ZM3.5 10h17M8 3v4M16 3v4',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  external: 'M7 7h10v10M17 7 6 18',
  qr: 'M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3M9 9h2v2H9ZM13 13h2v2h-2ZM13 9h2M9 13v2',
  dumbbell: 'M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3M6.5 11h11A1.5 1.5 0 0 1 19 12.5v6a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 18.5v-6A1.5 1.5 0 0 1 6.5 11Z',
  play: 'M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z',
} as const
export type GymWorkoutsIconName = keyof typeof paths
</script>
<script setup lang="ts">
withDefaults(
  defineProps<{ name: GymWorkoutsIconName; size?: number; stroke?: number; solid?: boolean }>(),
  { size: 18, stroke: 2.2 },
)
</script>
<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    :fill="solid ? 'currentColor' : 'none'"
    :stroke="solid ? 'none' : 'currentColor'"
    :stroke-width="stroke"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
