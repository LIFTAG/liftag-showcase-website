import { en, sk } from '../i18n/messages/seoShared.ts'
import type { SiteLocale } from '../types/locale.ts'
import { DEV_PAGES } from './devPages.ts'
import { devSandboxOpenApiPath } from './devSandbox.ts'
import {
  absoluteUrl, APP_ID, liftagArticle, liftagBreadcrumbs, liftagFAQPage,
  liftagOrganization, liftagWebPage, liftagWebSite, ORGANIZATION_ID,
} from './seoSchema.ts'
import { siteLocalePath } from './siteLocale.ts'

export interface LiftagDevSeoInput {
  title: string
  description: string
  faq: readonly { question: string, answer: string }[]
  guide?: boolean
  api?: boolean
}

// One service identity across languages, distinct from the free mobile app.
const serviceId = `${absoluteUrl(DEV_PAGES.service.path)}#service`

export function devSeo(locale: SiteLocale, { title, description, faq, guide, api }: LiftagDevSeoInput) {
  const page = guide ? 'guide' : api ? 'api' : 'service'
  const servicePath = siteLocalePath(DEV_PAGES.service.path, locale)
  const path = siteLocalePath(DEV_PAGES[page].path, locale)
  const url = absoluteUrl(path)
  const image = absoluteUrl(`/images/dev/${page === 'service' ? 'social' : page}-${locale}.jpg`)
  const openapi = page === 'api' ? absoluteUrl(devSandboxOpenApiPath) : undefined
  const webPage = liftagWebPage({ path, name: title, description, image, aboutId: serviceId })
  function mainEntity() {
    if (page === 'guide') {
      return {
        ...liftagArticle({
          path, headline: title, description, image,
          datePublished: DEV_PAGES.guide.published,
          dateModified: DEV_PAGES.guide.lastmod,
        }),
        author: { '@id': ORGANIZATION_ID },
        mentions: { '@id': serviceId },
      }
    }
    if (page === 'api') {
      return {
        '@type': 'APIReference',
        '@id': `${url}#reference`,
        headline: title, description, image, url,
        inLanguage: locale,
        dateModified: DEV_PAGES.api.lastmod,
        author: { '@id': ORGANIZATION_ID },
        about: { '@id': serviceId },
        isBasedOn: openapi,
        mainEntityOfPage: { '@id': webPage['@id'] },
      }
    }
    return {
      '@type': 'Service',
      '@id': serviceId,
      name: 'LIFTAG Dev',
      description,
      serviceType: (locale === 'sk' ? sk : en).topicGymSoftware,
      url,
      image,
      provider: { '@id': ORGANIZATION_ID },
      mainEntityOfPage: { '@id': webPage['@id'] },
      audience: {
        '@type': 'Audience',
        audienceType: locale === 'sk' ? 'Majitelia a prevádzkovatelia fitnescentier' : 'Gym owners and operators',
      },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${url}#brief`,
        availableLanguage: ['en', 'sk'],
      },
    }
  }
  const entity = mainEntity()
  const graph = [
    liftagOrganization,
    liftagWebSite,
    {
      ...webPage,
      mainEntity: { '@id': entity['@id'] },
      ...(page === 'service' && { mentions: { '@id': APP_ID } }),
      ...(faq.length > 0 && { hasPart: { '@id': `${url}#faq` } }),
    },
    entity,
    liftagBreadcrumbs([
      { name: 'LIFTAG', path: siteLocalePath('/', locale) },
      { name: 'LIFTAG Dev', path: servicePath },
      ...(page === 'service' ? [] : [{ name: title, path }]),
    ]),
    ...(faq.length ? [{ ...liftagFAQPage([...faq]), '@id': `${url}#faq`, inLanguage: locale }] : []),
  ]
  return {
    meta: {
      title, description, image, path,
      type: guide ? 'article' as const : 'website' as const,
      publishedTime: guide ? DEV_PAGES.guide.published : undefined,
      modifiedTime: guide ? DEV_PAGES.guide.lastmod : undefined,
    },
    markdown: `${url}.md`,
    openapi,
    graph,
  }
}
