import type { H3Event } from 'h3'
import type { DiscoveryLocale } from '../../types/discovery'
import { DISCOVERY_UUID, defaultDiscoveryLocale, discoveryLocale, normalizedIds } from '../../utils/discovery'
import { discoveryRecord, normalizeDiscoveryPage } from '../../utils/discoveryData'

export function discoveryParam(event: H3Event, key = 'id'): string {
  const id = getRouterParam(event, key) ?? ''
  if (!DISCOVERY_UUID.test(id)) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return id
}
export function discoveryUserId(event: H3Event): string {
  const id = getRouterParam(event, 'userId') ?? ''
  if (!/^[1-9]\d{0,14}$/.test(id)) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return id
}
export function requestedDiscoveryLocale(event: H3Event): DiscoveryLocale | undefined {
  return discoveryLocale(getQuery(event).lang)
}
export function discoveryListQuery(
  event: H3Event,
  equipment = false,
): Record<string, string | number | string[]> {
  const q = getQuery(event),
    result: Record<string, string | number | string[]> = {}
  for (const [key, fallback, max] of [
    ['page', 1, 10000],
    ['limit', 24, 100],
  ] as const) {
    const value = q[key] === undefined ? fallback : Number(q[key])
    if (!Number.isInteger(value) || value < 1 || value > max)
      throw createError({ statusCode: 422, statusMessage: 'Invalid pagination' })
    result[key] = value
  }
  if (typeof q.search === 'string' && q.search.trim()) result.search = q.search.trim().slice(0, 200)
  const manufacturers = normalizedIds(q.manufacturers, equipment ? 100 : 200)
  if (manufacturers.length) result['machineManufacturerIds[]'] = manufacturers
  if (equipment) {
    const categories = normalizedIds(q.categories, 32)
    if (categories.length) result['primaryCategoryIds[]'] = categories
  }
  return result
}
export function discoveryNumber(event: H3Event, key: string, min: number, max: number): number {
  const q = getQuery(event),
    value = Number(q[key])
  if (q[key] === undefined || !Number.isFinite(value) || value < min || value > max)
    throw createError({ statusCode: 422, statusMessage: `Invalid ${key}` })
  return value
}
/**
 * One unauthenticated upstream GET. The API source is an argument so cached
 * readers can key on it: a fixture or staging build must not answer for production.
 */
export async function requestDiscoveryApi(
  baseURL: string,
  path: string,
  query: Record<string, string | number | string[]>,
  lang: DiscoveryLocale,
): Promise<unknown> {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(query))
    for (const item of Array.isArray(value) ? value : [value]) params.append(key, String(item))
  params.set('lang', lang)
  try {
    return await $fetch(`${path}?${params}`, {
      baseURL,
      headers: { 'Accept-Language': lang },
      timeout: 12000,
      retry: 0,
    })
  } catch (error) {
    const r = discoveryRecord(error),
      response = discoveryRecord(r.response)
    const status = Number(r.statusCode ?? response.status)
    if ([401, 403, 404, 410].includes(status))
      throw createError({ statusCode: 404, statusMessage: 'Not found' })
    if (status === 422) throw createError({ statusCode: 422, statusMessage: 'Invalid discovery query' })
    throw createError({ statusCode: 502, statusMessage: 'LIFTAG is temporarily unavailable' })
  }
}
/** Only callers with fixed upstream paths can use this helper. No session forwarding. */
export function readDiscoveryApi(
  event: H3Event,
  path: string,
  query: Record<string, string | number | string[]> = {},
  locale?: DiscoveryLocale,
): Promise<unknown> {
  setHeader(event, 'Cache-Control', 'no-store')
  return requestDiscoveryApi(
    String(useRuntimeConfig().public.apiBaseUrl),
    path,
    query,
    locale ?? requestedDiscoveryLocale(event) ?? 'en',
  )
}
/** A routine its author made public. A hidden routine answers as one that does not exist. */
export async function readPublicRoutine(
  event: H3Event,
  id: string,
  locale?: DiscoveryLocale,
): Promise<Record<string, unknown>> {
  const routine = discoveryRecord(
    discoveryRecord(await readDiscoveryApi(event, `/v1/routines/${id}`, {}, locale)).data,
  )
  if (routine.visibility !== 'public') throw createError({ statusCode: 404, statusMessage: 'Not found' })
  return routine
}
/**
 * A response about one gym (`data.gym`), in the language the request names or
 * else the gym's own. Only the gym's timezone tells its language, so without
 * a named one the first answer may be read again in that language.
 */
export async function readLocalizedGym(
  event: H3Event,
  read: (locale: DiscoveryLocale) => Promise<unknown>,
): Promise<{ data: unknown; locale: DiscoveryLocale }> {
  const preferred = requestedDiscoveryLocale(event)
  let locale: DiscoveryLocale = preferred ?? 'en'
  let response = discoveryRecord(await read(locale))
  const timezone = discoveryRecord(discoveryRecord(response.data).gym).timezone
  const desired = preferred ?? defaultDiscoveryLocale(typeof timezone === 'string' ? timezone : null)
  if (desired !== locale) {
    locale = desired
    response = discoveryRecord(await read(locale))
  }
  return { data: response.data, locale }
}
/**
 * The paginated explore lists differ only in upstream path and row normaliser.
 * Route files declare those two things; validation order (id before query) and
 * the locale stay owned here so a new list cannot forget them.
 */
export function discoveryListHandler<T>(
  path: (event: H3Event) => string,
  normalize: (row: unknown) => T,
  options: {
    equipment?: boolean
    query?: (event: H3Event) => Record<string, string | number | string[]>
  } = {},
) {
  return defineEventHandler(async (event) => {
    const upstream = path(event)
    return normalizeDiscoveryPage(
      await readDiscoveryApi(event, upstream, {
        ...discoveryListQuery(event, options.equipment),
        ...options.query?.(event),
      }),
      normalize,
    )
  })
}
