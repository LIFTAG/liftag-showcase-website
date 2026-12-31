import { legacyGymRoute, publicGymHref } from '~/utils/gymAddresses'
import { fetchGymPageAddress } from '~/composables/useGymPageAddress'
import {
  defaultSiteLocale,
  isDiscoveryLocalePath,
  isLocalizedSitePath,
  siteBasePath,
  siteLocale,
  siteLocaleLocation,
  sitePathLocale,
} from '~/utils/siteLocale'
export default defineNuxtRouteMiddleware(async (to) => {
  const i18n = useNuxtApp().$i18n
  const explicit = siteLocale(to.query.lang)
  const saved = siteLocale(useCookie('liftag-language').value)
  const pathLocale = to.path === '/sk' || to.path.startsWith('/sk/') ? 'sk' : sitePathLocale(to.path)
  const legacy = (() => {
    try {
      return legacyGymRoute(to.path, to.query)
    } catch {
      throw createError({ statusCode: 400, statusMessage: 'Invalid gym equipment context', fatal: true })
    }
  })()
  if (import.meta.client && legacy) {
    const { gym, machine } = await fetchGymPageAddress(legacy.gym, legacy.machine).catch(error => {
      const status = error.statusCode === 404 ? 404 : 503
      throw createError({
        statusCode: status,
        statusMessage: status === 404 ? 'Not found' : 'Gym directory temporarily unavailable',
        fatal: true,
      })
    })
    const query = { ...to.query }
    delete query.lang
    if (legacy.machine) delete query.gym
    return navigateTo({
      path: publicGymHref(gym.slug, explicit ?? (pathLocale === 'sk' ? 'sk' : saved ?? 'en'), legacy.section, machine?.slug),
      query,
      hash: to.hash,
    }, { replace: true, redirectCode: 301 })
  }
  const base = siteBasePath(to.path)
  const discovery = isDiscoveryLocalePath(to.path, to.query)
  const gymPage = base.startsWith('/gyms/')
  const gymContext = gymPage || Boolean(to.query.gym)
  const browser = import.meta.server
    ? (useRequestHeaders(['accept-language'])['accept-language'] ?? '')
    : navigator.language
  const automatic = discovery && !gymContext ? defaultSiteLocale(undefined, browser) : 'en'
  const desired =
    explicit ??
    // Both directory roots are public sitemap destinations, even with a saved language.
    (gymPage || base === '/explore' || pathLocale === 'sk' ? pathLocale : undefined) ??
    (discovery || !pathLocale ? (saved ?? automatic) : 'en')
  // Only redirect language changes. /sk and /sk/ are the same router location;
  // slash normalization here can loop against a static server's directory redirect.
  if (isLocalizedSitePath(to.path) && pathLocale !== desired) {
    return navigateTo(siteLocaleLocation(to, desired), { replace: true, redirectCode: 302 })
  }
  // Nuxt i18n owns language changes for its generated routes, including internal
  // resolved-locale state and hooks. Stable handoff routes deliberately opt out
  // of localized routing, so update their composer through the public API.
  if (!isLocalizedSitePath(to.path)) await i18n.setLocale(desired)
})
