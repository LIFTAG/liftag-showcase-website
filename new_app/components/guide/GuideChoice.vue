<script setup lang="ts" generic="T extends string | number">
/** One question with a short list of answers, as native radio buttons. */
defineProps<{
  legend: string
  name: string
  options: { value: T, label: string, disabled?: boolean }[]
}>()
const model = defineModel<T>({ required: true })
</script>

<template>
  <fieldset class="guide-choice">
    <legend>{{ legend }}</legend>
    <div class="guide-choice-options">
      <label v-for="option in options" :key="option.value" :class="{ disabled: option.disabled }">
        <input v-model="model" type="radio" :name="name" :value="option.value" :disabled="option.disabled">
        <span>{{ option.label }}</span>
      </label>
    </div>
  </fieldset>
</template>

<style scoped>
.guide-choice { min-width: 0; margin: 0; padding: 0; border: 0; }
.guide-choice legend { margin-bottom: 10px; padding: 0; font-size: 15px; font-weight: 600; line-height: 1.4; }
.guide-choice-options { display: flex; flex-wrap: wrap; gap: 8px; }
.guide-choice label { position: relative; }
.guide-choice input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.guide-choice span {
  display: flex; align-items: center; min-height: 44px; padding: 0 14px; border: 1px solid oklch(34% .01 115); border-radius: 10px;
  color: var(--guide-soft); font-size: 14px; line-height: 1.3; transition: border-color .15s, color .15s, background-color .15s;
}
.guide-choice input:hover + span { border-color: oklch(52% .02 115); color: oklch(96% .007 115); }
.guide-choice input:checked + span { border-color: var(--liftag-primary); background: rgba(204, 255, 0, .1); color: oklch(98% .01 115); font-weight: 600; }
.guide-choice input:focus-visible + span { outline: 2px solid var(--liftag-primary); outline-offset: 3px; }
.guide-choice .disabled span { border-style: dashed; color: oklch(52% .008 115); }
.guide-choice .disabled input { cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) { .guide-choice span { transition: none; } }
</style>
