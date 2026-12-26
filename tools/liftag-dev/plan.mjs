import { drafts, landingPage, locales, localPath, variants } from './campaigns.mjs'
import { marketReview } from './notices.mjs'
import { releaseTargets } from './signals.mjs'

// A missing feed is unknown. A supplied empty export means no matching rows.
const measures = {
  sales: ['won', 'qualified'],
  events: ['sent', 'starts', 'views'],
  queries: ['impressions', 'clicks'],
}

function totals(data, matches) {
  const values = {}
  for (const [source, fields] of Object.entries(measures)) {
    const rows = data[source]?.filter(matches)
    for (const field of fields) {
      values[field] = rows?.reduce((sum, row) => sum + row[field], 0) ?? null
      if (values[field] !== null && !Number.isSafeInteger(values[field])) throw new Error('Unsupported report total.')
    }
  }
  return values
}

// Rank using observed counts, never declare a winner or infer causality.
// Between channels for the same topic, prefer existing evidence on that channel.
const priority = ['won', 'qualified', 'sent', 'starts', 'impressions', 'clicks', 'views']
function compare(a, b) {
  for (const field of priority) {
    const delta = b[field] - a[field]
    if (delta) return delta
  }
  return 0
}

function searchAction(locale, queries) {
  const dev = localPath(locale, '/dev')
  if (!queries) return 'Connect Search Console or provide a dated query export to choose a search improvement.'
  const signal = queries.find(row => row.locale === locale)
  if (!signal) return `Check indexing for ${dev} and its guide and API page. The report has no recognized owner queries for this language.`
  const { variant, path, impressions, clicks, position } = signal
  const found = `${path} · ${variant} had ${impressions} reported impressions, ${clicks} clicks and average position ${position}.`
  const target = localPath(locale, landingPage(variant))
  if (path !== target) return `${found} Review the link to ${target} where owners would look for a custom solution.`
  if (position <= 7 && !clicks) return `${found} Check whether the title and first answer match this task before changing them.`
  return `${found} Check the existing page for an unanswered owner question. Add a worked example if needed.`
}

function nextStep(summary, remaining) {
  if (summary.starts >= 5 && summary.sent === 0) {
    return { pause: true, task: 'Check the tracking and test a submission against a fixture, including verification and the API response, before driving more traffic.' }
  }
  if (summary.views >= 20 && summary.starts === 0) {
    return { pause: true, task: 'Check tracking, then walk from the guide to the brief on mobile. Check whether the page answers the promise in the draft.' }
  }
  if (!remaining) {
    return { pause: true, task: 'Write a new EN/SK edition for the leading topic. Verify a fresh gym example against the proof page, then add a unique edition and test it. Keep prior receipts.' }
  }
  if (summary.sent && !summary.qualified) {
    return { pause: false, task: 'Check accepted briefs in the private inbox and qualify them before treating submission counts as business results.' }
  }
  return { pause: false, task: 'Review one draft for an owned channel. Confirm the proof and destination before approval. Use newsletters only for existing opt-in audiences.' }
}

// A next edition starts from an operating decision and a check the team can
// actually perform. The agent still has to verify it and write fresh copy.
const nextExamples = {
  decision: 'Give two suppliers the same membership freeze with a class already booked. Show which step, if any, still needs a custom rule.',
  member: 'Show how a member with a ten-visit pass can see whether a class is included before booking.',
  staff: 'Follow a last-minute substitute coach through a timetable change. Who can update the class and check which members still need a call?',
  sync: 'Trace an attendance update that arrives twice. Describe how to check for duplicates and how the front desk can spot an exception.',
  access: 'Map a lost connection at an automatic gate. Ask what the vendor supports and who can assist a member. Never claim a working gate integration.',
}

