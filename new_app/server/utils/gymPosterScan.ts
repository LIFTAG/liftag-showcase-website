import type { H3Event } from 'h3'

/** What a request says about itself, in its `Sec-Fetch-*`, `Sec-Purpose` and `User-Agent` headers. */
export interface PosterRequest {
  method: string
  mode?: string | null
  destination?: string | null
  purpose?: string | null
  userAgent?: string | null
}

/**
 * Whether a request for a poster link is a person who scanned the poster.
 *
 * Counted: a browser opening the poster's own link as a page. Not counted: a
 * link to one workout (the poster does not carry it), a browser loading the
 * page ahead of time, and anything that is not a browser navigating, such as
 * the previews chat apps fetch for a pasted link, crawlers and scripts.
 * A browser too old to describe its requests is left out too; a count that
 * misses a few scans is better than one a preview can raise.
 */
export function isPosterScan(link: { workout?: string }, request: PosterRequest): boolean {
  if (link.workout || request.method !== 'GET') return false
  if (request.mode !== 'navigate' || request.destination !== 'document') return false
  if (/prefetch|prerender/i.test(request.purpose ?? '')) return false
  return !/bot|crawl|spider|headless|lighthouse/i.test(request.userAgent ?? '')
}

/**
 * Tells the API that someone followed a gym's poster, so the gym can see in
 * its dashboard whether the poster is used.
 *
 * The report says which gym and nothing about the visitor: no address, no
 * browser, no cookie. The API keeps a total per gym per day.
 *
 * It is never waited for. A scan must reach the gym's page just as fast, and
 * just as surely, when the count cannot be recorded.
 */
export function reportPosterScan(event: H3Event, link: { gym: string; workout?: string }): void {
  const scanned = isPosterScan(link, {
    method: event.method,
    mode: getHeader(event, 'sec-fetch-mode'),
    destination: getHeader(event, 'sec-fetch-dest'),
    purpose: getHeader(event, 'sec-purpose') ?? getHeader(event, 'purpose'),
    userAgent: getHeader(event, 'user-agent'),
  })
  if (!scanned) return
  const report = $fetch(`/v1/gyms/${link.gym}/workouts-page/scans`, {
    baseURL: String(useRuntimeConfig().public.apiBaseUrl),
    method: 'POST',
    timeout: 5000,
    retry: 0,
  }).then(() => undefined, () => undefined)
  // Where a platform stops a function once it has answered, ask it to let the report finish.
  event.waitUntil?.(report)
}
