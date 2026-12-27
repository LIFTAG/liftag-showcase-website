import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { DEV_PROJECTS, devCampaign, devQuery } from '../../new_app/utils/devBrief.ts'
import { archivedIds, channels, drafts, guide, gymApi, locales, localPath, origin, variants } from './campaigns.mjs'
import { plan, review } from './plan.mjs'
import { ownerResearch } from './owners.mjs'
import { desk } from './desk.mjs'
import { marketReview, researchNotices, screenNotices } from './notices.mjs'
import { dateWindow, liveChecks, releaseTargets, searchConsole, validateInput } from './signals.mjs'
import { workspacePath } from './workspace.mjs'

const cli = fileURLToPath(new URL('./run.mjs', import.meta.url))
const window = dateWindow(new Date('2026-12-26T01:00:00Z'))
const tags = { locale: 'en', channel: 'facebook', variant: 'staff' }
const event = { ...tags, views: 10, starts: 3, sent: 1 }
const sale = { ...tags, qualified: 1, won: 1 }
const row = { keys: [origin + '/dev', 'custom gym app PRIVATE-INPUT'], clicks: 1, impressions: 12, position: 8 }

const tender = {
  'publication-number': '100001-2026', 'procedure-identifier': 'leisure-system',
  'publication-date': '2026-12-01Z', 'buyer-country': ['NLD'], 'notice-type': 'cn-standard',
  'deadline-receipt-tender-date-lot': ['2027-01-05+01:00'],
  'title-proc': { nld: 'Beheersysteem voor sportfaciliteiten' },
  'description-proc': { nld: 'Reserveringssysteem, rapportage, API. PRIVATE-INPUT' },
}

test('a later public amendment wins, including a closed deadline, without retaining untrusted text', () => {
  const updated = {
    ...tender, 'publication-number': '200001-2026', 'publication-date': '2026-12-15+01:00',
    'deadline-receipt-tender-date-lot': ['2027-01-12Z'],
  }
  const asOf = '2026-12-26'
  const result = screenNotices([updated, tender], asOf)
  assert.deepEqual(result, [{
    id: '200001-2026', published: '2026-12-15', country: 'NLD', deadline: '2027-01-12',
    topics: ['booking', 'reporting', 'integration'], source: 'https://ted.europa.eu/en/notice/-/detail/200001-2026',
  }])
  for (const dates of [[], ['2026-12-26Z'], ['invalid'], ['2026-11-20Z', '2027-01-12Z']]) {
    assert.deepEqual(screenNotices([tender, { ...updated, 'deadline-receipt-tender-date-lot': dates }], asOf), [])
  }
  assert.deepEqual(screenNotices([{ ...tender, 'title-proc': { eng: 'Server management for an IT vendor' } }], asOf), [])
  assert.deepEqual(screenNotices([{ ...tender, 'notice-type': 'can-standard' }], asOf), [])
  assert.deepEqual(screenNotices([{ ...tender, 'description-proc': { eng: 'Turnstiles with QR entry' } }], asOf)[0].topics, ['access'])
  assert.deepEqual(screenNotices([{ ...tender, 'publication-number': 'unsafe](link)' }], asOf), [])
})

test('public search is bounded and an incomplete page is distinct from a checked empty result', async () => {
  const now = new Date('2026-12-26T14:00:00Z')
  const response = (count, notices) => Response.json({ totalNoticeCount: count, notices, timedOut: false })
  const empty = await researchNotices(now, async () => response(0, []))
  assert.equal(empty.examined, 0)
  assert.deepEqual(empty.candidates, [])
  const partial = await researchNotices(now, async () => response(3, [tender]))
  assert.equal(partial.candidates, null)
  assert.match(marketReview(partial).join(' '), /incomplete/)
  const requests = []
  const complete = await researchNotices(now, async (url, options) => {
    requests.push([url, options])
    return response(1, [tender])
  })
  assert.equal(requests.length, 1)
  assert.equal(requests[0][0], 'https://api.ted.europa.eu/v3/notices/search')
  assert.equal(requests[0][1].redirect, 'error')
  assert.match(JSON.parse(requests[0][1].body).query, /PD >= 20260928/)
  assert.equal(complete.candidates.length, 1)
  assert.doesNotMatch(JSON.stringify(complete) + marketReview(complete).join(' '), /PRIVATE-INPUT/)
})

