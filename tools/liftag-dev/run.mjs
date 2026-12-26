import { execFileSync } from 'node:child_process'
import { closeSync, lstatSync, mkdirSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseArgs } from 'node:util'
import { archivedIds, drafts } from './campaigns.mjs'
import { researchNotices } from './notices.mjs'
import { ownerResearch } from './owners.mjs'
import { desk } from './desk.mjs'
import { plan, review } from './plan.mjs'
import { dateWindow, liveChecks, searchConsole, validateInput } from './signals.mjs'
import { workspacePath } from './workspace.mjs'

const usage = `pnpm dev:reach --workspace ABSOLUTE_PATH [--live] [--search-console | --queries FILE --ai FILE]
  [--events FILE] [--inbox | --sales FILE] [--used ID | --retire ID] [--opportunities] [--owners]

Creates a private campaign review. No sending, scheduling or posting.
--live checks both languages and the public API sandbox. --search-console reads the LIFTAG property.
--opportunities searches public EU software tenders for leisure operators.
--owners reviews public organization research from the workspace's owners.json.
--inbox reads an aggregate from the private inbox in the same workspace.
Use - for one input on stdin. --window prints the expected date range.
--used records a confirmed external publication. --retire drops a draft.
See docs/liftag-dev-growth.md for the reporting contract.`

const string = { type: 'string' }
const flag = { type: 'boolean' }
const window = dateWindow()

function options() {
  try {
    const { values } = parseArgs({ options: {
      help: flag, window: flag, workspace: string, live: flag, 'search-console': flag, opportunities: flag, owners: flag,
      queries: string, ai: string, events: string, sales: string, inbox: flag, used: string, retire: string,
    } })
    if ((values.sales && values.inbox) || ((values.queries || values.ai) && values['search-console']) ||
        (values.used && values.retire) || Object.values(values).filter(v => v === '-').length > 1 ||
        Object.values(values).includes('')) throw new Error()
    const id = values.used || values.retire
    if (id && !drafts().some(item => item.id === id)) throw new Error()
    return values
  } catch {
    throw new Error(usage)
  }
}

function load(kind, path, workspace) {
  let value
  try {
    const source = path ? readFileSync(path === '-' ? 0 : path) :
      execFileSync(process.execPath, [fileURLToPath(new URL('./inbox.mjs', import.meta.url)), 'sales', '--workspace', workspace],
        { windowsHide: true, timeout: 15_000, stdio: ['ignore', 'pipe', 'pipe'] })
    value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(source))
  } catch {
    throw new Error(path ? `Check the ${kind} UTF-8 JSON input.` :
      'No usable inbox export. Check the same workspace with inbox.mjs sales.')
  }
  return validateInput(kind, value, window)
}

function write(path, content) {
  const temp = path + '.tmp'
  writeFileSync(temp, typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n',
    { flag: 'wx', mode: 0o600, flush: true })
  renameSync(temp, path)
}

function updateReceipts(path, existing, opts) {
  const failure = 'Invalid draft receipts. Restore the private receipt file before continuing.'
  const ids = new Set([...archivedIds, ...drafts().map(item => item.id)])
  const receipts = existing ? JSON.parse(readFileSync(path, 'utf8')) : []
  if (!Array.isArray(receipts) || !receipts.every(r => ids.has(r.id) &&
      ['used', 'retired'].includes(r.status) && new Date(r.at).toISOString() === r.at && Object.keys(r).length === 3) ||
      new Set(receipts.map(r => r.id)).size !== receipts.length) throw new Error(failure)
  const id = opts.used || opts.retire
  const status = opts.used ? 'used' : 'retired'
  const previous = receipts.find(r => r.id === id)
  if (id && (!ids.has(id) || (previous && previous.status !== status))) {
    throw new Error('Unknown draft or conflicting receipt. Check the queue before recording a decision.')
  }
  if (id && !previous) receipts.push({ id, status, at: new Date().toISOString() })
  if (!existing || (id && !previous)) write(path, receipts)
  return receipts
}

function save(workspace, opts, observation) {
  const dir = join(workspace, '.reach')
  const existing = lstatSync(dir, { throwIfNoEntry: false })
  if (!existing) mkdirSync(dir, { mode: 0o700 })
  else if (!existing.isDirectory()) throw new Error('Use a regular .reach directory.')
  const lock = join(dir, 'write.lock')
  const descriptor = openSync(lock, 'wx', 0o600)
  try {
    const file = join(dir, 'receipts.json')
    if (existing && !lstatSync(file, { throwIfNoEntry: false })?.isFile()) {
      throw new Error('Missing receipt file. Restore it before using this workspace.')
    }
    const receipts = updateReceipts(file, existing, opts)
    const report = { version: 1, generatedAt: new Date().toISOString(), market: observation.market,
      owners: observation.owners, ...plan({ window, receipts, ...observation }) }
    for (const [kind, rows] of Object.entries(report.data)) {
      if (rows) write(join(dir, `${window.endDate}-${kind}.json`), { ...window, rows })
    }
    write(join(dir, 'handoff.json'), report)
    write(join(dir, 'review.md'), review(report))
    write(join(dir, 'desk.html'), desk(report, workspace))
    return report
  } finally {
    closeSync(descriptor)
    unlinkSync(lock)
  }
}

async function run() {
  const opts = options()
  if (opts.help) return console.log(usage)
  if (opts.window) return console.log(JSON.stringify(window))
  const workspace = workspacePath(opts.workspace)
  const owners = opts.owners ? ownerResearch(workspace) : null
  const events = opts.events ? load('events', opts.events) : null
  const sales = opts.inbox || opts.sales ? load('sales', opts.sales, workspace) : null
  const queries = opts['search-console'] ? await searchConsole(window) : opts.queries ? load('queries', opts.queries) : null
  let ai = opts.ai ? load('ai', opts.ai) : null
  if (opts['search-console']) {
    try { ai = await searchConsole(window, process.env, fetch, true) }
    catch { console.warn('Google generative search data unavailable. Keeping the separate web report.') }
  }
  const checks = opts.live ? await liveChecks() : null
  const market = opts.opportunities ? await researchNotices() : null
  const report = save(workspace, opts, { events, sales, queries, ai, checks, market, owners })
  if (owners) console.log(`Public operator research · ${owners.accounts.length} for review`)
  if (market) console.log(market.status === 'checked' ? `TED research candidates · ${market.candidates.length}` : 'TED search incomplete. Retry before using notice data.')
  console.log(`Private drafts only. See ${join(workspace, '.reach', 'desk.html')}`)
  for (const item of report.work) console.log(`${item.locale} ${item.status} · ${item.queue[0]?.id || 'library exhausted'}`)
  if (report.work.some(item => item.status === 'hold')) process.exitCode = 2
}

try {
  await run()
} catch (error) {
  // Do not echo parser excerpts, filenames, subprocess output or HTTP bodies.
  console.error(error.constructor === Error && !error.code ? error.message :
    'Campaign run stopped. Check input, connectivity and the private workspace, lock and receipt files.')
  process.exitCode = 1
}
