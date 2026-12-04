import { publicGymHref, type PublicAddress, type GymPageAddress } from '~/utils/gymAddresses'
import { sitePathLocale } from '~/utils/siteLocale'

export function fetchGymPageAddress(gym: string, machine?: string) {
  return $fetch<GymPageAddress>(`/api/explore/gym-addresses/${encodeURIComponent(gym)}`, {
    query: { machine },
    retry: 0,
  })
}

export async function useGymPageAddress(section?: 'equipment', machine?: string) {
  const app = useNuxtApp()
  const route = useRoute()
  const gym = String(route.params.id)
  const { data, error } = await useAsyncData(`gym-address:${gym}:${machine ?? ''}`, () => fetchGymPageAddress(gym, machine))
  if (error.value || !data.value) throw createError({
    statusCode: error.value?.statusCode === 404 ? 404 : 503,
    statusMessage: error.value?.statusCode === 404 ? 'Not found' : 'Gym directory temporarily unavailable',
    fatal: true,
  })
  const address = data.value
  const path = publicGymHref(address.gym.slug, sitePathLocale(route.path) ?? 'en', section, address.machine?.slug)
  if (route.path !== path) {
    await app.runWithContext(() => navigateTo({ path, query: route.query, hash: route.hash }, { replace: true, redirectCode: 301 }))
  }
  return address
}

export async function useGymAddressDirectory() {
  const { data } = await useAsyncData('gym-address-directory', () => $fetch<PublicAddress[]>('/api/explore/gym-addresses'))
  return computed(() => new Map(data.value?.map(({ id, slug }) => [id, slug])))
}
