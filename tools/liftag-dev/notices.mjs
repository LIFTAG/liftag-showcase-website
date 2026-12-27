// Read-only EU Tenders Electronic Daily search. Search hits are research prompts,
// never qualified enquiries, permission to make contact or proof of eligibility.
const endpoint = 'https://api.ted.europa.eu/v3/notices/search'
const fields = [
  'publication-number', 'procedure-identifier', 'publication-date', 'buyer-country',
  'notice-type', 'title-proc', 'description-proc', 'title-lot', 'description-lot',
  'deadline-receipt-tender-date-lot', 'deadline-receipt-request-date-lot',
]
const noticeTypes = ['cn-standard', 'cn-social', 'cn-desg']
const terms = [
  'gym', 'fitness', 'leisure management', 'leisure centre', 'leisure facilities',
  'sports facilities', 'sports facility', 'sport facilities', 'sports centre',
  'sports hall', 'sports booking', 'sports clubs', 'sports management', 'swimming pool',
  'recreation management', 'gym membership', 'sportovišť', 'športovísk', 'sportovní',
  'športové', 'koupališť', 'rezervačný systém', 'rezervační systém', 'sportaccommodaties',
  'reserveringssysteem', 'Sportstätten', 'Sportanlagen', 'Bäder', 'sportowych', 'karnetów',
  'basenów', 'installations sportives', 'centres sportifs', 'salles de sport', 'piscines',
  'instalaciones deportivas', 'impianti sportivi', 'idrottsanläggningar',
]

function search(since) {
  // 48 and 72 cover software packages and IT services. Full text alone also
  // returns construction, pool cleaning and other contracts outside our remit.
  return [
    '(main-classification-proc = 48* OR main-classification-proc = 72*)',
    'PD >= ' + since.replaceAll('-', ''),
    '(' + noticeTypes.map(t => 'notice-type = ' + t).join(' OR ') + ')',
    '(' + terms.map(t => 'FT ~ "' + t + '"').join(' OR ') + ')',
  ].join(' AND ')
}

const venue = /\b(?:gym(?:s|nasium)?|fitness|leisure (?:cent|manag|facilit)|recreation (?:cent|manag)|sports? (?:facilit|cent|club|hall|booking|management)|swimming pool|sport(?:accomm|facil|zalen|centr|statt|anlag|hallen|ovist|ovisk|ow)|fitnescentr|posilovn|koupalist|plavar[eň]|zwembad|schwimmbad|piscin|idrottsanlagg|installations? sportive|instalaciones deportivas|impianti sportivi|centres? sportifs?|salles? de sport)/
const signals = {
  booking: /reserv|rezerv|booking|buchung|boka|prenota|schedule|rozvrh/,
  member: /membership|member app|member portal|portal|portaal|portail|mitglie|clenstv|abonnem|karnet|klantbeheer|inschrijv/,
  reporting: /reporting|rapport|dashboard|attendance|analyse|analyz|vykaz|dochadzk|dochazk|evidenc/,
  integration: /\bapi\b|integrac|integrat|koppeling|schnittstelle|prepojen|propojen|data exchange/,
  access: /turnstile|turniket|access control|entry gate|qr entry|kontrol[ay] vstup|vstupn\w* (system|brank)|zutrittskontroll|toegangscontrole/,
}
const iso = date => date.toISOString().slice(0, 10)
function date(value) {
  const match = typeof value === 'string' && value.match(/^(\d{4}-\d\d-\d\d)(?:Z|[+-]\d\d:\d\d)?$/)
  if (match && Number.isFinite(Date.parse(match[1])) && iso(new Date(match[1])) === match[1]) return match[1]
}

function classify(notice) {
  // Use only procurement text for matching. A buyer named "Ministry of Sport"
  // can be buying office software. Never pass raw HTML, contacts or instructions
  // from a notice into Markdown, the JSON handoff or another model's context.
  const text = ['title-proc', 'description-proc', 'title-lot', 'description-lot']
    .flatMap(key => Object.values(notice[key] ?? {}).flat())
    .filter(value => typeof value === 'string').join(' ').normalize('NFD')
    .replace(/\p{M}/gu, '').toLowerCase()
  if (!venue.test(text)) return []
  return Object.keys(signals).filter(key => signals[key].test(text))
}

