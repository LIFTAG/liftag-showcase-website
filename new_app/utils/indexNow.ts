import { exerciseIndexPath, exercisePath } from './catalogLocale.ts'
import { musclePath, MUSCLE_HUBS } from './muscles.ts'
import { SITE_URL } from './seoSchema.ts'
import { siteLocalePath } from './siteLocale.ts'
import { LEGAL_HREFLANG_PAGES, STATIC_PAGES } from './staticPages.ts'

/** Published on purpose at `/{key}.txt`. Do not regenerate at boot. */
export const INDEXNOW_KEY = 'liftag-a91aeac60beb0c9cca6b09312a630913'
export const INDEXNOW_HOST = new URL(SITE_URL).host
export const INDEXNOW_KEY_LOCATION = `${SITE_URL}/${INDEXNOW_KEY}.txt`
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow'
export const INDEXNOW_MAX_URLS = 10_000
export const INDEXNOW_COOLDOWN_MS = 6 * 60 * 60 * 1000

const SITE_LOCALES = ['en', 'sk'] as const

const DENIED_PATH_PREFIXES = [
  '/auth',
  '/qr',
  '/routines',
  '/plans',
  '/trainer-invites',
] as const

export function isIndexNowDeploymentEnabled(
  env: Readonly<Record<string, string | undefined>>,
  prerender: boolean,
): boolean {
  if (prerender || env.NODE_ENV !== 'production') return false
  if (env.VERCEL_ENV !== undefined) return env.VERCEL_ENV === 'production'
  return env.INDEXNOW_ENABLED === 'true'
}

export interface IndexNowUrlEntry {
  url: string
  lastmod: string | null
}

export interface IndexNowCatalogInput {
  fetchedAt: string
  exercises: Array<{
    slug: string | null
    createdAt: string
    updatedAt: string | null
  }>
  machines: Array<{
    id: string
    slug?: string | null
    createdAt: string
    updatedAt: string | null
  }>
  categories: Array<{
    slug: string
    isActive: boolean
  }>
}

export interface IndexNowPayload {
  host: string
  key: string
  keyLocation: string
  urlList: string[]
}

export function liftagUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export function isIndexNowUrl(url: string): boolean {
  let parsed: URL
  try {
    parsed = new URL(url)
  }
  catch {
    return false
  }
  if (parsed.protocol !== 'https:') return false
  if (parsed.hostname !== INDEXNOW_HOST) return false
  if (parsed.port !== '' && parsed.port !== '443') return false
  return !isDeniedPath(parsed.pathname)
}

function isDeniedPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/'
  if (path === '/get' || path.startsWith('/get/')) return true
  return DENIED_PATH_PREFIXES.some(prefix => path === prefix || path.startsWith(`${prefix}/`))
}

export function shouldSkipIndexNowPing(lastSuccessAt: number | null, now: number): boolean {
  return lastSuccessAt != null && now - lastSuccessAt < INDEXNOW_COOLDOWN_MS
}

export function collectIndexNowEntries(catalog?: IndexNowCatalogInput | null): IndexNowUrlEntry[] {
  const entries: IndexNowUrlEntry[] = STATIC_PAGES.flatMap(page => SITE_LOCALES.map(locale => ({
    url: liftagUrl(siteLocalePath(page.path, locale)),
    lastmod: page.lastmod,
  })))

  // Only the legal pages also exist in Czech.
  for (const path of LEGAL_HREFLANG_PAGES) {
    entries.push({
      url: liftagUrl(`/cs${path}`),
      lastmod: STATIC_PAGES.find(page => page.path === path)?.lastmod ?? null,
    })
  }

  // Index and hub pages are always indexable; lastmod stays null so a warm
  // catalog refresh does not treat them as updated every hour.
  for (const locale of SITE_LOCALES) {
    entries.push(
      { url: liftagUrl(exerciseIndexPath(locale)), lastmod: null },
      { url: liftagUrl(siteLocalePath('/machines', locale)), lastmod: null },
      { url: liftagUrl(siteLocalePath('/muscles', locale)), lastmod: null },
      ...MUSCLE_HUBS.map(hub => ({ url: liftagUrl(siteLocalePath(musclePath(hub.slug), locale)), lastmod: null })),
    )
  }

  if (!catalog) return entries

  const hubSlugs = new Set(MUSCLE_HUBS.map(hub => hub.slug))
  for (const category of catalog.categories) {
    if (!category.isActive || !category.slug || !hubSlugs.has(category.slug)) continue
    entries.push(...SITE_LOCALES.map(locale => ({ url: liftagUrl(siteLocalePath(musclePath(category.slug), locale)), lastmod: null })))
  }

  for (const exercise of catalog.exercises) {
    if (!exercise.slug) continue
    const stamp = exercise.updatedAt ?? exercise.createdAt
    entries.push(
      { url: liftagUrl(exercisePath(exercise.slug, 'en')), lastmod: stamp },
      { url: liftagUrl(exercisePath(exercise.slug, 'sk')), lastmod: stamp },
    )
  }

  for (const machine of catalog.machines) {
    const lastmod = machine.updatedAt ?? machine.createdAt
    entries.push(...SITE_LOCALES.map(locale => ({
      url: liftagUrl(siteLocalePath(`/machines/${machine.slug ?? machine.id}`, locale)), lastmod,
    })))
  }

  return entries
}

export function selectIndexNowUrls(
  entries: IndexNowUrlEntry[],
  sinceMs: number | null = null,
): string[] {
  const urls: string[] = []
  const seen = new Set<string>()
  for (const entry of entries) {
    if (!isIndexNowUrl(entry.url)) continue
    if (sinceMs != null) {
      if (!entry.lastmod) continue
      const stamp = Date.parse(entry.lastmod)
      if (!Number.isFinite(stamp) || stamp <= sinceMs) continue
    }
    if (seen.has(entry.url)) continue
    seen.add(entry.url)
    urls.push(entry.url)
    if (urls.length >= INDEXNOW_MAX_URLS) break
  }
  return urls
}

export function buildIndexNowPayload(urlList: string[]): IndexNowPayload {
  const urls: string[] = []
  const seen = new Set<string>()
  for (const url of urlList) {
    if (!isIndexNowUrl(url) || seen.has(url)) continue
    seen.add(url)
    urls.push(url)
    if (urls.length >= INDEXNOW_MAX_URLS) break
  }
  return {
    host: INDEXNOW_HOST,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList: urls,
  }
}