function temporary(t) {
  const parent = process.platform === 'win32' && existsSync('D:/T3/Temp') ? 'D:/T3/Temp' : tmpdir()
  const path = mkdtempSync(join(parent, 'liftag-dev-reach-'))
  t.after(() => rmSync(path, { recursive: true, force: true }))
  return path
}

test('every draft has a unique ID, localized proof and an attribution link accepted by the real form', () => {
  const all = drafts()
  assert.equal(all.length, 30)
  assert.deepEqual(channels, ['linkedin', 'facebook', 'newsletter'])
  assert.deepEqual(variants, ['decision', 'member', 'staff', 'sync', 'access'])
  assert.deepEqual(DEV_PROJECTS, ['member', 'staff', 'sync', 'access', 'other'])
  assert.equal(new Set(all.map(d => d.artwork)).size, 10)
  assert.ok(all.every(item => !archivedIds.includes(item.id)))
  assert.equal(new Set(all.map(d => d.id)).size, all.length)
  assert.equal(new Set(all.map(d => d.text.split('https://')[0])).size, all.length)
  for (const locale of locales) for (const channel of channels) for (const variant of variants) {
    assert.ok(all.some(d => d.locale === locale && d.channel === channel && d.variant === variant))
  }
  for (const { locale, channel, variant, subject, text, proof, artwork } of all) {
    assert.equal(Boolean(subject), channel === 'newsletter')
    assert.ok(text.includes('LIFTAG Dev'))
    assert.doesNotMatch(text, /machine|tag label|štítk|leg press|setup video/i)
    assert.equal(artwork, 'creative/' + locale + '-' + variant + '.png')
    const destination = localPath(locale, variant === 'decision' ? guide : variant === 'sync' ? gymApi : '/dev')
    assert.equal(proof, origin + destination)
    if (variant === 'member') assert.match(text, /waiting list|náhradní(k|ci)/i)
    if (variant === 'staff') assert.match(text, /freez|paus|pozastav/i)
    if (variant === 'sync') {
      assert.match(text, /API/)
      assert.match(text, /fictional|vymyslen/i)
      assert.match(text, /supplier|vendor|dodávateľ/i)
    }
    if (variant === 'access') {
      assert.match(text, /QR/)
      assert.match(text, /gate|bránk/i)
      assert.match(text, /supplier|vendor|dodávateľ/i)
    }
    const url = new URL(text.split('\n').at(-1))
    assert.equal(url.origin, origin)
    assert.equal(url.pathname, destination)
    const campaign = devCampaign(Object.fromEntries(url.searchParams))
    assert.deepEqual(campaign, { channel, variant })
    const example = ['member', 'staff', 'access'].includes(variant) ? variant : undefined
    assert.equal(url.search, devQuery(campaign, example))
    assert.equal(url.hash, example ? '#brief' : variant === 'sync' ? '#sandbox' : '')
  }
})

test('28 inclusive Pacific dates align across the UTC boundary and daylight saving time', () => {
  assert.deepEqual(window, { startDate: '2026-11-24', endDate: '2026-12-21' })
  assert.deepEqual(dateWindow(new Date('2026-03-16T07:01:00Z')), { startDate: '2026-02-13', endDate: '2026-03-12' })
})

test('refuse raw or mismatched private exports and duplicate or impossible groups', () => {
  for (const rows of [[event, event], [{ ...event, email: 'PRIVATE-INPUT' }], [{ ...event, views: -1 }],
    [{ ...event, locale: 'de' }], [{ ...event, variant: 'none' }], [{ ...event, starts: 1.2 }]]) {
    assert.throws(() => validateInput('events', { ...window, rows }, window))
  }
  assert.throws(() => validateInput('events', { ...window, endDate: '2026-12-22', rows: [] }, window))
  assert.throws(() => validateInput('sales', { ...window, rows: [{ ...sale, won: 2 }] }, window))
  assert.throws(() => validateInput('queries', { ...window, rows: [row, row] }, window))
  assert.throws(() => validateInput('queries', { ...window, rows: [{ ...row, keys: ['https://other.invalid/', 'app'] }] }, window))
})

