import addressReservations from '../data/gymAddressReservations.json'
import type { DiscoveryLocale } from '../../types/discovery'
import { DISCOVERY_UUID, defaultDiscoveryLocale } from '../../utils/discovery'
import { discoveryRecord } from '../../utils/discoveryData'
import { assertStablePagination, requireUniqueIds } from '../../utils/discoverySitemap'
import { findPublicAddress, gymAddressName, publicAddresses } from '../../utils/gymAddresses'

// Reserve the initial public URLs across name corrections and duplicate future
// labels. The upstream public inventories still decide which IDs are live.
const machineReservations: Record<string, Record<string, string>> = addressReservations.machines
const PAGE_LIMIT = 100
const MAX_RESOURCE_PAGES = 30
export const CONCURRENCY = 4
let activeRequests = 0
const requestWaiters: Array<() => void> = []

interface PublicPage {
  data: unknown[]
  total: number
  currentPage: number
  lastPage: number
}

export function publicId(value: unknown): string | null {
  return typeof value === 'string' && DISCOVERY_UUID.test(value) ? value : null
}

export function requirePublicIds(rows: unknown[], field: string, source: string): string[] {
  return requireUniqueIds(rows.map(row => publicId(discoveryRecord(row)[field])), source)
}

export async function withRequestSlot<T>(work: () => Promise<T>): Promise<T> {
  if (activeRequests >= CONCURRENCY)
    await new Promise<void>(resolve => requestWaiters.push(resolve))
  activeRequests++
  try {
    return await work()
  }
  finally {
    activeRequests--
    requestWaiters.shift()?.()
  }
}

async function fetchPublicPage(
  baseURL: string,
  path: string,
  page: number,
  maxPages: number,
  lang: DiscoveryLocale,
): Promise<PublicPage> {
  const response = discoveryRecord(await withRequestSlot(() => $fetch<unknown>(path, {
    baseURL,
    timeout: 12_000,
    retry: 0,
    query: { page, limit: PAGE_LIMIT, lang },
    headers: { 'Accept-Language': lang },
  })))
  const metadata = discoveryRecord(response.metadata)
  if (!Array.isArray(response.data)) throw new Error(`Invalid discovery data for ${path}`)
  const total = Number(metadata.total)
  const currentPage = Number(metadata.currentPage)
  const lastPage = Number(metadata.lastPage)
  if (![total, currentPage, lastPage].every(Number.isSafeInteger)
    || total < 0 || currentPage !== page || lastPage < 1 || lastPage > maxPages) {
    throw new Error(`Discovery pagination overflow or invalid metadata for ${path}`)
  }
  return { data: response.data, total, currentPage, lastPage }
}

export async function fetchAllPublicRows(
  baseURL: string,
  path: string,
  lang: DiscoveryLocale = 'en',
  maxPages = MAX_RESOURCE_PAGES,
): Promise<unknown[]> {
  const rows: unknown[] = []
  let expectedTotal: number | null = null
  let expectedLastPage: number | null = null
  for (let page = 1; page <= maxPages; page++) {
    const result = await fetchPublicPage(baseURL, path, page, maxPages, lang)
    expectedTotal ??= result.total
    expectedLastPage ??= result.lastPage
    assertStablePagination(
      { total: expectedTotal, lastPage: expectedLastPage },
      result,
      path,
    )
    rows.push(...result.data)
    if (rows.length > result.total) throw new Error(`Discovery pagination duplicated rows for ${path}`)
    if (page >= result.lastPage) {
      if (rows.length !== result.total) throw new Error(`Discovery pagination omitted rows for ${path}`)
      return rows
    }
  }
  throw new Error(`Discovery pagination exceeded ${maxPages} pages for ${path}`)
}

const readGymAddresses = defineCachedFunction(async (baseURL: string) => {
  const rows = (await fetchAllPublicRows(baseURL, '/v1/gyms')).map(discoveryRecord)
  const ids = requirePublicIds(rows, 'id', 'gym address')
  return publicAddresses(rows.map((row, i) => ({
    id: ids[i]!,
    name: gymAddressName(String(row.name ?? ''), row.address),
  })), 'gym', addressReservations.gyms).map((address, i) => ({
    ...address,
    locale: defaultDiscoveryLocale(String(rows[i]!.timezone ?? '')),
  }))
}, { name: 'public-gym-addresses', maxAge: 300, swr: false })

const readMachineAddresses = defineCachedFunction(async (baseURL: string, gymId: string, locale: DiscoveryLocale) => {
  const rows = (await fetchAllPublicRows(baseURL, `/v1/gyms/${gymId}/machines`, locale)).map(discoveryRecord)
  const ids = requirePublicIds(rows, 'gymMachineId', `equipment address for gym ${gymId}`)
  return publicAddresses(rows.map((row, i) => ({
    id: ids[i]!,
    name: String(row.name ?? ''),
  })), 'machine', machineReservations[gymId])
}, { name: 'public-machine-addresses', maxAge: 300, swr: false })

export function getGymAddresses() {
  return readGymAddresses(String(useRuntimeConfig().public.apiBaseUrl))
}

export function getMachineAddresses(gym: { id: string; locale: DiscoveryLocale }) {
  return readMachineAddresses(String(useRuntimeConfig().public.apiBaseUrl), gym.id, gym.locale)
}

/** Optional link enrichment keeps the existing data APIs usable during a directory outage. */
export async function gymLinks(id: string) {
  try {
    const gym = findPublicAddress(await getGymAddresses(), id)
    if (gym) return { gym, machines: await getMachineAddresses(gym).catch(() => []) }
  } catch { /* The UUID remains available as a link fallback. */ }
  return { gym: undefined, machines: [] }
}
