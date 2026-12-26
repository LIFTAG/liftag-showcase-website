// Public, organization-level research only. Never fetch an account URL from a
// file, infer an email address, or turn a possible introduction into an enquiry.
import { lstatSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { variants } from './campaigns.mjs'

const keys = ['operator', 'source', 'checked', 'route', 'variant', 'observation', 'question']
const routes = ['proposal-page', 'introduction', 'skip']
const text = (value, max) => typeof value === 'string' && value.trim().length > 0 && value.length <= max &&
  !/[@<>\p{C}]|https?:|\d{7}/iu.test(value)

function evidence(value) {
  if (typeof value !== 'string' || value.length > 300 || !/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}\/[a-z0-9/_.-]*$/i.test(value)) throw new Error()
  const url = new URL(value)
  if (url.href !== value || !url.hostname.includes('.')) throw new Error()
  return url.hostname.replace(/^www\./, '')
}

export function ownerResearch(workspace, now = new Date()) {
  try {
    const path = join(workspace, 'owners.json')
    const stat = lstatSync(path)
    if (!stat.isFile() || stat.size > 200_000) throw new Error()
    const rows = JSON.parse(readFileSync(path, 'utf8'))
    if (!Array.isArray(rows) || rows.length > 100) throw new Error()
    const asOf = now.toISOString().slice(0, 10)
    const seen = new Set()
    const accounts = []
    for (const row of rows) {
      if (!row || Object.keys(row).length !== keys.length || !keys.every(key => Object.hasOwn(row, key))) throw new Error()
      const host = evidence(row.source)
      if (seen.has(host) || !routes.includes(row.route) || !variants.includes(row.variant) ||
          !text(row.operator, 65) || !text(row.observation, 340) || !text(row.question, 320) ||
          !/^\d{4}-\d\d-\d\d$/.test(row.checked) || new Date(row.checked).toISOString().slice(0, 10) !== row.checked ||
          row.checked > asOf) throw new Error()
      seen.add(host)
      if (row.route === 'skip') continue
      const reviewOn = new Date(Date.parse(row.checked) + 30 * 86_400_000).toISOString().slice(0, 10)
      const action = reviewOn <= asOf ? 'recheck' : row.route
      accounts.push({ ...row, reviewOn, action })
    }
    const order = ['recheck', 'proposal-page', 'introduction']
    accounts.sort((a, b) => order.indexOf(a.action) - order.indexOf(b.action) || a.reviewOn.localeCompare(b.reviewOn))
    return { asOf, accounts }
  } catch {
    throw new Error('Review owners.json in the private workspace. Check the research fields, dates, source links and duplicate operators.')
  }
}

export const actionLabels = {
  recheck: 'Recheck the source before use',
  'proposal-page': 'Verify the invitation and review a proposal',
  introduction: 'Seek a permitted introduction',
}
