import { channels, guide, gymApi, locales, localPath, origin, variants } from './campaigns.mjs'

const pacific = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit',
})

function day(value, delta) {
  return new Date(Date.parse(value + 'T00:00:00Z') + delta * 86_400_000).toISOString().slice(0, 10)
}

// Search Console uses Pacific calendar dates. Skip the freshest days and
// request final data. This still does not make query totals exhaustive.
export function dateWindow(now = new Date()) {
  const { year, month, day: date } = Object.fromEntries(pacific.formatToParts(now).map(p => [p.type, p.value]))
  const today = `${year}-${month}-${date}`
  return { startDate: day(today, -31), endDate: day(today, -4) }
}

function exactKeys(value, keys) {
  return value && typeof value === 'object' && !Array.isArray(value) &&
    Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key))
}

function count(value) {
  return Number.isSafeInteger(value) && value >= 0
}

export function validateInput(kind, data, window) {
  if (!exactKeys(data, ['startDate', 'endDate', 'rows']) || !Array.isArray(data.rows) ||
      data.startDate !== window.startDate || data.endDate !== window.endDate) {
    throw new Error(`Expected ${kind} rows for ${window.startDate} through ${window.endDate}. Refresh the source.`)
  }
  if (kind === 'queries') return summarizeQueries(data.rows)
  if (kind === 'ai') return aiPages(data.rows)
  const fields = kind === 'sales' ? ['qualified', 'won'] : ['views', 'starts', 'sent']
  const seen = new Set()
  for (const row of data.rows) {
    if (!exactKeys(row, ['locale', 'channel', 'variant', ...fields]) ||
        !locales.includes(row.locale) ||
        !(row.channel === 'unattributed' && row.variant === 'none' ||
          channels.includes(row.channel) && variants.includes(row.variant)) ||
        !fields.every(key => count(row[key])) || (kind === 'sales' && row.won > row.qualified)) {
      throw new Error(`Invalid ${kind} aggregate. Use only approved labels and non-negative counts.`)
    }
    const key = [row.locale, row.channel, row.variant].join('/')
    if (seen.has(key)) throw new Error(`Duplicate ${kind} aggregate. Group by locale, channel and variant.`)
    seen.add(key)
  }
  return data.rows
}

const pages = locales.flatMap(locale => ['/dev', guide, gymApi]
  .map(path => localPath(locale, path)))
const allowedPages = new Set(pages.map(path => origin + path))

// Google's generative report supports pages without a query dimension.
// Its counts overlap web performance. Never add them to the intent ranking.
function aiPages(rows) {
  const seen = new Set()
  return rows.map(({ keys, impressions, clicks }) => {
    if (!Array.isArray(keys) || keys.length !== 1 || !allowedPages.has(keys[0]) ||
        !count(clicks) || !count(impressions) || seen.has(keys[0])) {
      throw new Error('Invalid Google generative search page row.')
    }
    const path = keys[0].slice(origin.length)
    seen.add(keys[0])
    return { locale: path.startsWith('/sk/') ? 'sk' : 'en', path, impressions, clicks }
  }).sort((a, b) => b.impressions - a.impressions || a.path.localeCompare(b.path))
}

// Only an intent label leaves this function. Do not copy search text (which
// may contain a name or an instruction) into a post, log or agent prompt.
function intent(query) {
  const terms = query.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[-_]/g, ' ')
  if (/\b(iot\b|turnstile\w*|turniket\w*|access control|entry gate|automatic gate|qr (code )?(entry|access|check in|vstup)|vstup\w* (cez qr|na qr|brank\w*|system\w*)|kontrol\w* vstup\w*)/.test(terms)) return 'access'
  if (/\b(integrat\w*|integrac\w*|prepoj\w*|napoj\w*|sync\w*|apis?\b)/.test(terms)) return 'sync'
  if (/\b(dashboard\w*|staff|front desk|recepti\w*|recepci\w*|multi ?(site|location)|poboc\w*|prevadzk\w*|sprava fit\w*|management software)/.test(terms)) return 'staff'
  if (/\b(white label|brand(ed|ing)?|member (app\w*|portal)|clenov\w*|clensk\w* (zon\w*|aplikac\w*)|custom (fitness |gym )?app\w*|app\w* (for (my|our) gym|development)|vlastn\w* aplikac\w*|aplikac\w* (na mieru|pre fit\w*))/.test(terms)) return 'member'
  if (/\b(softw?[ae]r\w*|saas|gym (management|platform)|membership (system|management)|class booking|rezervacn\w* system\w*|sprava clenstv\w*|system pre fit\w*|na mieru|custom gym|vyvoj aplikac\w*)/.test(terms)) return 'decision'
}

