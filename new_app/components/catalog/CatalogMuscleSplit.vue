<script setup lang="ts">
defineProps<{
  label: string
  count: number
  leading?: boolean
}>()
</script>

<template>
  <div class="cat-split" :class="{ 'is-leading': leading }" role="presentation">
    <h2 class="display cat-split__label">{{ label }}</h2>
    <span class="cat-split__count">{{ count }}</span>
  </div>
</template>

<style scoped>
.cat-split {
  display: flex;
  grid-column: 1 / -1;
  gap: 12px;
  align-items: baseline;
  margin: 24px 0 0;
  padding: 20px 0 0;
  border-top: 1px solid var(--liftag-rule);
}

.cat-split.is-leading {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

.cat-split__label {
  font-size: clamp(24px, 2.4vw, 32px);
}

.cat-split__count {
  color: color-mix(in oklab, var(--liftag-chalk) 66%, transparent);
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
</style>