test('query evidence stays scoped to verified public pages, hides query strings and weights positions by impressions', async () => {
  const queries = await searchConsole(window, { LIFTAG_DEV_GSC_TOKEN: 'PRIVATE-INPUT' }, async (url, opts) => {
    assert.equal(url, 'https://www.googleapis.com/webmasters/v3/sites/sc-domain%3Aliftag.fit/searchAnalytics/query')
    assert.equal(opts.redirect, 'error')
    const request = JSON.parse(opts.body)
    assert.deepEqual(request.dimensions, ['page', 'query'])
    assert.equal(request.dataState, 'final')
    const filter = new RegExp(request.dimensionFilterGroups[0].filters[0].expression)
    assert.ok(filter.test(origin + '/sk' + guide))
    assert.ok(filter.test(origin + gymApi) && filter.test(origin + '/sk' + gymApi))
    assert.ok(!filter.test(origin + '/for-gyms') && !filter.test(origin + '/qr-nfc-gym-tags'))
    assert.ok(!filter.test(origin + '/auth/code'))
    assert.ok(!filter.test(origin.replace('.', 'x') + '/dev'))
    return Response.json({ rows: [
      row, { ...row, keys: [origin + '/dev', 'white label gym app'], impressions: 4, position: 12 },
      { ...row, keys: [origin + '/sk/dev', 'prepojenie systémov vo fitku'] },
      { ...row, keys: [origin + '/dev', 'leg extensions'] },
    ] })
  })
  assert.deepEqual(queries, [
    { locale: 'en', path: '/dev', variant: 'member', impressions: 16, clicks: 2, position: 9 },
    { locale: 'sk', path: '/sk/dev', variant: 'sync', impressions: 12, clicks: 1, position: 8 },
  ])
  const report = plan({ window, queries })
  assert.equal(report.work[0].queue[0].variant, 'member')
  assert.equal(report.work[1].queue[0].variant, 'sync')
  assert.match(report.work[1].search, /\/sk\/dev\/gym-api/)
  assert.equal(report.work[0].summary.views, null)
  assert.doesNotMatch(JSON.stringify(report) + review(report), /PRIVATE-INPUT/)
  await assert.rejects(searchConsole(window, {}))
  await assert.rejects(searchConsole(window, { LIFTAG_DEV_GSC_TOKEN: 'stub' },
    async () => new Response('PRIVATE-INPUT', { status: 403 })), /HTTP 403/)
})

test('gate and turnstile intent is separate from API intent in English and Slovak', () => {
  const rows = [
    { ...row, keys: [origin + gymApi, 'gym turnstile API'] },
    { ...row, keys: [origin + '/dev', 'gym QR entry'] },
    { ...row, keys: [origin + '/sk/dev', 'vstupný systém do fitka'] },
    { ...row, keys: [origin + '/sk/dev', 'prepojenie turniketu s API'] },
    { ...row, keys: [origin + '/sk/dev', 'vstup cez QR kód'] },
    { ...row, keys: [origin + gymApi, 'gym membership API'] },
    { ...row, keys: [origin + '/sk' + gymApi, 'API pre rezervačný systém fitka'] },
  ]
  const queries = validateInput('queries', { ...window, rows }, window)
  const report = plan({ window, queries })
  for (const [index, item] of report.work.entries()) {
    assert.equal(item.queue[0].variant, 'access')
    assert.equal(item.topics[0].impressions, [24, 36][index])
    assert.equal(item.topics.find(topic => topic.variant === 'sync').impressions, 12)
    assert.equal(item.nextEdition.variant, 'access')
    assert.match(item.nextEdition.assignment, /vendor/)
  }
})

test('Google generative search uses its own page scope and cannot inflate web demand or attribute enquiries', async () => {
  const aiRow = { keys: [origin + '/sk' + gymApi], clicks: 4, impressions: 120 }
  const token = { LIFTAG_DEV_GSC_TOKEN: 'PRIVATE-INPUT' }
  const ai = await searchConsole(window, token, async (_, opts) => {
    const body = JSON.parse(opts.body)
    assert.equal(body.scope, 'generativeAi')
    assert.deepEqual(body.dimensions, ['page'])
    const filter = new RegExp(body.dimensionFilterGroups[0].filters[0].expression)
    assert.ok(filter.test(origin + '/dev') && !filter.test(origin + '/for-gyms'))
    assert.ok(filter.test(origin + '/sk' + gymApi))
    return Response.json({ rows: [aiRow] })
  }, true)
  assert.throws(() => validateInput('ai', { ...window, rows: [row] }, window))
  assert.deepEqual(ai, validateInput('ai', { ...window, rows: [aiRow] }, window))
  const report = plan({ window, ai, queries: [] })
  assert.deepEqual(report.work[0].aiPages, [])
  assert.equal(report.work[1].summary.impressions, 0)
  assert.equal(report.work[1].summary.sent, null)
  assert.match(review(report), /sk\/dev\/gym-api · 120 impressions · 4 clicks/)
})

