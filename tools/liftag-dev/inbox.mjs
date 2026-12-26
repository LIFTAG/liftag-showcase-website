import { createHmac, randomBytes } from 'node:crypto'
import { closeSync, lstatSync, mkdirSync, openSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { parseArgs } from 'node:util'
import { channels, locales, variants } from './campaigns.mjs'
import { dateWindow } from './signals.mjs'
import { workspacePath } from './workspace.mjs'

const subject = 'LIFTAG Dev project enquiry'
const next = {
  new: ['replied', 'closed', 'optout'],
  replied: ['qualified', 'closed', 'optout'],
  qualified: ['won', 'closed', 'optout'],
  won: ['optout'],
  closed: ['optout'],
  optout: [],
}
const questions = {
  en: {
    member: 'What should a member be able to do first in your app? How do they do it today, and where does your team step in?',
    staff: 'Which task takes the most time at reception? Who needs to view, change or approve it, and which tools should stay?',
    sync: 'Which two systems should exchange data? What change should pass between them, and does your provider offer API access or a test account? Please leave out credentials.',
    access: 'Which reader and gate controller are you considering? What membership rule should apply at the entrance? We’ll check compatibility and permissions with the supplier before proposing a connection. Please leave out credentials and live QR codes.',
    other: 'Could you walk us through one task from a typical shift? Who handles it, which tools do they use, and what would a better result look like?',
  },
  sk: {
    member: 'Čo by mal člen zvládnuť v aplikácii ako prvé? Ako to robí dnes a kedy potrebuje pomoc personálu?',
    staff: 'Ktorá úloha zaberá na recepcii najviac času? Kto ju potrebuje vidieť, upraviť či schváliť a ktoré nástroje si chcete ponechať?',
    sync: 'Ktoré dva systémy chcete prepojiť? Aká zmena sa má medzi nimi preniesť a ponúka dodávateľ prístup k API alebo skúšobné prostredie? Prihlasovacie údaje neposielajte.',
    access: 'Aký model čítačky a riadiacej jednotky bránky zvažujete? Aké pravidlo členstva má platiť pri vstupe? Pred návrhom prepojenia preveríme kompatibilitu a oprávnenia u dodávateľa. Prihlasovacie údaje ani platné QR kódy neposielajte.',
    other: 'Mohli by ste nám opísať jednu úlohu z bežnej zmeny? Kto ju rieši, aké nástroje používa a čo by sa malo zlepšiť?',
  },
}

class InboxError extends Error {}
const invalid = 'Unrecognized enquiry. Check the original plain-text contact body and received date in the private inbox.'
const broken = 'Invalid private state. Stop and recover the original .inbox directory before importing more enquiries.'
const usage = 'Use intake --received YYYY-MM-DD, stage ID replied|qualified|won|closed|optout, or sales. Each requires --workspace ABSOLUTE_PATH.'

function check(condition, message = invalid) {
  if (!condition) throw new InboxError(message)
}

function today() {
  return new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Los_Angeles' })
}

function validDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
}

function validLabels({ locale, channel, variant, project, locations }) {
  return locales.includes(locale) && typeof project === 'string' && Object.hasOwn(questions.en, project) &&
    ['1', '2-5', '6+', 'unsure'].includes(locations) &&
    ((channel === 'unattributed' && variant === 'none') || (channels.includes(channel) && variants.includes(variant)))
}

// Accept the API's text/plain body, never raw email headers, forwarded mail or
// arbitrary messages containing the subject. Everything after Brief is opaque.
async function intake(received) {
  check(validDate(received) && received <= today())
  const chunks = []
  let bytes = 0
  for await (const chunk of process.stdin) {
    bytes += chunk.length
    check(bytes <= 24_000)
    chunks.push(chunk)
  }
  const body = new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks)).replaceAll('\r\n', '\n').trimEnd()
  check(!/[\r\0]/.test(body))
  const lines = body.split('\n')
  const field = (index, label, max) => {
    const line = lines[index]
    check(line?.startsWith(label + ': '))
    const value = line.slice(label.length + 2).trim()
    check(value && value.length <= max)
    return value
  }
  check(lines[0] === 'Liftag website contact submission' && lines[1] === '' &&
    lines[4] === 'Subject: ' + subject && lines[5] === '' && lines[6] === 'Message:' &&
    lines[7] === subject && lines[14] === '' && lines[15] === 'Brief:')
  field(2, 'Name', 120)
  const address = field(3, 'Reply email', 254).toLowerCase()
  check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address))
  const labels = {
    locale: field(8, 'Language', 2), channel: field(9, 'Channel', 12), variant: field(10, 'Variant', 8),
    project: field(11, 'Project', 6), locations: field(12, 'Locations', 6),
  }
  const gym = field(13, 'Gym', 160)
  const brief = lines.slice(16).join('\n').trim()
  check(validLabels(labels) && brief.length >= 10 && brief.length <= 3000)
  return { received, address, labels, gym, brief }
}

