import { devCampaign, devQuery, type DevProject } from '~/utils/devBrief'
import { DEV_PAGES } from '~/utils/devPages'

// A campaign can continue between the guide and the form without a tracking cookie.
// Apply it after hydration so the prerendered pages always start with clean links.
export function useDevLinks() {
  const route = useRoute()
  const { href, basePath, locale } = useSiteLocale()
  const active = shallowRef(false)
  onMounted(() => { active.value = true })
  const campaign = computed(() => {
    const browser = import.meta.client ? navigator as Navigator & { globalPrivacyControl?: boolean } : undefined
    return devCampaign(route.query, !active.value || browser?.doNotTrack === '1' || browser?.globalPrivacyControl)
  })
  const guide = computed(() => href(DEV_PAGES.guide.path) + devQuery(campaign.value))
  const api = computed(() => href(DEV_PAGES.api.path) + devQuery(campaign.value))
  const service = (anchor = '', example?: DevProject) => {
    if (anchor && !example && basePath.value === DEV_PAGES.service.path) return anchor
    return href(DEV_PAGES.service.path) + devQuery(campaign.value, example) + anchor
  }
  const { $trackEvent } = useNuxtApp()
  const track = (event: 'dev_view' | 'dev_brief_start' | 'dev_brief_sent') => {
    $trackEvent?.(event, { locale: locale.value, ...campaign.value })
  }
  return { campaign, service, guide, api, track }
}
