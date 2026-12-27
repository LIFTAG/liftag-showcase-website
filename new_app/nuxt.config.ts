import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { DEV_PAGES, devMarkdownRules } from './utils/devPages'
import { devSandboxOpenApiPath, devSandboxScenarios } from './utils/devSandbox'
import { localizedRouteRules } from './utils/localizedRouteRules'
import { STATIC_PAGES } from './utils/staticPages'
// https://nuxt.com/docs/api/configuration/nuxt-config

const DEFERRED_CHUNK = /(?:^|\/)(?:ScanSection|HowItWorks|LiftersSection|ProgressSection|AppMergeSection|GymsSection|DashboardSection|TrainersSection|Roadmap|FinalCta|SiteFooter|HomeStart|HomeFaq|FaqAccordion|PartnerMarquee|Phone3D|Macbook3D|HeroParticles|HeroDesktop|HeroMobile|HeroCharts|NfcTag3D|ForgedPrPlate|HologramPlate|MergeParticles|MergePrismCore|MergePrismaticBurst|MergeBurstHalo|RoadmapParticles|TapTokenCore)(?:\.vue)?(?:-|\.|$)/

function isThreeManifestEntry(key: string, entry: { name?: string, file?: string }) {
  return entry.name === 'three' || key.includes('node_modules/three') || Boolean(entry.file?.includes('three'))
}

function isDeferredManifestEntry(key: string, entry: { name?: string, file?: string }) {
  return DEFERRED_CHUNK.test(key) || DEFERRED_CHUNK.test(entry.name ?? '') || DEFERRED_CHUNK.test(entry.file ?? '')
}

const LONG_CACHE = 'public, max-age=31536000, stale-while-revalidate=86400'
// Rebuilt under the same names whenever a plan changes, so not cached for a year.
const DOWNLOAD_CACHE = 'public, max-age=86400, stale-while-revalidate=604800'
const devDocuments = devMarkdownRules()
// Let a gym's developer prototype against the public examples from another
// origin. Keep the allowlist exact, without credentials or a site-wide rule.
const devExamples = [devSandboxOpenApiPath, ...devSandboxScenarios.map(scenario => scenario.path)]

/**
 * Search engines index PDFs as pages of their own. The canonical header sends
 * that credit to the page the file belongs to, which is where the visit helps.
 */
function pdfRouteRules() {
  const homes: Record<string, string> = {
    'gym-machine-names': '/gym-machine-names',
    'workout-log': '/tools/workout-log-template',
  }
  return Object.fromEntries(readdirSync(fileURLToPath(new URL('./public/downloads', import.meta.url))).flatMap((file) => {
    const [, name, locale] = /^(.+)-(en|sk)\.pdf$/.exec(file) ?? []
    if (!name) return []
    const page = `https://liftag.fit${locale === 'sk' ? '/sk' : ''}${homes[name] ?? `/workout-plans/${name}`}`
    return [[`/downloads/${file}`, { headers: { 'cache-control': DOWNLOAD_CACHE, 'link': `<${page}>; rel="canonical"` } }]]
  }))
}