export function plan({ window, events = null, sales = null, queries = null, ai = null, checks = null, receipts = [] }) {
  // A partial check cannot authorize review, even when every supplied row passed.
  // Both languages share one release, including the read-only API examples.
  if (checks) {
    checks = releaseTargets.map(path => {
      const results = checks.filter(check => check.path === path)
      return results.length === 1 ? results[0] : { path, status: results.length ? 'duplicate-check' : 'missing-check' }
    })
  }
  const blocked = checks?.some(item => item.status !== 'ok')
  const data = { events, sales, queries, ai }
  const done = new Set(receipts.map(item => item.id))
  const library = drafts()
  const work = locales.map(locale => {
    const summary = totals(data, row => row.locale === locale)
    const topics = variants.map(variant => ({
      variant, ...totals(data, row => row.locale === locale && row.variant === variant),
    })).sort(compare)
    const queue = library.filter(draft => draft.locale === locale && !done.has(draft.id)).map(draft => ({
      ...draft,
      channelTotals: totals({ events, sales }, row => row.locale === locale && row.variant === draft.variant && row.channel === draft.channel),
    })).sort((a, b) => topics.findIndex(t => t.variant === a.variant) - topics.findIndex(t => t.variant === b.variant)
      || compare(a.channelTotals, b.channelTotals))
    const { task, pause } = blocked
      ? { pause: true, task: 'Hold both languages. Check the failed destinations above and repeat the live check before distribution.' }
      : nextStep(summary, queue.length)
    const status = pause ? 'hold' : !checks ? 'unchecked' : 'review'
    const next = queue[0]
    const theme = topics.find(t => t.variant === next?.variant) ?? topics[0]
    const lead = priority.find(field => theme[field] > 0)
    const rationale = lead
      ? `Highest priority signal for ${theme.variant} across channels in ${locale} · ${lead} ${theme[lead]}.`
      : 'No observed signal for the next topic. This is an editorial test.'
    const nextEdition = {
      variant: topics[0].variant,
      source: localPath(locale, landingPage(topics[0].variant)),
      assignment: nextExamples[topics[0].variant],
      check: 'Use a hypothetical example. Verify the proposed scope and vendor permissions. Keep sample data separate from real operations. Do not invent a customer, a fee or a result.',
    }
    const aiPages = ai?.filter(page => page.locale === locale) ?? null
    return { locale, status, task, rationale, search: searchAction(locale, queries), aiPages, summary, topics, nextEdition, queue }
  })
  return { ...window, checks, data, work }
}

function counts(values) {
  return ['impressions', 'clicks', 'views', 'starts', 'sent', 'qualified', 'won']
    .map(key => `${key} ${values[key] ?? 'n/a'}`).join(' · ')
}

export function review(report) {
  const failures = report.checks?.filter(check => check.status !== 'ok')
  const lines = [
    '# LIFTAG Dev campaign review', '',
    `${report.startDate} through ${report.endDate} · Pacific calendar dates. Generated ${report.generatedAt}.`, '',
    'Drafts only. This workflow sends nothing. Confirm approval for each channel before publishing.', '',
    'Search figures cover matched page/query rows. Analytics counts are events. Qualified and won totals come only from the private sales export. Missing sources appear as n/a.', '',
    ...(!report.checks ? ['**Hold distribution.** Live pages unchecked. Run with `--live` before using links.']
      : failures.length ? ['**Hold distribution until these checks pass.**', '', ...failures.map(x => `- ${x.path} · ${x.status}`)]
      : ['Both languages, project choices, brief links and read-only sandbox examples checked.']),
  ]
  lines.push(...marketReview(report.market))
  if (report.owners) {
    const rows = report.owners.accounts
    const stale = rows.filter(row => row.action === 'recheck').length
    lines.push('', '## Gym owner research', '',
      `${rows.length} operator hypotheses · ${stale} due for a source check. See desk.html for evidence and discovery questions. These are separate from inbound leads.`)
  }
  for (const item of report.work) {
    const next = item.queue[0]
    lines.push('', `## ${item.locale.toUpperCase()} · ${item.status}`, '', counts(item.summary), '',
      item.task, '', item.search, '')
    if (item.aiPages?.length) {
      lines.push('Google AI Overviews and AI Mode, shown separately from web search', '',
        ...item.aiPages.map(row => `- ${row.path} · ${row.impressions} impressions · ${row.clicks} clicks`))
    } else {
      lines.push(item.aiPages ? 'Google generative search returned no matching page rows.' : 'Google generative search data unavailable.')
    }
    lines.push('', item.rationale)
    if (!next) {
      lines.push('', item.nextEdition.assignment, '', item.nextEdition.check)
      continue
    }
    lines.push('', `### ${next.id}`, '', `[Check the proof](${next.proof}) · ${item.queue.length} drafts remain.`,
      '', `Matching artwork in \`${next.artwork}\` (generate with \`pnpm dev:creative --workspace <path>\`).`,
      '', ...(next.subject ? [`**${next.subject}**`, ''] : []), next.text)
  }
  lines.push('', 'See handoff.json for the full queue and channel breakdown. Record confirmed use or retirement by draft ID. Preserve the private receipt file.', '')
  return lines.join('\n')
}
