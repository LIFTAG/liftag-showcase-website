<script setup lang="ts">
defineProps<{
  nextPath?: string
  previousPath?: string
  remaining: number
  locale: string
}>()
const emit = defineEmits<{ more: [] }>()
</script>

<template>
  <nav v-if="nextPath || previousPath" class="catalog-pagination" :aria-label="locale === 'sk' ? 'Stránky katalógu' : 'Catalog pages'">
    <NuxtLink v-if="previousPath" :to="previousPath" class="btn-ghost" :prefetch="false">
      <HoloPill />{{ locale === 'sk' ? 'Predchádzajúca stránka' : 'Previous page' }}
    </NuxtLink>
    <a v-if="nextPath" :href="nextPath" class="btn-ghost" @click.prevent="emit('more')">
      <HoloPill />{{ locale === 'sk' ? `Zobraziť ďalšie (${remaining})` : `Show more (${remaining})` }}
    </a>
  </nav>
</template>

<style scoped>
.catalog-pagination {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-top: 40px;
  padding-top: 28px;
  border-top: 1px solid var(--liftag-rule);
}

.catalog-pagination a {
  text-decoration: none;
}

@media (max-width: 768px) {
  .catalog-pagination {
    margin-top: 28px;
    padding-top: 20px;
  }

  .catalog-pagination a {
    flex: 1 1 100%;
    justify-content: center;
    text-align: center;
  }
}
</style>
