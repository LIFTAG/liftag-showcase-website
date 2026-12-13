import type { H3Event } from 'h3'
import { isPosterScan } from '../../utils/gymAddresses'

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