function summarizeQueries(rows) {
  const totals = new Map()
  const seen = new Set()
  for (const { keys, impressions, clicks, position } of rows) {
    if (!Array.isArray(keys) || keys.length !== 2 || !allowedPages.has(keys[0]) ||
        typeof keys[1] !== 'string' || !count(clicks) || !count(impressions) || !impressions ||
        !Number.isFinite(position) || position < 1) throw new Error('Invalid Search Console page/query row.')
    const [page, query] = keys
    const key = page + '\n' + query
    if (seen.has(key)) throw new Error('Duplicate Search Console page/query pair.')
    seen.add(key)
    const variant = intent(query)
    if (!variant) continue
    const path = page.slice(origin.length)
    const id = path + variant
    const group = totals.get(id) ?? {
      locale: path.startsWith('/sk/') ? 'sk' : 'en', path, variant, clicks: 0, impressions: 0, positions: 0,
    }
    group.clicks += clicks
    group.impressions += impressions
    group.positions += position * impressions
    totals.set(id, group)
  }
  return [...totals.values()].map(({ positions, ...row }) => ({
    ...row, position: Number((positions / row.impressions).toFixed(1)),
  })).sort((a, b) => b.impressions - a.impressions || a.path.localeCompare(b.path) || a.variant.localeCompare(b.variant))
}

export async function searchConsole(window, env = process.env, request = fetch, generative = false) {
  const token = env.LIFTAG_DEV_GSC_TOKEN
  const site = env.LIFTAG_DEV_GSC_PROPERTY || 'sc-domain:liftag.fit'
  if (!token || !['sc-domain:liftag.fit', origin + '/'].includes(site)) {
    throw new Error('Provide a short-lived LIFTAG_DEV_GSC_TOKEN and a liftag.fit Search Console property.')
  }

  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`
  const rowLimit = 25_000
  const rows = []
  for (let page = 0; page < 4; page++) {
    // POST is Google's read-only report query. No mutation or indexing calls.
    const response = await request(endpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20_000),
      headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
      body: JSON.stringify({
        ...window, type: 'web', dataState: 'final', rowLimit, startRow: rows.length,
        ...(generative ? { scope: 'generativeAi', dimensions: ['page'] } : { dimensions: ['page', 'query'] }),
        dimensionFilterGroups: [{ filters: [{
          dimension: 'page', operator: 'includingRegex',
          expression: `^https://liftag\\.fit(${pages.join('|')})$`,
        }] }],
      }),
    })
    if (!response.ok) throw new Error(`Search Console returned HTTP ${response.status}. No report was replaced.`)
    const result = await response.json()
    const batch = result.rows ?? []
    if (!Array.isArray(batch) || (!result.rows && !result.responseAggregationType)) {
      throw new Error('Missing Search Console data.')
    }
    rows.push(...batch)
    if (batch.length < rowLimit) return generative ? aiPages(rows) : summarizeQueries(rows)
  }
  throw new Error('Search report exceeded its page budget. Narrow the source before retrying.')
}

// Check the public, fixed examples only. Never send a member identifier,
// credentials or a write request to an operator or a controller.
const club = '/dev/sandbox/v1/clubs/river'
function pass(id, reason) {
  return [club + '/passes/' + id + '.json', data =>
    data.sandbox === true && data.clubId === 'river' && data.passId === id &&
    data.eligible === (reason === 'valid') && data.reason === reason]
}

