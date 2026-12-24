<script setup lang="ts">
const props = defineProps<{
  modelValue: string
  placeholder: string
  ariaLabel: string
  clearAriaLabel: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  focus: [event: FocusEvent]
  blur: [event: FocusEvent]
}>()

const inputRef = ref<HTMLInputElement | null>(null)

function onInput(event: Event) {
  emit('update:modelValue', (event.target as HTMLInputElement).value)
}

function clear() {
  emit('update:modelValue', '')
  inputRef.value?.focus()
}

function finishSearch() {
  inputRef.value?.blur()
}

// "/" jumps to search from anywhere on the page, like the app's picker.
function onKeydown(event: KeyboardEvent) {
  if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
  const target = event.target as HTMLElement | null
  if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return
  event.preventDefault()
  inputRef.value?.focus()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="cat-search" :class="{ 'has-value': props.modelValue.length > 0 }">
    <svg class="cat-search__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.4-3.4" />
    </svg>
    <input
      ref="inputRef"
      :value="props.modelValue"
      type="search"
      class="cat-search__input"
      :placeholder="props.placeholder"
      autocomplete="off"
      autocorrect="off"
      autocapitalize="none"
      spellcheck="false"
      enterkeyhint="search"
      :aria-label="props.ariaLabel"
      @input="onInput"
      @focus="emit('focus', $event)"
      @blur="emit('blur', $event)"
      @keydown.enter="finishSearch"
    >
    <button
      v-if="props.modelValue.length > 0"
      type="button"
      class="cat-search__clear"
      :aria-label="props.clearAriaLabel"
      @click="clear"
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    </button>
    <kbd v-else class="cat-search__kbd" aria-hidden="true">/</kbd>
  </div>
</template>

<style scoped>
.cat-search {
  position: relative;
  display: flex;
  align-items: center;
  /* A flex item in every host: without this the input's default width sets a floor. */
  min-width: 0;
  max-width: 560px;
  border: 1px solid color-mix(in oklab, var(--liftag-chalk) 46%, transparent);
  border-radius: 4px;
  background: var(--liftag-ink);
  transition: border-color 160ms ease;
}

.cat-search:hover {
  border-color: color-mix(in oklab, var(--liftag-chalk) 72%, transparent);
}

.cat-search:focus-within {
  border-color: var(--liftag-primary);
  box-shadow: inset 0 0 0 1px var(--liftag-primary);
}

.cat-search__icon {
  flex: 0 0 auto;
  margin-left: 14px;
  color: color-mix(in oklab, var(--liftag-chalk) 66%, transparent);
}

.cat-search:focus-within .cat-search__icon {
  color: var(--liftag-primary);
}

.cat-search__input {
  flex: 1 1 auto;
  min-width: 0;
  padding: 13px 12px;
  border: none;
  background: transparent;
  color: var(--liftag-chalk);
  font-family: var(--liftag-font-body);
  font-size: 16px;
  text-overflow: ellipsis;
  caret-color: var(--liftag-primary);
}

/* The field's own border carries the focus state. */
.cat-search__input:focus {
  outline: none;
}

.cat-search__input::placeholder {
  color: color-mix(in oklab, var(--liftag-chalk) 60%, transparent);
  opacity: 1;
}

.cat-search__input::-webkit-search-cancel-button {
  display: none;
}

.cat-search__kbd {
  flex: 0 0 auto;
  margin-right: 12px;
  padding: 2px 8px;
  border: 1px solid var(--liftag-rule);
  border-radius: 4px;
  color: color-mix(in oklab, var(--liftag-chalk) 66%, transparent);
  font-family: var(--liftag-font-body);
  font-size: 13px;
}

.cat-search:focus-within .cat-search__kbd {
  visibility: hidden;
}

.cat-search__clear {
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  margin-right: 8px;
  padding: 0;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--liftag-chalk);
  cursor: pointer;
}

.cat-search__clear:hover {
  background: color-mix(in oklab, var(--liftag-chalk) 14%, transparent);
}

.cat-search__clear:focus-visible {
  outline: 2px solid var(--liftag-primary);
  outline-offset: -2px;
}

@media (max-width: 720px) {
  .cat-search__kbd {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cat-search {
    transition: none;
  }
}
</style>
