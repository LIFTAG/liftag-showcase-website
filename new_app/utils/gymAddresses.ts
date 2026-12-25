import type { DiscoveryLocale } from '../types/discovery.ts'
import { DISCOVERY_UUID } from './discovery.ts'
import { siteBasePath, siteLocalePath } from './siteLocale.ts'

export interface PublicAddress {
  id: string
  slug: string
}

export interface GymPageAddress {
  gym: PublicAddress
  machine?: PublicAddress
  indexable: boolean
  /** The gym's own language, for a visitor who has not chosen one. */
  locale: DiscoveryLocale
}

/**
 * Test gyms that live in the production directory (TestGym1 and Hellefors).
 * Their pages keep working for whoever tests with them, but stay out of the
 * sitemap and search results. Remove an ID once its gym is deleted.
 */
const TEST_GYM_IDS: ReadonlySet<string> = new Set([
  '8f64b32d-1e33-4322-9137-15d7eec26ef6',
  '65a2765d-142a-423a-9eaa-e8289379aefc',
])

export function isTestGym(id: string): boolean {
  return TEST_GYM_IDS.has(id.toLowerCase())
}

/** The pages a gym has besides its profile. */
export type GymSection = 'equipment' | 'workouts'

export function addressSlug(name: string): string {
  return name.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/\b([a-z])\.(?=[a-z]\.)/g, '$1')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
    .slice(0, 100).replace(/-$/, '')
}

export function gymAddressName(name: string, address: unknown): string {
  if (typeof address !== 'string') return name
  // Use only clearly delimited locality fields in the current free-text addresses.
  const city = address.match(/\b\d{3}\s?\d{2}\s+([^\d,]+)/)?.[1]
    ?? address.match(/(?:^|,\s*)([^,]+),\s*District of\b/i)?.[1]
  if (!city) return name
  const nameSlug = `-${addressSlug(name)}-`
  const citySlug = addressSlug(city)
  const municipality = addressSlug(city.split('-')[0]!)
  return citySlug && !nameSlug.includes(`-${municipality}-`) ? `${name} ${city.trim()}` : name
}

export function publicAddress(id: string, name: string, fallback: string, reservedSlug?: string): PublicAddress {
  // New addresses retain the ID so previous names stay resolvable after a rename.
  return { id, slug: reservedSlug ?? `${addressSlug(name) || fallback}--${id}` }
}

export function gymAddressId(key: string) {
  const ref = key.toLowerCase().split('--').at(-1)
  return ref && DISCOVERY_UUID.test(ref) ? ref : undefined
}

export function publicGymHref(
  gym: string,
  locale: DiscoveryLocale,
  section?: GymSection,
  /** A machine's address under `equipment`, a workout's ID under `workouts`. */
  item?: string,
  query?: Record<string, string>,
): string {
  const params = query ? new URLSearchParams(query).toString() : ''
  const path = `/gyms/${gym}${section ? `/${section}` : ''}${item ? `/${item}` : ''}`
  return siteLocalePath(`${path}${params ? `?${params}` : ''}`, locale)
}

/**
 * The link a gym prints on its poster: `/gyms/{gym ID}/workouts`, optionally
 * with one workout. It names the gym by ID so a rename never breaks a printed
 * code, and carries no language so each visitor is answered in their own.
 */
export function gymWorkoutsLink(path: string): { gym: string; workout?: string } | null {
  const match = siteBasePath(path).match(/^\/gyms\/([^/]+)\/workouts(?:\/([^/]+))?\/?$/)
  if (!match || !DISCOVERY_UUID.test(match[1]!)) return null
  return { gym: match[1]!.toLowerCase(), ...(match[2] ? { workout: match[2].toLowerCase() } : {}) }
}

export function legacyGymRoute(path: string, query: Record<string, unknown>) {
  const { gym } = query
  const base = siteBasePath(path)
  const nested = base.match(/^\/gyms\/([^/]+)\/machines\/([^/]+)\/?$/)
  if (nested) return { gym: nested[1]!, machine: nested[2]!, section: 'equipment' as const }
  const contextual = base.match(/^\/machines\/([^/]+)\/?$/)
  if (contextual && [gym, query.machine, query.exercise].some(value => value !== undefined)) {
    if (typeof gym !== 'string' || !DISCOVERY_UUID.test(gym) || !DISCOVERY_UUID.test(contextual[1]!))
      throw new Error('Invalid gym equipment context')
    return { gym, machine: contextual[1]!, section: 'equipment' as const }
  }
  const listing = base.match(/^\/gyms\/([^/]+)(?:\/(equipment)(?:\/([^/]+))?)?\/?$/)
  if (!listing || (!DISCOVERY_UUID.test(listing[1]!) && !DISCOVERY_UUID.test(listing[3] ?? ''))) return null
  return { gym: listing[1]!, section: listing[2] ? 'equipment' as const : undefined, machine: listing[3] }
}
