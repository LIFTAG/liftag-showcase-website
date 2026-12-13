import { gymWorkoutsLink, legacyGymRoute, publicGymHref } from '../../utils/gymAddresses'
import type { SiteLocale } from '../../types/locale'
import { isLocalizedSitePath, siteLocale, siteLocalePath, sitePathLocale } from '../../utils/siteLocale'
import { resolveGymPageAddress } from '../utils/gymPageAddress'
import { reportPosterScan } from '../utils/gymPosterScan'

export default defineNitroPlugin((nitroApp) => {
  // Nitro 2 serves prerendered files before server/middleware. Wrap the public
  // request handler so query compatibility runs before both static HTML and
  // route-rule caches. Vercel's CDN performs the same redirect in vercel.json.
  const handleRequest = nitroApp.h3App.handler
  nitroApp.h3App.handler = async (event) => {
    const url = getRequestURL(event)
    const locale = siteLocale(url.searchParams.get('lang'))
    // A gym link without a language: the visitor's own choice first, then the fallback.
    const visitorLanguage = (fallback: SiteLocale): SiteLocale =>
      locale ?? (sitePathLocale(url.pathname) === 'sk' ? 'sk' : siteLocale(getCookie(event, 'liftag-language')) ?? fallback)
    if (event.method === 'GET' || event.method === 'HEAD') {
      let legacy
      try {
        legacy = legacyGymRoute(url.pathname, getQuery(event))
      } catch {
        throw createError({ statusCode: 400, statusMessage: 'Invalid gym equipment context' })
      }
      if (legacy) {
        setResponseHeader(event, 'cache-control', 'no-store')
        const { gym, machine } = await resolveGymPageAddress(event, legacy.gym, legacy.machine)
        const path = publicGymHref(gym.slug, visitorLanguage('en'), legacy.section, machine?.slug)
        url.searchParams.delete('lang')
        if (machine) url.searchParams.delete('gym')
        return sendRedirect(event, `${path}${url.search}`, 301)
      }
      const poster = gymWorkoutsLink(url.pathname)
      if (poster) {
        setResponseHeader(event, 'cache-control', 'no-store')
        const address = await resolveGymPageAddress(event, poster.gym)
        // Only a gym that exists gets this far, so only a real poster is counted.
        reportPosterScan(event, poster)
        // A poster is read by whoever walks in, so it falls back to the gym's language.
        // Temporary, because the answer differs per visitor and follows the gym's current name.
        const path = publicGymHref(address.gym.slug, visitorLanguage(address.locale), 'workouts', poster.workout)
        url.searchParams.delete('lang')
        return sendRedirect(event, `${path}${url.search}`, 302)
      }
    }
    // Match Vercel's trailingSlash:false before Nitro serves prerendered HTML.
    if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
      return sendRedirect(event, `${url.pathname.replace(/\/+$/, '')}${url.search}`, 308)
    }
    if (locale && isLocalizedSitePath(url.pathname) && sitePathLocale(url.pathname) !== locale) {
      const path = siteLocalePath(url.pathname, locale)
      setResponseHeader(event, 'cache-control', 'no-store')
      return sendRedirect(event, `${path}${url.search}`, 302)
    }
    return handleRequest(event)
  }
})
