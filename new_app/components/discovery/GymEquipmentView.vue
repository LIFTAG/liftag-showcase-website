<script setup lang="ts">
import EquipmentCard from '~/components/discovery/EquipmentCard.vue'
import type { EquipmentItem, GymDetail } from '~/types/discovery'
import { gymEquipmentModelNote } from '~/utils/gymEquipmentModelNote'
import { publicGymHref } from '~/utils/gymAddresses'
import { defaultDiscoveryLocale, normalizedIds, toggleDiscoveryId, writeEquipmentListQuery } from '~/utils/discovery'
import { discoveryCount } from '~/utils/discoveryCopy'
import { SITE_URL } from '~/utils/seoSchema'
import { muscleDisplayName } from '~/utils/catalogLocale'
/** Server caps: the equipment endpoint accepts 100 brands and 32 muscle groups. */
const MANUFACTURER_CAP = 100,
  CATEGORY_CAP = 32
const props = defineProps<{ id: string; slug: string; indexable: boolean }>()
const route = useRoute()
const searchField = useTemplateRef<{ focus: () => void }>('searchField')
onMounted(() => {
  if (route.query.focus === '1') searchField.value?.focus()
})
/** The gym's timezone only arrives with the response, so the locale resolves after it. */
const { preference, switching } = useSiteLocale()
const {
  data: detail,
  error: detailError,
  refresh,
} = await useDiscoveryResource<GymDetail>(() => `/api/explore/gyms/${props.id}`, preference)
const { locale, copy } = useDiscoveryLocale(() => detail.value?.gym.timezone)
const search = shallowRef(typeof route.query.q === 'string' ? route.query.q : ''),
  settled = shallowRef(search.value)
const manufacturers = ref(normalizedIds(route.query.manufacturers, MANUFACTURER_CAP)),
  categories = ref(normalizedIds(route.query.categories, CATEGORY_CAP))