test('sales take precedence over reach, unattributed stays separate, and exhausted drafts never recycle', () => {
  const direct = { ...sale, channel: 'unattributed', variant: 'none', qualified: 4, won: 3 }
  const popular = { ...event, channel: 'newsletter', variant: 'member', views: 200, starts: 40, sent: 20 }
  const sales = [sale, direct]
  const ranked = plan({ window, sales, events: [popular, event] }).work[0]
  assert.equal(ranked.queue[0].channel, 'facebook')
  assert.equal(ranked.queue[0].variant, 'staff')
  assert.equal(ranked.summary.won, 4)
  assert.equal(ranked.topics[0].won, 1)
  assert.equal(ranked.queue[0].channelTotals.impressions, null)
  const closed = plan({ window, sales, receipts: ranked.queue.map(item => ({ id: item.id })) })
  assert.deepEqual(closed.work[0].queue, [])
  assert.equal(closed.work[0].status, 'hold')
  assert.match(closed.work[0].task, /new EN\/SK edition/)
  assert.ok(closed.work[1].queue.length)
})

// The stub reads the same public JSON files used by the site. No live requests.
function stub(url, options) {
  assert.equal(options.redirect, 'error')
  assert.equal(options.method ?? 'GET', 'GET')
  assert.equal(new URL(url).origin, origin)
  const { pathname } = new URL(url)
  if (pathname.startsWith('/dev/sandbox/')) {
    return Response.json(JSON.parse(readFileSync(new URL('../../new_app/content' + pathname, import.meta.url), 'utf8')), {
      headers: { 'access-control-allow-origin': '*' },
    })
  }
  const projects = DEV_PROJECTS.map(key => `<input type="radio" name="project" value="${key}">`).join('')
  const content = pathname.endsWith('/dev')
    ? `<h1 id="dev-title"></h1><section id="brief">${projects}</section>`
    : `<section id="${pathname.endsWith(guide) ? 'examples' : 'sandbox'}"></section>
       <a href="${pathname.startsWith('/sk/') ? '/sk' : ''}/dev#brief">Brief</a>`
  return new Response(`<head><link href="${url}" rel="canonical"></head><body>${content}</body>`)
}

test('live preflight requires both localized sites and the shared read-only sandbox', async () => {
  const ready = await liveChecks(stub)
  assert.deepEqual(ready.map(row => row.path), releaseTargets)
  assert.equal(ready.length, 11)
  assert.ok(ready.every(item => item.status === 'ok'), JSON.stringify(ready))
  for (const locale of locales) for (const path of ['/dev', guide, gymApi]) {
    assert.ok(ready.some(row => row.path === localPath(locale, path)))
  }
  assert.deepEqual(plan({ window, checks: ready }).work.map(item => item.status), ['review', 'review'])
  const offline = plan({ window })
  assert.deepEqual(offline.work.map(item => item.status), ['unchecked', 'unchecked'])
  assert.match(review(offline), /Hold distribution/)
  for (const checks of [[], ready.slice(1), ready.slice(0, -1), [...ready, ready[0]],
    ready.map(item => item.path === '/sk' + gymApi ? { ...item, status: 'http-404' } : item)]) {
    const report = plan({ window, checks })
    assert.deepEqual(report.work.map(item => item.status), ['hold', 'hold'])
    assert.match(review(report), /Hold distribution/)
  }
})

test('old forms, wrong-language links, embedded scripts, missing anchors and unavailable pages fail preflight', async () => {
  const checks = await liveChecks(async (url, options) => {
    if (url === origin + '/dev') return new Response(`<link rel="canonical" href="${url}"><script>' id="dev-title"'</script>`)
    if (url === origin + guide) return new Response(`<link rel="canonical" href="${url}"><p id="examples"><a href="/sk/dev#brief">x</a>`)
    if (url === origin + gymApi) return new Response(`<link rel="canonical" href="${url}"><!-- id="sandbox" -->`)
    if (url === origin + '/sk/dev') return new Response((await stub(url, options).text()).replace('value="access"', 'value="unknown"'))
    if (url === origin + '/sk' + guide) return new Response(`<link rel="canonical" href="${url}"><meta name="robots" content="noindex">`)
    if (url === origin + '/sk' + gymApi) return new Response('missing', { status: 404 })
    return stub(url, options)
  })
  assert.deepEqual(checks.slice(0, 6).map(x => x.status),
    ['missing-dev-title', 'missing-brief-link', 'missing-sandbox', 'missing-project-access', 'noindex', 'http-404'])
  assert.deepEqual(plan({ window, checks }).work.map(item => item.status), ['hold', 'hold'])
})

