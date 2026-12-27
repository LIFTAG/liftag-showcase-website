type EventData = Record<string, string>
type AnalyticsPayload = { website: string, url: string, name?: string, data?: EventData }
type PageTracker = { track: (payload: AnalyticsPayload) => unknown }

export default defineNuxtPlugin((nuxtApp) => {
  const website = String(useRuntimeConfig().public.analyticsWebsiteId || '')
  if (!website) return
  const router = useRouter()
  const browser = navigator as Navigator & { globalPrivacyControl?: boolean }
  const pending: AnalyticsPayload[] = []
  function send(payload: AnalyticsPayload) {
    if (browser.doNotTrack === '1' || browser.globalPrivacyControl) return
    const tracker = (window as Window & { umami?: PageTracker }).umami
    // Components can mount before the deferred script. Keep the original page
    // path for those events and bound the queue if a blocker stops the script.
    if (!tracker) {
      if (pending.length < 12) pending.push(payload)
      return
    }
    try {
      void Promise.resolve(tracker.track(payload)).catch(() => {})
    } catch { /* Analytics must never interrupt a form or page navigation. */ }
  }
  const track = (name?: string, data?: EventData) => {
    const url = new URL(location.href)
    // Auth and app handoffs can contain private identifiers or tokens.
    if (/^\/(?:sk\/)?(?:auth|qr|routines|plans|trainer-invites|get)(?:\/|$)/.test(url.pathname)) return
    let referrer = ''
    try { if (document.referrer) referrer = new URL(document.referrer).origin } catch { /* invalid referrer */ }
    const page = { website, hostname: url.hostname, url: url.pathname,
      title: document.title, language: browser.language, referrer,
      screen: `${screen.width}x${screen.height}` }
    send(name ? { ...page, name, data } : page)
  }
  nuxtApp.hook('app:mounted', () => {
    if (browser.doNotTrack === '1' || browser.globalPrivacyControl) return
    const script = document.createElement('script')
    script.src = '/_analytics/script.js'
    script.defer = true
    script.dataset.websiteId = website
    script.dataset.autoTrack = 'false'
    script.dataset.doNotTrack = 'true'
    script.onload = () => {
      track()
      pending.splice(0).forEach(send)
    }
    document.head.appendChild(script)
    router.afterEach(() => nextTick(() => track()))
  })
  return { provide: { trackEvent: (name: string, data: EventData) => track(name, data) } }
})
