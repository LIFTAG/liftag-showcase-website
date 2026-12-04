<script setup lang="ts">
import type { GymMachineDetail } from '~/types/discovery'
import { gymEquipmentModelNote } from '~/utils/gymEquipmentModelNote'
import { publicGymHref, type PublicAddress } from '~/utils/gymAddresses'
import '~/assets/css/discovery.css'
const props = defineProps<{ gym: PublicAddress; machine: PublicAddress; indexable: boolean }>()
/** The gym's timezone only arrives with the response, so the locale resolves after it. */
const { preference } = useSiteLocale()
const { data, error, status, refresh } = await useDiscoveryResource<GymMachineDetail>(
  () => `/api/explore/gyms/${props.gym.id}/machines/${props.machine.id}`,
  preference,
)
const presentation = computed(() => data.value && {
  ...data.value,
  gym: { ...data.value.gym, websiteSlug: props.gym.slug },
})
const { locale, copy } = useDiscoveryLocale(() => data.value?.gym.timezone)
const machineName = computed(() => data.value?.name ?? copy.value.gymMachine)
const gymName = computed(() => data.value?.gym.name ?? copy.value.gym)
const machineTitle = computed(() => `${machineName.value} · ${gymName.value}`)
const modelNote = computed(() => gymEquipmentModelNote(props.gym.id, locale.value))
const machineDescription = computed(() => [
  data.value?.description ?? copy.value.gymMachineDescription
    .replace('{machine}', machineName.value)
    .replace('{gym}', gymName.value),
  modelNote.value,
].filter(Boolean).join(' '))
useDiscoverySeo({
  name: machineTitle,
  description: machineDescription,
  locale,
  photo: () => data.value?.media.find((m) => m.type === 'image')?.url,
  canonicalPath: () => publicGymHref(props.gym.slug, locale.value, 'equipment', props.machine.slug),
  noindex: () => !props.indexable || Boolean(error.value),
  parents: () => [
    { name: gymName.value, path: publicGymHref(props.gym.slug, locale.value) },
    { name: copy.value.equipment, path: publicGymHref(props.gym.slug, locale.value, 'equipment') },
  ],
})
</script>
<template>
  <div v-if="!presentation || error" class="discovery-root discovery-shell">
    <DiscoveryState
      :locale="locale"
      :loading="status === 'pending'"
      :error="Boolean(error)"
      :unavailable="error?.statusCode === 404"
      @retry="refresh()"
    />
  </div>
  <CatalogMachinePresentation v-else :gym-machine="presentation" :locale="locale">
    <template #info>
      <div class="ma-gym-context">
        <span v-if="presentation.manufacturer" class="protocol">{{ presentation.manufacturer.name }}</span>
        <p v-if="modelNote" class="d-small d-muted ma-model-note">{{ modelNote }}</p>
        <NuxtLink :to="publicGymHref(gym.slug, locale)">
          <DiscoveryIcon name="pin" :size="16" />
          {{ presentation.gym.name }}
        </NuxtLink>
      </div>
    </template>
  </CatalogMachinePresentation>
</template>
<style scoped>
.ma-gym-context {
  display: grid;
  gap: 12px;
  margin-top: 24px;
}
.ma-model-note {
  margin: 0;
}
.ma-gym-context > span {
  font-size: 11px;
  color: var(--liftag-fg-tertiary);
}
.ma-gym-context a {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--liftag-primary);
  text-decoration: none;
  font-size: 13px;
  min-height: 44px;
}
.ma-gym-context a:hover {
  text-decoration: underline;
}
</style>
