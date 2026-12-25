import type { ToolPageData, ToolSlug } from '~/utils/toolData'
import { SITE_URL } from '~/utils/seoSchema'

/** Meta tags and structured data shared by the free tools. */
export function useToolSeo(tool: ToolSlug, page: Ref<ToolPageData>, crumb: () => string, toolsCrumb: () => string) {
  const { href, locale } = useSiteLocale()
  const path = `/tools/${tool}`
  const image = `${SITE_URL}/api/og/guide?path=${path}&lang=${locale.value}`
  const url = () => `${SITE_URL}${href(path)}`

  useLiftagSeo(() => ({ title: page.value.seoTitle, description: page.value.description, path, image }))
  useLiftagStructuredData(() => [
    liftagOrganization,
    liftagWebSite,
    liftagWebPage({ path: href(path), name: page.value.h1, description: page.value.description, image }),
    liftagBreadcrumbs([
      { name: 'LIFTAG', path: href('/') },
      { name: toolsCrumb(), path: href('/tools') },
      { name: crumb(), path: href(path) },
    ]),
    {
      '@type': 'WebApplication',
      '@id': `${url()}#application`,
      'name': crumb(),
      'url': url(),
      'description': page.value.description,
      'applicationCategory': 'HealthApplication',
      'operatingSystem': 'Any',
      'inLanguage': locale.value,
      'isAccessibleForFree': true,
      'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'EUR' },
      'publisher': { '@id': `${SITE_URL}/#organization` },
      'datePublished': '2026-12-24',
      'dateModified': '2026-12-24',
    },
    liftagFAQPage(page.value.faqs),
  ])
}
