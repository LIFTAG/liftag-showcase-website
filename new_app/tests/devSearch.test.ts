import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { devApi } from '../content/dev/api.ts'
import { devGuide } from '../content/dev/guide.ts'
import { devService } from '../content/dev/service.ts'
import { devMarkdown } from '../server/utils/devMarkdown.ts'
import { devMarkdownRules } from '../utils/devPages.ts'
import { devSandboxOpenApiPath, devSandboxScenarios } from '../utils/devSandbox.ts'
import { devSeo } from '../utils/devSeo.ts'
import { collectIndexNowEntries } from '../utils/indexNow.ts'
import { localizedRouteRules } from '../utils/localizedRouteRules.ts'
import { localizedSharedSchema } from '../utils/localizedSeoSchema.ts'
import { APP_ID, ORGANIZATION_ID, SITE_URL } from '../utils/seoSchema.ts'
import { siteLocaleAlternates, siteLocalePath } from '../utils/siteLocale.ts'
import { STATIC_PAGES } from '../utils/staticPages.ts'

const locales = ['en', 'sk'] as const
const routes = { service: '/dev', api: '/dev/gym-api', guide: '/dev/gym-software-guide' }
const pages = ['service', 'api', 'guide'] as const
const serviceId = 'https://liftag.fit/dev#service'
const specUrl = SITE_URL + devSandboxOpenApiPath

test('only canonical Dev pages enter the sitemap and IndexNow, with language-specific document headers', () => {
  const entries = collectIndexNowEntries()
  const rules = localizedRouteRules(devMarkdownRules())
  const briefings = ['llms.txt', 'llms-full.txt'].map(file => readFileSync(new URL(`../public/${file}`, import.meta.url), 'utf8'))
  for (const text of briefings) {
    assert.ok(text.includes(`(${specUrl})`))
    assert.ok(!text.includes('/sk/dev/sandbox/'))
  }
  assert.ok(!entries.some(entry => entry.url.includes('/dev/sandbox/')))
  for (const route of Object.values(routes)) {
    const page = STATIC_PAGES.find(page => page.path === route)
    assert.ok(page, route)
    for (const locale of locales) {
      const path = locale === 'sk' ? `/sk${route}` : route
      const url = SITE_URL + path
      assert.equal(siteLocalePath(route, locale), path)
      assert.equal(siteLocalePath(`${route}.md`, locale), `${path}.md`)
      assert.deepEqual(siteLocaleAlternates(path), [
        { hreflang: 'en', path: route },
        { hreflang: 'sk', path: `/sk${route}` },
        { hreflang: 'x-default', path: route },
      ])
      assert.deepEqual(entries.filter(entry => entry.url === url), [{ url, lastmod: page.lastmod }])
      assert.ok(!entries.some(entry => entry.url === `${url}.md`))
      assert.equal(rules[`${path}.md`].headers.link, `<${url}>; rel="canonical"`)
      assert.equal(rules[`${path}.md`].headers['content-language'], locale)
      for (const text of briefings) {
        assert.ok(text.includes(`(${url})`), url)
        assert.ok(text.includes(`(${url}.md)`), url)
      }
    }
  }
  assert.equal(siteLocalePath('/dev?utm_source=directory#brief', 'sk'), '/sk/dev?utm_source=directory#brief')
  assert.equal(siteLocalePath('/developers', 'sk'), '/developers')
})

test('only public Dev pages and Markdown get a Slovak redirect, keeping sandbox requests on the original URL', () => {
  const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'))
  const redirect = vercel.redirects.find((rule: { destination: string }) => rule.destination === '/sk/:path')
  assert.ok(redirect.has.some((condition: { key: string, value: string }) => condition.key === 'lang' && condition.value === 'sk'))
  const source = new RegExp(`^${redirect.source.replace('/:path', '/')}$`)
  for (const route of Object.values(routes)) {
    assert.match(route, source)
    assert.match(`${route}.md`, source)
  }
  for (const path of [devSandboxOpenApiPath, ...devSandboxScenarios.map(item => item.path)]) {
    assert.doesNotMatch(path, source)
    assert.equal(siteLocalePath(path, 'sk'), path)
  }
})

