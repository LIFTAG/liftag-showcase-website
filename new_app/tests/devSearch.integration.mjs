import assert from 'node:assert/strict'
import sharp from 'sharp'
import { devApi } from '../content/dev/api.ts'
import { devGuide } from '../content/dev/guide.ts'
import { devService } from '../content/dev/service.ts'
import { auditHtml } from '../scripts/seo-audit.ts'
import { devMarkdown } from '../server/utils/devMarkdown.ts'
import { devSandboxOpenApiPath, devSandboxScenarios } from '../utils/devSandbox.ts'
import { SITE_URL } from '../utils/seoSchema.ts'
import { liveChecks } from '../../tools/liftag-dev/signals.mjs'

// Inspect the actual HTTP responses, before hydration and without submitting a form.
const origin = process.env.DISCOVERY_TEST_ORIGIN ?? 'http://127.0.0.1:3002'
async function get(path) {
  const response = await fetch(new URL(path, origin), { redirect: 'manual' })
  assert.equal(response.status, 200, path)
  return response
}

// Exercise the exact publication checks against this build. Never release the
// private queue based on a localhost result.
const checks = await liveChecks((url, options) => fetch(new URL(new URL(url).pathname, origin), options))
assert.deepEqual(checks.filter(check => check.status !== 'ok'), [])
const sitemap = await (await get('/sitemap-pages.xml')).text()
assert.equal((await get('/dev/gym-api')).headers.get('access-control-allow-origin'), null)
const consumer = await (await get('/for-gyms')).text()
assert.match(consumer, /name="apple-itunes-app" content="app-id=6761140080"/)
assert.match(consumer, /rel="manifest" href="\/site\.webmanifest"/)
assert.ok(!sitemap.includes('/dev/sandbox/'))
for (const path of [devSandboxOpenApiPath, ...devSandboxScenarios.map(item => item.path)]) {
  const response = await get(path)
  assert.match(response.headers.get('content-type') ?? '', /^application\/json\b/)
  assert.match(response.headers.get('x-robots-tag') ?? '', /\bnoindex\b/)
  assert.equal(response.headers.get('access-control-allow-origin'), '*', path)
  assert.equal(response.headers.get('access-control-allow-credentials'), null, path)
  const data = await response.json()
  if (path === devSandboxOpenApiPath) assert.ok(data.openapi)
  else assert.equal(data.sandbox, true)
}
for (const locale of ['en', 'sk']) {
  const prefix = locale === 'sk' ? '/sk' : ''
  const service = `${prefix}/dev`

  for (const [page, path, copy] of [
    ['service', service, devService[locale]],
    ['api', `${service}/gym-api`, devApi[locale]],
    ['guide', `${service}/gym-software-guide`, devGuide[locale]],
  ]) {
    const image = `/images/dev/${page === 'service' ? 'social' : page}-${locale}.jpg`
    const card = await sharp(Buffer.from(await (await get(image)).arrayBuffer())).metadata()
    assert.deepEqual([card.format, card.width, card.height], ['jpeg', 1200, 630], image)
    const url = SITE_URL + path
    assert.ok(sitemap.includes(`<loc>${url}</loc>`), path)
    assert.ok(!sitemap.includes(`<loc>${url}.md</loc>`), path)
    const html = await (await get(`${path}?utm_source=test`)).text()
    assert.doesNotMatch(html, /name="apple-itunes-app"|rel="manifest"/)
    assert.match(html, /name="application-name" content="LIFTAG Dev"/)
    assert.match(html, /name="referrer" content="strict-origin"/)
    const { findings, facts } = auditHtml(path, html)
    assert.deepEqual(findings, [])
    assert.equal(facts.title, copy.title)
    assert.equal(facts.description, copy.description)
    assert.ok(html.match(/<link\b[^>]+>/g)?.some(tag =>
      tag.includes('rel="alternate"') && tag.includes('type="text/markdown"') && tag.includes(`href="${url}.md"`)), path)
    assert.ok(html.match(/<meta\b[^>]+>/g)?.some(tag =>
      tag.includes('property="og:image"') && tag.includes(`content="${SITE_URL}${image}"`)), image)
    const graph = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1])['@graph'] ?? [])
    const entity = type => graph.find(node => node['@type'] === type)
    assert.equal(entity('WebPage')?.url, url)
    assert.equal(entity('WebPage')?.inLanguage, locale)
    if (page === 'guide') {
      assert.equal(entity('Article')?.url, url)
      assert.ok(html.includes(`href="${service}#brief"`), path)
    } else if (page === 'api') {
      assert.equal(entity('APIReference')?.url, url)
      assert.equal(entity('APIReference')?.isBasedOn, SITE_URL + devSandboxOpenApiPath)
      assert.ok(html.match(/<link\b[^>]+>/g)?.some(tag =>
        tag.includes('rel="service-desc"') && tag.includes(`href="${SITE_URL}${devSandboxOpenApiPath}"`)), path)
      assert.ok(html.includes(`href="${devSandboxOpenApiPath}"`), path)
      assert.ok(html.includes(`href="${service}#brief"`), path)
    } else {
      assert.ok(html.includes('id="brief"'), path)
      assert.match(html, /<a\b[^>]*class="dv-run"[^>]*href="\/images\/dev\/dashboard\.mp4"/)
      for (const control of ['dv-toggle', 'dv-device', 'demo-act']) {
        const tag = html.match(/<button\b[^>]*>/g)?.find(item => item.includes(control))
        assert.ok(tag && /\bdisabled\b/.test(tag), path + ' · ' + control)
      }
      assert.equal(entity('Service')?.availableChannel?.serviceUrl, `${url}#brief`)
      assert.ok(html.includes(`href="${service}/gym-software-guide"`), path)
      assert.ok(html.includes(`href="${service}/gym-api"`), path)
    }
    const faq = entity('FAQPage')?.mainEntity ?? []
    assert.deepEqual(faq.map(q => ({ question: q.name, answer: q.acceptedAnswer.text })), copy.faq)
    const markdown = await get(`${path}.md`)
    assert.match(markdown.headers.get('content-type') ?? '', /^text\/markdown\b/)
    assert.equal(markdown.headers.get('content-language'), locale)
    assert.equal(markdown.headers.get('link'), `<${url}>; rel="canonical"`)
    assert.equal(await markdown.text(), devMarkdown(page, locale))
  }
}
console.log('LIFTAG Dev search checks passed for the service, gym API and guide in English and Slovak.')