watch(search, (value, _, cleanup) => {
  const timeout = setTimeout(() => {
    settled.value = value
  }, 300)
  cleanup(() => clearTimeout(timeout))
})
const query = computed(() => ({
  lang: locale.value,
  addressLocale: defaultDiscoveryLocale(detail.value?.gym.timezone ?? null),
  search: settled.value,
  manufacturers: manufacturers.value.join(','),
  categories: categories.value.join(','),
}))
const equipment = await useDiscoveryPage<EquipmentItem>(
  () => `/api/explore/gyms/${props.id}/equipment`,
  query,
)
const { data: muscleGroups } = useFetch<{ id: string; name: string; slug: string }[]>(
  '/api/explore/categories',
  { query: computed(() => ({ lang: locale.value })) },
)
const filtered = computed(
  () => manufacturers.value.length > 0 || categories.value.length > 0 || Boolean(search.value),
)
const modelNote = computed(() => gymEquipmentModelNote(props.id, locale.value))
const equipmentDescription = computed(() => [
  copy.value.equipmentDescription.replace('{gym}', detail.value?.gym.name ?? copy.value.gym),
  modelNote.value,
].filter(Boolean).join(' '))
function clearFilters() {
  search.value = ''
  manufacturers.value = []
  categories.value = []
}
watch(
  () => [
    typeof route.query.q === 'string' ? route.query.q : '',
    normalizedIds(route.query.manufacturers, MANUFACTURER_CAP).join(','),
    normalizedIds(route.query.categories, CATEGORY_CAP).join(','),
  ] as const,
  ([q, brands, muscles], [previousQ, previousBrands, previousMuscles]) => {
    // Language-only navigation must not replace edits awaiting the URL write.
    if (q !== previousQ) search.value = q
    if (brands !== previousBrands) manufacturers.value = normalizedIds(brands, MANUFACTURER_CAP)
    if (muscles !== previousMuscles) categories.value = normalizedIds(muscles, CATEGORY_CAP)
  },
)
function saveFilters() {
  if (switching.value) return
  void navigateTo(
    {
      path: route.path,
      query: writeEquipmentListQuery(route.query, {
        search: search.value,
        manufacturers: manufacturers.value,
        categories: categories.value,
      }),
    },
    { replace: true },
  )
}
watch(
  () => JSON.stringify([search.value, manufacturers.value, categories.value]),
  (_, __, cleanup) => {
    if (switching.value) return
    const timeout = setTimeout(saveFilters, 100)
    cleanup(() => clearTimeout(timeout))
  },
)
useDiscoverySeo({
  name: () => `${detail.value?.gym.name ?? ''} · ${copy.value.equipment}`,
  description: equipmentDescription,
  locale,
  canonicalPath: () => publicGymHref(props.slug, locale.value, 'equipment'),
  noindex: () => !props.indexable || filtered.value || Boolean(detailError.value),
  parents: () => [{ name: detail.value?.gym.name ?? copy.value.gym, path: publicGymHref(props.slug, locale.value) }],
  details: () => ({
    '@type': 'CollectionPage',
    ...(equipment.items.value.length ? {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: equipment.items.value.filter(item => item.websiteSlug).map((item, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          url: SITE_URL + publicGymHref(props.slug, locale.value, 'equipment', item.websiteSlug),
        })),
      },
    } : {}),
  }),
})
</script>
<template>
  <main id="discovery-content" class="d-wrap">
    <nav class="d-breadcrumb" :aria-label="copy.back">
      <NuxtLink :to="publicGymHref(slug, locale)">
        <DiscoveryIcon name="back" />
        {{ detail?.gym.name ?? copy.gym }}
      </NuxtLink>
    </nav>
    <DiscoveryState
      v-if="detailError"
      :locale="locale"
      error
      :unavailable="detailError.statusCode === 404"
      @retry="refresh()"
    />
    <template v-else>
      <header class="d-equipment-header">
        <div>
          <h1 class="d-title">{{ copy.equipment }}</h1>
          <p class="d-muted d-small">
            {{ detail?.gym.name }}
            <span v-if="equipment.total.value !== null">
              · {{ discoveryCount(equipment.total.value, 'machines', locale) }}
            </span>
          </p>
        </div>
        <button v-if="filtered" class="d-link" @click="clearFilters">
          {{ copy.clearFilters }}
        </button>
      </header>
      <p v-if="modelNote" class="d-small d-muted d-equipment-model-note">{{ modelNote }}</p>
      <div class="d-equipment-layout">
        <aside class="d-equipment-filters">
          <DiscoverySearch
            ref="searchField"
            v-model="search"
            :placeholder="copy.searchEquipment"
            :clear-label="copy.clear"
          />
          <details v-if="detail?.equipment?.manufacturers.length" open>
            <summary>{{ copy.manufacturers }}</summary>
            <div class="d-chips">
              <PillChip
                v-for="brand in detail.equipment!.manufacturers"
                :key="brand.id"
                :active="manufacturers.includes(brand.id)"
                @click="manufacturers = toggleDiscoveryId(manufacturers, brand.id)"
              >
                {{ brand.name }}
              </PillChip>
            </div>
          </details>
          <details v-if="muscleGroups?.length" open>
            <summary>{{ copy.muscles }}</summary>
            <div class="d-chips">
              <PillChip
                v-for="group in muscleGroups"
                :key="group.id"
                :active="categories.includes(group.id)"
                @click="categories = toggleDiscoveryId(categories, group.id)"
              >
                {{ muscleDisplayName(group.slug, group.name, locale) }}
              </PillChip>
            </div>
          </details>
        </aside>
        <section class="d-section" :aria-label="copy.equipment" :aria-busy="equipment.loading.value">
          <DiscoveryList :state="equipment" :locale="locale">
            <template #empty>
              <DiscoveryState
                :locale="locale"
                :title="filtered ? copy.noEquipmentMatch : copy.noEquipment"
              />
            </template>
            <template #default="{ items }">
              <div class="d-equipment-grid">
                <EquipmentCard
                  v-for="item in items"
                  :key="item.gymMachineId"
                  :item="item"
                  :gym-slug="slug"
                  :locale="locale"
                />
              </div>
            </template>
          </DiscoveryList>
        </section>
      </div>
    </template>
  </main>
</template>
<style scoped>
.d-equipment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  margin-bottom: 28px;
}
.d-equipment-header p {
  margin: 8px 0 0;
}
.d-equipment-model-note {
  margin: 0 0 24px;
}
.d-equipment-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 36px;
}
.d-equipment-filters {
  min-width: 0;
  display: grid;
  gap: 24px;
  align-self: start;
  position: sticky;
  top: calc(var(--liftag-nav-h, 80px) + 24px);
}
.d-equipment-filters summary {
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 12px;
}
@media (max-width: 767px) {
  .d-equipment-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }
  .d-equipment-filters {
    position: static;
    gap: 16px;
  }
  .d-equipment-filters details {
    min-width: 0;
  }
  .d-equipment-filters .d-chips {
    scrollbar-width: none;
    flex-wrap: nowrap;
    overflow-x: auto;
    padding: 4px;
  }
  .d-equipment-header {
    margin-bottom: 24px;
  }
}
</style>