test('one paid service identity, separate from the free app, with a guide and API reference', () => {
  for (const locale of locales) {
    const service = devService[locale]
    const guide = devGuide[locale]
    const api = devApi[locale]
    const content = { service, guide, api }
    assert.equal(new Set(pages.map(page => content[page].title)).size, pages.length)
    assert.equal(new Set(pages.map(page => content[page].description)).size, pages.length)
    for (const page of pages) {
      const copy = content[page]
      const url = SITE_URL + siteLocalePath(routes[page], locale)
      const { meta, graph, markdown, openapi } = devSeo(locale, { ...copy, guide: page === 'guide', api: page === 'api' })
      assert.equal(meta.image, `${SITE_URL}/images/dev/${page === 'service' ? 'social' : page}-${locale}.jpg`)
      assert.equal(markdown, `${url}.md`)
      assert.equal(openapi, page === 'api' ? specUrl : undefined)
      const localized = localizedSharedSchema(graph, locale)
      const byType = (type: string) => localized.find(node => node['@type'] === type)
      assert.ok(String(byType('Organization')?.description).includes('LIFTAG Dev'))
      assert.deepEqual(byType('WebPage')?.about, { '@id': serviceId })
      const entities = { service: serviceId, api: `${url}#reference`, guide: `${url}#article` }
      assert.deepEqual(byType('WebPage')?.mainEntity, { '@id': entities[page] })
      assert.deepEqual(byType('WebPage')?.mentions, page === 'service' ? { '@id': APP_ID } : undefined)
      if (page === 'guide') {
        assert.equal(byType('Article')?.inLanguage, locale)
        assert.deepEqual(byType('Article')?.mentions, { '@id': serviceId })
      } else if (page === 'api') {
        const reference = byType('APIReference')
        assert.equal(reference?.['@id'], entities.api)
        assert.equal(reference?.inLanguage, locale)
        assert.equal(reference?.isBasedOn, specUrl)
        assert.deepEqual(reference?.about, { '@id': serviceId })
        assert.equal(byType('Service'), undefined)
      } else {
        const entity = byType('Service')
        assert.equal(entity?.['@id'], serviceId)
        assert.deepEqual(entity?.provider, { '@id': ORGANIZATION_ID })
        assert.equal(entity?.offers, undefined)
        assert.equal(entity?.aggregateRating, undefined)
      }
    }
  }
})

test('localized Markdown includes all public content, related pages and shared JSON examples', () => {
  for (const locale of locales) {
    const service = devService[locale]
    const guide = devGuide[locale]
    const api = devApi[locale]
    for (const page of pages) {
      const copy = { service, guide, api }[page]
      const document = devMarkdown(page, locale)
      for (const route of Object.values(routes)) assert.ok(document.includes(`(${SITE_URL}${siteLocalePath(route, locale)})`))
      assert.ok(document.includes(copy.intro))
      assert.ok(document.includes(`(${SITE_URL}${siteLocalePath('/dev#brief', locale)})`))
      for (const entry of copy.faq) assert.ok(document.includes(entry.question) && document.includes(entry.answer))
      if (page === 'guide') {
        for (const item of guide.examples) assert.ok(document.includes(item.body))
      } else if (page === 'api') {
        for (const item of api.areas) assert.ok(document.includes(item.title) && document.includes(item.body))
        assert.ok(document.includes(`(${specUrl})`))
        for (const item of devSandboxScenarios) assert.ok(document.includes(`(${SITE_URL}${item.path})`))
      } else {
        for (const item of service.services) assert.ok(document.includes(item.example))
        for (const item of service.proof) assert.ok(document.includes(siteLocalePath(item.path, locale)))
      }
    }
  }
})