test('downloaded examples need an absolute API address and public, credential-free browser access', async () => {
  const checks = await liveChecks(async (url, options) => {
    const response = stub(url, options)
    if (url.endsWith('openapi.json')) {
      const contract = await response.json()
      contract.servers[0].url = '/dev/sandbox/v1'
      return Response.json(contract, { headers: response.headers })
    }
    if (url.endsWith('day.json')) response.headers.delete('access-control-allow-origin')
    if (url.endsWith('classes.json')) response.headers.set('access-control-allow-credentials', 'true')
    return response
  })
  assert.equal(checks.filter(row => row.status === 'sandbox-contract').length, 1)
  assert.equal(checks.filter(row => row.status === 'sandbox-cors').length, 2)
  assert.deepEqual(plan({ window, checks }).work.map(item => item.status), ['hold', 'hold'])
})

test('an incorrect eligibility answer, invalid capacity, missing OpenAPI or HTML fallback blocks both queues', async () => {
  const checks = await liveChecks(async (url, options) => {
    if (url.endsWith('openapi.json')) return Response.json({ openapi: '3.0.3', paths: {} })
    if (url.endsWith('day.json')) return new Response('<html></html>')
    if (url.endsWith('expired.json')) return Response.json({ ...await stub(url, options).json(), eligible: true })
    if (url.endsWith('uptown.json')) return Response.json({ ...await stub(url, options).json(), sandbox: false })
    if (url.endsWith('classes.json')) {
      const fixture = await stub(url, options).json()
      fixture.classes[0].spotsLeft = fixture.classes[0].capacity + 1
      return Response.json(fixture)
    }
    return stub(url, options)
  })
  assert.equal(checks.filter(row => row.status === 'sandbox-contract').length, 4)
  assert.equal(checks.filter(row => row.status === 'content-type').length, 1)
  assert.deepEqual(plan({ window, checks }).work.map(item => item.status), ['hold', 'hold'])
})

test('the next edition follows evidence even after every current topic was used', async () => {
  const checks = await liveChecks(stub)
  const ready = plan({ window, checks })
  const receipts = ready.work[0].queue.map(({ id }) => ({ id }))
  const exhausted = plan({ window, receipts, checks, sales: [sale] })
  assert.equal(exhausted.work[0].nextEdition.variant, 'staff')
  assert.match(review(exhausted), /substitute coach/)
  assert.equal(exhausted.work[1].status, 'review')
})

test('the campaign desk links an existing offline demo by language without lifting the distribution hold', t => {
  const workspace = temporary(t)
  const checks = releaseTargets.map(path => ({ path, status: 'http-404' }))
  const report = { ...plan({ window, checks }), generatedAt: '2026-12-27T14:00:00Z' }
  assert.doesNotMatch(desk(report, workspace), /river-club\.html|\.pdf|\.mp4/)
  writeFileSync(join(workspace, 'river-club.html'), 'PRIVATE-DEMO-CONTENT')
  const html = desk(report, workspace)
  for (const locale of locales) assert.ok(html.includes(`href="../river-club.html#${locale}"`))
  assert.ok(html.includes('Distribution on hold'))
  assert.doesNotMatch(html, /PRIVATE-DEMO-CONTENT/)
})