const sandbox = new Map([
  pass('day', 'valid'), pass('expired', 'expired'), pass('uptown', 'wrong_club'),
  [club + '/classes.json', data => data.sandbox === true && data.clubId === 'river' &&
    Array.isArray(data.classes) && data.classes.length > 0 && data.classes.every(item =>
      typeof item.name === 'string' && item.name && typeof item.startsAt === 'string' && item.startsAt &&
      count(item.capacity) && item.capacity > 0 && count(item.spotsLeft) && item.spotsLeft <= item.capacity)],
  ['/dev/sandbox/openapi.json', data => typeof data.openapi === 'string' && data.openapi.startsWith('3.') &&
    data.servers?.length === 1 && data.servers[0].url === origin + '/dev/sandbox/v1' &&
    ['/passes/', '/classes'].every(resource => Object.entries(data.paths ?? {}).some(([path, item]) =>
      path.includes(resource) && item.get))],
])

export const releaseTargets = [...pages, ...sandbox.keys()]

async function inspect(path, request) {
  const url = origin + path
  try {
    const response = await request(url, { redirect: 'error', signal: AbortSignal.timeout(12_000) })
    if (response.status !== 200) return `http-${response.status}`
    if (sandbox.has(path)) {
      if (!/application\/(?:[\w.-]+\+)?json\b/i.test(response.headers.get('content-type') || '')) return 'content-type'
      try {
        if (!sandbox.get(path)(await response.json())) return 'sandbox-contract'
        if (response.headers.get('access-control-allow-origin') !== '*' ||
            response.headers.has('access-control-allow-credentials')) return 'sandbox-cors'
        return 'ok'
      } catch {
        return 'sandbox-contract'
      }
    }
    const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!--[\s\S]*?-->/gi, '')
    const head = html.split(/<\/head>/i, 1)[0]
    const links = head.match(/<link\b[^>]*>/gi) ?? []
    const canonical = links.filter(link => /\brel=["']canonical["']/i.test(link))
    if (canonical.length !== 1 || canonical[0].match(/\bhref=["']([^"']+)["']/i)?.[1] !== url) return 'canonical'
    if (/\bnoindex\b/i.test(response.headers.get('x-robots-tag') || '') ||
        /<meta\b[^>]*\bnoindex\b/i.test(head)) return 'noindex'
    const anchors = [...html.matchAll(/\sid=["']([^"']+)["']/gi)].map(match => match[1])
    if (path.endsWith('/dev')) {
      for (const id of ['dev-title', 'brief']) if (!anchors.includes(id)) return 'missing-' + id
      const choices = (html.match(/<input\b[^>]*>/gi) ?? [])
        .filter(input => /\sname=["']project["']/i.test(input))
        .map(input => input.match(/\svalue=["']([^"']+)["']/i)?.[1])
      for (const key of ['member', 'staff', 'sync', 'access', 'other']) {
        if (!choices.includes(key)) return 'missing-project-' + key
      }
    } else {
      const anchor = path.endsWith(guide) ? 'examples' : 'sandbox'
      if (!anchors.includes(anchor)) return 'missing-' + anchor
      const brief = localPath(path.startsWith('/sk/') ? 'sk' : 'en', '/dev#brief')
      const links = [...html.matchAll(/<a\b[^>]*\shref=["']([^"']+)["']/gi)]
      if (!links.some(([, href]) => href === brief || href === origin + brief)) return 'missing-brief-link'
    }
    return 'ok'
  } catch {
    return 'unreachable'
  }
}

export async function liveChecks(request = fetch) {
  const results = []
  for (let i = 0; i < releaseTargets.length; i += 2) {
    results.push(...await Promise.all(releaseTargets.slice(i, i + 2).map(async path => ({
      path, status: await inspect(path, request),
    }))))
  }
  return results
}
