import { discoverySitemapPaths, type DiscoverySitemapGym, type DiscoverySitemapManifest } from '../../utils/discoverySitemap'
import { discoveryRecord } from '../../utils/discoveryData'
import { isTestGym } from '../../utils/gymAddresses'

import { CONCURRENCY, fetchAllPublicRows, getGymAddresses, getMachineAddresses, publicId, requirePublicIds, withRequestSlot } from './discoveryInventory'

const MAX_CANONICAL_PATHS = 25_000

async function mapConcurrent<T, R>(items: T[], work: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length)
  let next = 0
  async function worker() {
    while (next < items.length) {
      const index = next++
      results[index] = await work(items[index]!)
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, items.length) }, () => worker()))
  return results
}

async function fetchGymGraph(baseURL: string, address: Awaited<ReturnType<typeof getGymAddresses>>[number]): Promise<DiscoverySitemapGym> {
  const gymId = address.id
  const [detailResponse, equipment, routines] = await Promise.all([
    withRequestSlot(() => $fetch<unknown>(`/v1/gyms/${gymId}`, {
      baseURL,
      timeout: 12_000,
      retry: 0,
      query: { equipment: 'summary', lang: 'en' },
      headers: { 'Accept-Language': 'en' },
    })),
    getMachineAddresses(address),
    fetchAllPublicRows(baseURL, `/v1/gyms/${gymId}/routines`),
  ])
  const detail = discoveryRecord(discoveryRecord(detailResponse).data)
  const gym = discoveryRecord(detail.gym)
  if (publicId(gym.id) !== gymId || !Array.isArray(detail.trainers))
    throw new Error(`Invalid discovery detail for gym ${gymId}`)
  const trainerIds = requirePublicIds(
    detail.trainers,
    'id',
    `trainer for gym ${gymId}`,
  )
  const publicRoutines = routines
    .map(discoveryRecord)
    .filter(row => row.visibility === 'public')
  const routineIds = requirePublicIds(publicRoutines, 'id', `routine for gym ${gymId}`)
  return {
    slug: address.slug,
    equipmentSlugs: equipment.map(item => item.slug),
    trainerIds,
    routineIds,
  }
}

const readDiscoverySitemapManifest = defineCachedFunction(
  async (baseURL: string): Promise<DiscoverySitemapManifest> => {
    const gyms = (await getGymAddresses()).filter(gym => !isTestGym(gym.id))
    const manifest = {
      gyms: await mapConcurrent(gyms, gym => fetchGymGraph(baseURL, gym)),
    }
    if (discoverySitemapPaths(manifest).length > MAX_CANONICAL_PATHS)
      throw new Error(`Discovery sitemap exceeds ${MAX_CANONICAL_PATHS} canonical paths`)
    return manifest
  },
  { name: 'discovery-sitemap-manifest', maxAge: 3600, staleMaxAge: 86_400 },
)

export async function getDiscoverySitemapManifest(): Promise<DiscoverySitemapManifest | null> {
  try {
    return await readDiscoverySitemapManifest(String(useRuntimeConfig().public.apiBaseUrl))
  }
  catch (error) {
    console.error('[discovery-sitemap]', error)
    return null
  }
}
