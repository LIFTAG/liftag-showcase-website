import type { H3Event } from 'h3'
import type { DiscoveryLocale } from '../../types/discovery'
import { readLocalizedGym, requestDiscoveryApi } from './discoveryApi'

/**
 * How long one copy of a gym's or a gym machine's record is reused.
 *
 * Each gym page asks for its record more than once: the page's address is
 * resolved from it before the page renders, then the page's content is read
 * from it. A poster scan adds the redirect's own lookup in front. These
 * requests come within a second of each other, so a minute is enough to
 * answer them with one upstream read, and short enough that opening hours, a
 * rename or a gym hiding its storefront still reach the site within a minute.
 */
const RECORD_SECONDS = 60

const readCachedRecord = defineCachedFunction(
  (baseURL: string, path: string, query: Record<string, string>, locale: DiscoveryLocale) =>
    requestDiscoveryApi(baseURL, path, query, locale),
  {
    name: 'gym-record',
    maxAge: RECORD_SECONDS,
    // An expired copy is read again before it is answered, never served while
    // it refreshes: a gym taken off the API must stop answering, not linger.
    // A failed read is not kept, so the next request asks again.
    swr: false,
  },
)

function readRecord(event: H3Event, path: string, query: Record<string, string>, locale: DiscoveryLocale) {
  // The copy is kept on this server; the answer built from it must not be kept by a CDN.
  setHeader(event, 'Cache-Control', 'no-store')
  return readCachedRecord(String(useRuntimeConfig().public.apiBaseUrl), path, query, locale)
}

export interface GymRecordOptions {
  /** With the summary of the gym's equipment. Only the map's gym card goes without. */
  equipment?: boolean
}

/**
 * `/v1/gyms/{id}` in one language: the one source of a gym's record for its
 * address and every page about it. Concurrent requests for the same copy
 * share one upstream read.
 */
export function readGymRecord(
  event: H3Event,
  gymId: string,
  locale: DiscoveryLocale,
  { equipment = true }: GymRecordOptions = {},
): Promise<unknown> {
  return readRecord(event, `/v1/gyms/${gymId}`, equipment ? { equipment: 'summary' } : {}, locale)
}

/** A machine of a gym together with its gym, the one source for the machine's address and page. */
export function readGymMachineRecord(event: H3Event, machineId: string, locale: DiscoveryLocale): Promise<unknown> {
  return readRecord(event, `/v1/gyms/machines/${machineId}/resolve`, {}, locale)
}

/** A gym's record in the language the request names, or else the gym's own. */
export function readLocalizedGymRecord(event: H3Event, gymId: string, options?: GymRecordOptions) {
  return readLocalizedGym(event, (lang) => readGymRecord(event, gymId, lang, options))
}

/** A gym machine's record in the language the request names, or else its gym's own. */
export function readLocalizedGymMachineRecord(event: H3Event, machineId: string) {
  return readLocalizedGym(event, (lang) => readGymMachineRecord(event, machineId, lang))
}