function firstDraft({ locale, project, locations }) {
  const question = questions[locale][project]
  const multiple = locations === '2-5' || locations === '6+'
  if (locale === 'sk') {
    const pilot = multiple ? ' V ktorej pobočke by ste si to chceli vyskúšať ako prvé?' : ''
    return `Dobrý deň,\n\nďakujeme, že ste sa obrátili na LIFTAG Dev.\n\n${question}${pilot}\n\nStačí jeden príklad bez osobných údajov členov. Pomôže nám navrhnúť prvý krok.\n\nTím LIFTAG Dev`
  }
  const pilot = multiple ? ' Which location would you try this in first?' : ''
  return `Hello,\n\nThanks for getting in touch with LIFTAG Dev.\n\n${question}${pilot}\n\nOne example without member details will help us suggest a first step.\n\nThe LIFTAG Dev team`
}

function receive(state, input) {
  // Count one opportunity per reply address. The original source and date stay
  // fixed even when a new campaign brings the same person back.
  const digest = values => createHmac('sha256', state.key).update(JSON.stringify(values)).digest('hex').slice(0, 32)
  const id = digest([input.address])
  const fingerprint = digest([input.address, input.gym, input.labels.project, input.labels.locations, input.brief])
  const lead = state.leads.find(item => item.id === id)
  if (lead) {
    const stage = lead.history.at(-1).stage
    const result = ['closed', 'won', 'optout'].includes(stage) ? 'suppressed'
      : lead.fingerprint === fingerprint ? 'duplicate' : 'review-existing-thread'
    return { id, stage, result }
  }
  const { received, labels } = input
  state.leads.push({ id, fingerprint, ...labels, history: [{ stage: 'new', date: received }] })
  return { id, stage: 'new', result: 'review-draft', project: labels.project, draft: firstDraft(labels) }
}

function mark(state, id, stage) {
  const lead = state.leads.find(item => item.id === id)
  check(lead, 'Unknown enquiry ID. Check the workspace and original thread.')
  const current = lead.history.at(-1).stage
  if (current !== stage) {
    check(next[current].includes(stage), 'Stage change refused. Check the current stage and permitted transitions.')
    lead.history.push({ stage, date: today() })
  }
  return { id, stage }
}

function sales(state) {
  const { startDate, endDate } = dateWindow()
  const groups = new Map()
  for (const { locale, channel, variant, history } of state.leads) {
    if (history[0].date < startDate || history[0].date > endDate) continue
    const key = [locale, channel, variant].join('/')
    const row = groups.get(key) ?? { locale, channel, variant, qualified: 0, won: 0 }
    if (history.some(item => item.stage === 'qualified')) row.qualified++
    if (history.some(item => item.stage === 'won')) row.won++
    groups.set(key, row)
  }
  return { startDate, endDate, rows: [...groups.values()] }
}

function validLead(lead) {
  const hex = value => typeof value === 'string' && /^[a-f0-9]{32}$/.test(value)
  return hex(lead.id) && hex(lead.fingerprint) && validLabels(lead) &&
    Array.isArray(lead.history) && lead.history.length && lead.history.every(({ stage, date }, index, list) =>
      validDate(date) && (index === 0 ? stage === 'new' :
        date >= list[index - 1].date && next[list[index - 1].stage].includes(stage)))
}

function run(workspace, action, id, stage, input) {
  const dir = join(workspacePath(workspace), '.inbox')
  const status = lstatSync(dir, { throwIfNoEntry: false })
  if (!status) {
    check(action === 'intake', 'No inbox here. Check the workspace before reporting sales or updating a stage.')
    mkdirSync(dir, { mode: 0o700 })
  } else check(status.isDirectory(), broken)

  const path = join(dir, 'state.json')
  const lock = join(dir, 'write.lock')
  const descriptor = openSync(lock, 'wx', 0o600)
  try {
    if (status) check(lstatSync(path, { throwIfNoEntry: false })?.isFile(), broken)
    const saved = status ? readFileSync(path, 'utf8') : null
    const state = saved !== null ? JSON.parse(saved) :
      { version: 1, key: randomBytes(32).toString('hex'), leads: [] }
    check(state.version === 1 && typeof state.key === 'string' && /^[a-f0-9]{64}$/.test(state.key) && Array.isArray(state.leads) &&
      state.leads.every(validLead) && new Set(state.leads.map(lead => lead.id)).size === state.leads.length, broken)
    if (action === 'sales') return sales(state)
    const output = action === 'intake' ? receive(state, input) : mark(state, id, stage)
    const updated = JSON.stringify(state)
    if (updated === saved) return output
    const temp = path + '.tmp'
    writeFileSync(temp, updated, { flag: 'wx', mode: 0o600, flush: true })
    renameSync(temp, path)
    return output
  } finally {
    closeSync(descriptor)
    unlinkSync(lock)
  }
}

try {
  const { values, positionals } = parseArgs({
    allowPositionals: true, options: { workspace: { type: 'string' }, received: { type: 'string' } },
  })
  const [action, id, stage] = positionals
  check(values.workspace && ['intake', 'sales', 'stage'].includes(action) &&
    positionals.length === (action === 'stage' ? 3 : 1) && (action === 'intake') === Boolean(values.received), usage)
  const input = action === 'intake' ? await intake(values.received) : undefined
  console.log(JSON.stringify(run(values.workspace, action, id, stage, input)))
} catch (error) {
  // Never echo raw parser exceptions, arguments or customer-supplied values.
  console.error(error instanceof InboxError ? error.message :
    'Inbox stopped. Check UTF-8 input, arguments, private workspace, lock and state files.')
  process.exitCode = 1
}
