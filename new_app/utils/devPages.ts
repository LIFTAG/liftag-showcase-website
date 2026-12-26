import { absoluteUrl } from './seoSchema.ts'
import { siteLocalePath, SITE_LANGUAGES } from './siteLocale.ts'

/** Dates are editorial. A rebuild alone does not change the sitemap or article. */
export const DEV_PAGES = {
  service: { path: '/dev', lastmod: '2026-12-26' },
  api: { path: '/dev/gym-api', lastmod: '2026-12-26' },
  guide: { path: '/dev/gym-software-guide', lastmod: '2026-12-26', published: '2026-12-26' },
} as const

// Static delivery bypasses the document handler. Set canonical headers on the
// route itself, explicitly for each language so /sk never points back to English.
export function devMarkdownRules() {
  return Object.fromEntries(Object.values(DEV_PAGES).flatMap(page =>
    SITE_LANGUAGES.map(({ locale }) => {
      const path = siteLocalePath(page.path, locale)
      return [`${path}.md`, {
        prerender: true,
        headers: {
          'content-type': 'text/markdown; charset=utf-8',
          'content-language': locale,
          link: `<${absoluteUrl(path)}>; rel="canonical"`,
        },
      }] as const
    }),
  ))
}