export default defineNuxtConfig({
  compatibilityDate: '2026-04-26',
  devtools: { enabled: true },
  ssr: true,
  modules: [
    ...(process.env.NUXT_PUBLIC_ANALYTICS_WEBSITE_ID ? [] : ['@vercel/analytics']),
    '@nuxtjs/turnstile', 'nuxt-gtag', '@nuxtjs/i18n',
  ],
  i18n: {
    baseUrl: 'https://liftag.fit',
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.ts' },
      { code: 'sk', language: 'sk-SK', name: 'Slovenčina', file: 'sk.ts' },
    ],
    vueI18n: './i18n.config.ts',
    compilation: { strictMessage: false, escapeHtml: false },
  },
  css: ['~/assets/css/main.css'],
  turnstile: {
    siteKey: '0x4AAAAAADV3ju2YEd8uiR-k',
  },
  gtag: {
    id: 'G-GHP3YKQJG7',
    initMode: 'manual',
  },
  runtimeConfig: {
    public: {
      analyticsWebsiteId: '',
      // Public deployment settings:
      //   NUXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<code from Google Search Console>
      //   NUXT_PUBLIC_BING_SITE_VERIFICATION=<code from Bing Webmaster Tools>
      // After claiming the property, redeploy and the verification meta tags
      // will appear on every page automatically.
      googleSiteVerification: '',
      bingSiteVerification: '',
      apiBaseUrl: 'https://api.liftag.fit',
      googleMapsApiKey: '',
      googleMapsMapId: '',
    },
  },
  app: {
    head: {
      // Homepage title and description are duplicated in pages/index.vue's
      // useLiftagSeo call, which is what actually renders OG/Twitter/canonical.
      // These are the pre-hydration fallback; change both together.
      title: 'Free Gym App and Workout Tracker | LIFTAG',
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        // viewport-fit=cover lets the page paint into the display cutout area
        // (Dynamic Island / notch) instead of iOS filling it from theme-color,
        // and is what makes env(safe-area-inset-*) resolve to anything but 0.
        // Everything that must stay clear of the cutout reads the
        // --liftag-safe-* tokens in assets/css/main.css.
        //
        // interactive-widget=resizes-content asks the browser to shrink the
        // layout viewport (not just the visual one) when the software keyboard
        // opens, so fixed and sticky boxes stay where the user can see them
        // with no JS compensation. Chrome/Firefox/Samsung on Android honor it;
        // engines that don't (iOS Safari today) ignore the token and keep the
        // --liftag-vv-top fallback published by SiteNav.
        { name: 'viewport', content: 'width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content' },
        { name: 'description', content: 'Free gym app and workout tracker for iPhone and Android. Log sets, time your rest and see what you lifted last time. Tap NFC or scan QR on gym machines.' },
        { name: 'theme-color', content: '#000000' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'mobile-web-app-capable', content: 'yes' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', sizes: 'any', href: '/assets/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/logo-apple-touch.png' },
        { rel: 'alternate', type: 'text/plain', href: 'https://liftag.fit/llms.txt', title: 'llms.txt' },
        { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: '/assets/fonts/inter-latin.woff2' },
        { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: '/assets/fonts/space-grotesk-latin.woff2' },
        { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: '', href: '/assets/fonts/big-shoulders-latin.woff2' },
      ],
    },
  },
  // Keep SSR CSS inlined. Extracting below-fold files made 15 render-blocking
  // stylesheets and dropped mobile FCP from 2.8s to 5.9s in lab.
  features: {
    inlineStyles: true,
  },
  vite: {
    build: {
      rollupOptions: {
        output: {
          // Keep three.js in its own async chunk instead of letting Rollup
          // merge every 3D component into one oversized bundle.
          manualChunks: (id: string) => (id.includes('node_modules/three/') ? 'three' : undefined),
        },
      },
    },
  },
  hooks: {
    // All three.js consumers are async components behind viewport observers.
    // Without this hook Nuxt still emits <link rel="modulepreload"> for the
    // library and for every chunk that statically imports it (Phone3D,
    // Macbook3D, macbookScreen, particles). The hashed three file is not named
    // "three-*.js", so match on entry.name and on the static-import closure.
    //
    // Lazy homepage sections have the same problem: hydrate-on-visible still
    // lists them as the page's dynamic imports, so Nuxt modulepreloads (fetch
    // + compile) ~400KB of JS during load. Drop preload and prefetch on those
    // entries so Lighthouse's idle window does not parse them into TBT.
    'build:manifest': (manifest) => {
      const threeKeys = new Set<string>()
      for (const [key, entry] of Object.entries(manifest)) {
        if (isThreeManifestEntry(key, entry)) {
          threeKeys.add(key)
          entry.preload = false
          entry.prefetch = false
        } else if (isDeferredManifestEntry(key, entry)) {
          entry.preload = false
          entry.prefetch = false
        }
      }
      let grew = true
      while (grew) {
        grew = false
        for (const [key, entry] of Object.entries(manifest)) {
          if (threeKeys.has(key)) continue
          const staticImports = entry.imports ?? []
          if (!staticImports.some(id => threeKeys.has(id))) continue
          threeKeys.add(key)
          entry.preload = false
          entry.prefetch = false
          grew = true
        }
      }
    },
  },
  router: {
    options: {
      strict: false,
    },
  },
  routeRules: localizedRouteRules({
    '/.well-known/apple-app-site-association': { headers: { 'content-type': 'application/json' } },
    '/.well-known/assetlinks.json': { headers: { 'content-type': 'application/json' } },
    '/liftag-a91aeac60beb0c9cca6b09312a630913.txt': { headers: { 'content-type': 'text/plain; charset=utf-8' } },
    // One rule only. `/gym-scan/` sanitizes to the same Vercel function name
    // (`gym-scan.func`); a second symlink onto `__fallback.func` is EEXIST
    // and the production build dies. `vercel.json` `trailingSlash: false`
    // already 308s the slash onto this path. `pages/gym-scan.vue` keeps
    // query and hash if the page itself is hit.
    '/gym-scan': { redirect: { to: '/demo', statusCode: 308 } },
    // Vercel also serves the prerendered root at its literal /index.html path,
    // which Search Console reports as a duplicate URL. Nitro compiles this rule
    // into the Vercel routing config ahead of static file serving.
    '/index.html': { redirect: { to: '/', statusCode: 308 } },
    // "best workout tracker" is the same query as "best workout tracking app";
    // one article ranks for both, so the shorter slug forwards instead of
    // becoming a second page competing with it.
    '/best-workout-tracker': { redirect: { to: '/best-workout-tracking-app', statusCode: 308 } },
    '/': { prerender: true },
    '/demo': { prerender: true },
    '/for-lifters': { prerender: true },
    '/for-trainers': { prerender: true },
    '/for-gyms': { prerender: true },
    [DEV_PAGES.service.path]: { prerender: true },
    [DEV_PAGES.api.path]: { prerender: true },
    [DEV_PAGES.guide.path]: { prerender: true },
    ...devDocuments,
    ...Object.fromEntries(devExamples.map(path => [path, {
      headers: { 'x-robots-tag': 'noindex', 'access-control-allow-origin': '*' },
    }])),
    '/become-a-coach': { prerender: true },
    '/qr-nfc-gym-tags': { prerender: true },
    '/best-workout-tracking-app': { prerender: true },
    '/best-gym-qr-nfc-app': { prerender: true },
    '/pricing': { prerender: true },
    '/alternatives/**': { prerender: true },
    '/vs/**': { prerender: true },
    '/journal': { prerender: true },
    '/journal/**': { prerender: true },
    '/tools': { prerender: true },
    '/tools/**': { prerender: true },
    '/gym-machine-names': { prerender: true },
    '/gym-machine-names/**': { prerender: true },
    '/workout-plans': { prerender: true },
    '/workout-plans/**': { prerender: true },
    '/1rm-calculator': { redirect: { to: '/tools/1rm-calculator', statusCode: 308 } },
    '/pr-calculator': { redirect: { to: '/tools/1rm-calculator', statusCode: 308 } },
    '/one-rep-max-calculator': { redirect: { to: '/tools/1rm-calculator', statusCode: 308 } },
    // Old hub name. Keep the 308s so indexed /guides URLs and in-app
    // bookmarks land on /journal instead of competing as a second tree.
    '/guides': { redirect: { to: '/journal', statusCode: 308 } },
    '/guides/**': { redirect: { to: '/journal/**', statusCode: 308 } },
    '/about': { prerender: true },
    '/press': { prerender: true },
    '/credits': { prerender: true },
    '/contact/**': { prerender: true },
    '/privacy-policy': { prerender: true },
    '/terms-and-conditions': { prerender: true },
    '/cs/**': { prerender: true },
    '/sk': { prerender: true },
    // Live catalog data is shared and cached upstream: new exercises appear
    // without a redeploy or prerendering the whole catalog.
    // Pagination/search depend on query parameters. Vercel ISR can reuse a
    // pathname entry across queries; render these lists per request using the
    // shared catalog cache so page 2 never serves page 1's HTML/canonical.
    '/exercises': { headers: { 'cache-control': 'no-store' } },
    // Detail routes also resolve gym-specific equipment via query context.
    // Render them per request so an ISR entry cannot erase that context or language.
    // The catalog data/index cache remains shared by ordinary catalog requests.
    '/exercises/**': { headers: { 'cache-control': 'no-store' } },
    '/machines': { headers: { 'cache-control': 'no-store' } },
    '/machines/**': { headers: { 'cache-control': 'no-store' } },
    '/explore': { headers: { 'cache-control': 'no-store' } },
    '/explore/**': { headers: { 'cache-control': 'no-store' } },
    '/gyms/**': { headers: { 'cache-control': 'no-store' } },
    '/muscles': { swr: 3600 },
    '/muscles/**': { headers: { 'cache-control': 'no-store' } },
    // Index and marketing URLs are static. Catalog sitemaps use native SWR so a
    // Search Console fetch never waits on a cold catalog aggregation.
    '/sitemap.xml': { prerender: true },
    '/sitemap-pages.xml': { prerender: true },
    '/sitemap-catalog.xml': { swr: 3600 },
    '/sitemap-discovery.xml': { swr: 3600 },
    '/sitemap-images.xml': { swr: 3600 },
    '/sitemap-videos.xml': { swr: 3600 },
    '/api/catalog/**': {
      headers: {
        'cache-control': 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400',
      },
    },
    // Stable handoffs can resolve their UI from a manual language cookie.
    ...Object.fromEntries(['/qr/**', '/auth/**', '/routines/**', '/plans/**', '/trainer-invites/**']
      .map(path => [path, { headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' } }])),
    '/get': {
      headers: {
        'x-robots-tag': 'noindex, nofollow',
        'cache-control': 'no-store',
        'vary': 'User-Agent',
      },
    },
    '/assets/**': { headers: { 'cache-control': LONG_CACHE } },
    '/images/dev/**': { headers: { 'cache-control': DOWNLOAD_CACHE } },
    '/uploads/**': { headers: { 'cache-control': LONG_CACHE } },
    '/downloads/**': { headers: { 'cache-control': DOWNLOAD_CACHE } },
    ...pdfRouteRules(),
    '/logo.png': { headers: { 'cache-control': LONG_CACHE } },
    '/logo.svg': { headers: { 'cache-control': LONG_CACHE } },
    '/logo_silhouette.svg': { headers: { 'cache-control': LONG_CACHE } },
    '/logo-apple-touch.png': { headers: { 'cache-control': LONG_CACHE } },
    '/og-image.jpg': { headers: { 'cache-control': LONG_CACHE } },
    '/api/og/1rm-calculator': { headers: { 'cache-control': LONG_CACHE } },
    '/api/og/guide': { headers: { 'cache-control': LONG_CACHE } },
  }),
  nitro: {
    // Keep /dev out of the root public directory. The dev server redirects
    // directory names to a trailing slash before our canonical router runs.
    publicAssets: [{
      dir: fileURLToPath(new URL('./content/dev/sandbox', import.meta.url)),
      baseURL: '/dev/sandbox',
    }],
    compressPublicAssets: true,
    prerender: {
      // Nuxt prerenders pages without a parameter by itself. The rest are listed:
      // files no page links to, and the guides behind `[part]` and `[slug]`.
      routes: [
        '/sitemap.xml', '/sitemap-pages.xml', '/sk/tools/1rm-calculator.md',
        ...Object.keys(devDocuments),
        ...STATIC_PAGES.map(page => page.path)
          .filter(path => /^\/(?:gym-machine-names|workout-plans)\//.test(path))
          .flatMap(path => [path, `/sk${path}`]),
      ],
    },
  },
  typescript: {
    strict: true,
    typeCheck: false,
    tsConfig: {
      exclude: ['../tests/**'],
      compilerOptions: {
        // node --test loads these utils via ESM and needs .ts specifiers.
        allowImportingTsExtensions: true,
      },
    },
  },
})
