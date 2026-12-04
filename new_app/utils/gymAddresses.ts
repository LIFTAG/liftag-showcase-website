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
}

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
  section?: 'equipment',
  machine?: string,
  query?: Record<string, string>,
): string {
  const params = query ? new URLSearchParams(query).toString() : ''
  const path = `/gyms/${gym}${section ? '/equipment' : ''}${machine ? `/${machine}` : ''}`
  return siteLocalePath(`${path}${params ? `?${params}` : ''}`, locale)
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