test('operator research ages, stays separate from sales, and never accepts contact fields or duplicate sites', t => {
  const workspace = temporary(t)
  const file = join(workspace, 'owners.json')
  const now = new Date('2026-12-26T14:00:00Z')
  const row = {
    operator: 'Fictional & Club', checked: '2026-11-27', source: 'https://club.example/news/',
    route: 'introduction', variant: 'access', observation: 'A new club is planned.', question: 'Which pass covers the new location?',
  }
  const read = rows => {
    writeFileSync(file, JSON.stringify(rows))
    return ownerResearch(workspace, now)
  }
  const owners = read([row, { ...row, source: 'https://other.example/', route: 'skip' }])
  assert.equal(owners.accounts.length, 1)
  assert.equal(owners.accounts[0].action, 'introduction')
  const report = { ...plan({ window }), owners, generatedAt: now.toISOString() }
  const html = desk(report, workspace)
  assert.match(html, /Fictional &amp; Club/)
  assert.match(html, /Which pass/)
  assert.ok(report.work.every(item => item.summary.qualified === null))
  assert.equal((html.match(/<article data-draft/g) ?? []).length, drafts().length)
  assert.ok(!html.includes('other.example'))
  const stale = read([{ ...row, checked: '2026-11-26' }])
  assert.equal(stale.accounts[0].action, 'recheck')
  assert.doesNotMatch(desk({ ...report, owners: stale }, workspace), /Which pass/)
  for (const change of [{ checked: '2026-12-27' }, { checked: '2026-02-31' }, { operator: '<script>bad' },
    { source: 'file:///local' }, { source: 'https://club.example/news/?id=5' }, { observation: 'info@example.test' },
    { email: 'PRIVATE-INPUT' }, { route: 'contact' }, { variant: 'bogus' }]) {
    assert.throws(() => read([{ ...row, ...change }]), /Review owners.json/)
  }
  assert.throws(() => read([row, { ...row, source: 'https://www.club.example/press' }]), /Review owners.json/)
})

test('the CLI preserves decisions across runs and stops on failed inputs, stale locks and corrupted receipts', t => {
  const workspace = temporary(t)
  const folder = join(workspace, '.reach')
  const run = (args, input, expected = 0) => {
    const { status, stderr, stdout } = spawnSync(process.execPath, [cli, '--workspace', workspace, ...args],
      { input, encoding: 'utf8', windowsHide: true })
    assert.doesNotMatch(stderr + stdout, /PRIVATE-INPUT/)
    assert.equal(status, expected, stderr)
    if (expected !== 1) return JSON.parse(readFileSync(join(folder, 'handoff.json'), 'utf8'))
  }
  const stream = (rows) => JSON.stringify({ ...dateWindow(), rows })
  run(['--owners'], undefined, 1)
  run(['--inbox'], undefined, 1)
  assert.ok(!existsSync(folder))
  const a = run(['--events', '-'], stream([{ ...event, starts: 5, sent: 0 }]), 2)
  assert.match(readFileSync(join(folder, 'desk.html'), 'utf8'), /Distribution on hold/)
  assert.match(a.work[0].task, /fixture/)
  const b = run(['--queries', '-'], stream([row]))
  assert.equal(b.work[0].queue[0].variant, 'member')
  assert.ok(readdirSync(folder).every(name => !readFileSync(join(folder, name), 'utf8').includes('PRIVATE-INPUT')))
  const receipts = join(folder, 'receipts.json')
  const archived = { id: 'en-member-linkedin-first-set', status: 'used', at: new Date().toISOString() }
  writeFileSync(receipts, JSON.stringify([archived]))
  run(['--used', archived.id], undefined, 1)
  const id = b.work[0].queue[0].id
  for (let i = 0; i < 2; i++) {
    const c = run(['--used', id])
    assert.ok(!c.work[0].queue.some(item => item.id === id))
  }
  const history = JSON.parse(readFileSync(receipts, 'utf8'))
  assert.equal(history.length, 2)
  assert.deepEqual(history[0], archived)
  const saved = readFileSync(join(folder, 'handoff.json'), 'utf8')
  run(['--retire', id], undefined, 1)
  run(['--events', '-'], 'PRIVATE-INPUT', 1)
  run(['--events', '-'], stream([{ ...event, email: 'PRIVATE-INPUT' }]), 1)
  writeFileSync(join(folder, 'write.lock'), 'busy')
  run([], undefined, 1)
  rmSync(join(folder, 'write.lock'))
  writeFileSync(receipts, '{PRIVATE-INPUT')
  run([], undefined, 1)
  assert.equal(readFileSync(join(folder, 'handoff.json'), 'utf8'), saved)
  assert.equal(readFileSync(receipts, 'utf8'), '{PRIVATE-INPUT')
})

test('workspace stays outside source control, including through a directory junction', t => {
  const root = fileURLToPath(new URL('../../', import.meta.url))
  const directory = temporary(t)
  const link = join(directory, 'linked')
  symlinkSync(root, link, process.platform === 'win32' ? 'junction' : 'dir')
  try {
    assert.throws(() => workspacePath(root), /outside/)
    assert.throws(() => workspacePath('relative'), /absolute/)
    assert.throws(() => workspacePath(join(link, 'private')), /outside/)
  } finally {
    unlinkSync(link)
  }
})