export function screenNotices(rows, asOf) {
  const latest = new Map()
  for (const row of rows) {
    const id = row['publication-number']
    const published = date(row['publication-date'])
    if (!published || published > asOf || typeof id !== 'string' || !/^\d{1,8}-\d{4}$/.test(id)) continue
    const key = row['procedure-identifier'] || id
    const previous = latest.get(key)
    // Select the latest matching publication before looking at deadlines so an
    // updated procedure cannot fall back to an older, apparently open version.
    if (!previous || previous.published < published ||
        (previous.published === published && parseInt(previous.id, 10) < parseInt(id, 10))) {
      latest.set(key, { id, published, row })
    }
  }
  const candidates = []
  for (const { id, published, row } of latest.values()) {
    if (!noticeTypes.includes(row['notice-type'])) continue
    const deadlines = [row['deadline-receipt-request-date-lot'], row['deadline-receipt-tender-date-lot']]
      .flat().map(date).filter(Boolean).sort()
    // Ambiguous lots or a possible earlier qualification deadline need manual
    // review. Never advertise a same-day, undated or partly closed procedure.
    if (!deadlines.length || deadlines[0] <= asOf) continue
    const topics = classify(row)
    if (!topics.length) continue
    const country = row['buyer-country']?.[0]
    candidates.push({
      id, published, deadline: deadlines[0], country: typeof country === 'string' && /^[A-Z]{3}$/.test(country) ? country : 'unknown',
      topics, source: `https://ted.europa.eu/en/notice/-/detail/${id}`,
    })
  }
  return candidates.sort((a, b) => a.deadline.localeCompare(b.deadline) || a.id.localeCompare(b.id))
}

export async function researchNotices(now = new Date(), request = fetch) {
  const asOf = iso(now)
  const since = iso(new Date(now.getTime() - 89 * 86_400_000))
  const rows = []
  const limit = 100
  const base = { source: 'TED', since, asOf }
  try {
    let count
    for (let page = 1; page <= 5; page++) {
      const response = await request(endpoint, {
        method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20_000),
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: search(since), fields, scope: 'ACTIVE', limit, page }),
      })
      if (!response.ok) break
      const result = await response.json()
      count ??= result.totalNoticeCount
      if (result.timedOut || !Array.isArray(result.notices) || !Number.isSafeInteger(count) ||
          count < 0 || count !== result.totalNoticeCount || result.notices.length !== Math.min(limit, count - rows.length)) break
      rows.push(...result.notices)
      if (rows.length === count && new Set(rows.map(n => n['publication-number'])).size === count) {
        return { ...base, status: 'checked', examined: count, candidates: screenNotices(rows, asOf) }
      }
    }
  } catch { /* Do not persist a remote error body or a partial list of revisions. */ }
  return { ...base, status: 'incomplete', examined: null, candidates: null }
}

export function marketReview(market) {
  if (!market) return []
  const lines = ['', '## Public buying signals', '', `TED · ${market.since} to ${market.asOf} UTC.${market.status === 'checked' ? ' Screened ' + market.examined + ' notices.' : ''}`]
  if (market.status !== 'checked') return [...lines, 'Search incomplete. Retry before using notice data.']
  if (!market.candidates.length) return [...lines, 'No matching future deadlines in this search. Other sources may have opportunities.']
  lines.push('', 'Research only. Check the original portal for corrections, lot and qualification deadlines, language, relevant references and partner eligibility before deciding whether to bid.', '')
  for (const candidate of market.candidates) {
    lines.push(`- [${candidate.id}](${candidate.source}) · ${candidate.country} · earliest listed date ${candidate.deadline} · ${candidate.topics.join(', ')}`)
  }
  return lines
}
