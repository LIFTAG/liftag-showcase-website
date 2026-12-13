import type { H3Event } from 'h3'
import type { DiscoveryLocale } from '../../types/discovery'
import {
  discoveryRecord,
  normalizeFeaturedWorkouts,
  normalizeWorkoutsGym,
} from '../../utils/discoveryData'
import { discoveryParam, requestDiscoveryApi } from './discoveryApi'
import { readLocalizedGymRecord } from './gymRecords'

/**
 * The API budgets this feed at 3,000 cards a minute per caller and charges 50
 * for a full selection. Every visitor reaches the API as this one server, so
 * uncached pages would be throttled past 60 views a minute across all gyms.
 * One copy per gym and language keeps the cost independent of traffic, and a
 * stale copy keeps the page up while the API is throttling or briefly down.
 */
const readFeaturedWorkouts = defineCachedFunction(
  (baseURL: string, gymId: string, locale: DiscoveryLocale) =>
    requestDiscoveryApi(baseURL, `/v1/gyms/${gymId}/featured-workouts`, { view: 'all' }, locale),
  { name: 'gym-featured-workouts', maxAge: 60, swr: true },
)

/** Category IDs to muscle slugs. They change with a catalog release, not between requests. */
const readMuscleSlugs = defineCachedFunction(
  async (baseURL: string): Promise<Record<string, string>> => {
    const response = discoveryRecord(
      await requestDiscoveryApi(baseURL, '/v1/catalog/exercise-categories', { limit: 100 }, 'en'),
    )
    const rows = Array.isArray(response.data) ? response.data.map(discoveryRecord) : []
    return Object.fromEntries(
      rows.flatMap((row) =>
        typeof row.id === 'string' && typeof row.slug === 'string' ? [[row.id, row.slug]] : [],
      ),
    )
  },
  { name: 'exercise-category-slugs', maxAge: 3600, swr: true },
)

/** A gym with its featured selection, in the gym's language unless the request names one. */
export async function readGymWorkouts(event: H3Event) {
  const gymId = discoveryParam(event)
  const baseURL = String(useRuntimeConfig().public.apiBaseUrl)
  // Without the catalog the page still lists every workout; only the body-part filter is lost.
  const catalog = readMuscleSlugs(baseURL).catch((): Record<string, string> => ({}))
  // The gym answers first: its timezone picks the language, and an unknown gym
  // must never spend the featured feed's budget.
  const { data, locale } = await readLocalizedGymRecord(event, gymId)
  const [featured, muscles] = await Promise.all([readFeaturedWorkouts(baseURL, gymId, locale), catalog])
  const primaryMuscle = (categoryId: string) => muscles[categoryId]
  return {
    gym: normalizeWorkoutsGym(discoveryRecord(data).gym),
    locale,
    workouts: normalizeFeaturedWorkouts(featured, primaryMuscle),
    primaryMuscle,
  }
}
