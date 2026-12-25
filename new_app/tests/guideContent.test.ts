import assert from 'node:assert/strict'
import { access, readdir, readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { TOOLS } from '../content/tools/index.ts'
import { TRAINING_EXERCISES } from '../content/training/exercises.ts'
import { guideCard, guideOgCard, machineMainData, machinePartData, planIndexData, planPageData } from '../utils/guideData.ts'
import { localize } from '../utils/localize.ts'
import { MACHINE_GUIDE, MACHINE_GUIDE_PATH, MACHINE_PARTS, machinePartPath } from '../utils/machineGuide.ts'
import { exercisePhoto } from '../utils/slotView.ts'
import { STATIC_PAGES } from '../utils/staticPages.ts'
import { TOOL_COPY, toolPageData, type ToolSlug } from '../utils/toolData.ts'
import { formatRest, formatSets } from '../utils/trainingFormat.ts'
import { WORKOUT_PLANS, WORKOUT_PLANS_PATH, workoutPlanPath } from '../utils/workoutPlans.ts'

const LOCALES = ['en', 'sk'] as const
const publicFile = (path: string) => access(new URL(`../public${path}`, import.meta.url))
const staticPaths = STATIC_PAGES.map(page => page.path)
const tags = (html: string) => [...html.matchAll(/<(h2|h3|table|tr|th|td|ul|ol|li|p)\b/g)].map(match => match[1])
const links = (html: string) => [...html.matchAll(/href="([^"]+)"/g)].map(match => match[1]!)

/** Every `{ en, sk }` pair in the data, with the path that leads to it. */
function pairs(value: unknown, path = ''): { path: string, en: unknown, sk: unknown }[] {
  if (value === null || typeof value !== 'object') return []
  if ('en' in value && 'sk' in value) return [{ path, en: value.en, sk: value.sk }]
  return Object.entries(value).flatMap(([key, item]) => pairs(item, `${path}.${key}`))
}

test('machine guide lists each machine once and every photo exists in both sizes', async () => {
  const slugs = MACHINE_GUIDE.map(machine => machine.slug)
  assert.equal(new Set(slugs).size, slugs.length)
  for (const machine of MACHINE_GUIDE) {
    for (const width of [480, 960]) await publicFile(`/assets/gym-machines/${machine.slug}-${width}.webp`)
    for (const locale of LOCALES) {
      assert.ok(machine.name[locale] && machine.spot[locale] && machine.mistake[locale], machine.slug)
      assert.ok(machine.setup[locale].length >= 3, `${machine.slug}: setup steps`)
    }
    assert.equal(machine.setup.en.length, machine.setup.sk.length, machine.slug)
  }
  for (const slug of Object.keys(TRAINING_EXERCISES)) await publicFile(exercisePhoto(slug))
})

test('plans, machine pages and tools say the same in English and Slovak', () => {
  for (const [name, data] of Object.entries({ machines: MACHINE_GUIDE, plans: WORKOUT_PLANS, tools: TOOL_COPY, cards: TOOLS })) {
    for (const { path, en, sk } of pairs(data)) {
      assert.equal(Array.isArray(en), Array.isArray(sk), `${name}${path}`)
      if (Array.isArray(en) && Array.isArray(sk)) {
        if (!path.endsWith('alsoCalled')) assert.equal(sk.length, en.length, `${name}${path}`)
        continue
      }
      assert.ok(typeof en === 'string' && en.trim(), `${name}${path}: empty English`)
      assert.ok(typeof sk === 'string' && sk.trim(), `${name}${path}: empty Slovak`)
      assert.deepEqual(tags(sk), tags(en), `${name}${path}: different structure`)
      assert.deepEqual(links(sk).sort(), links(en).sort(), `${name}${path}: different links`)
      if (en.split(/\s+/).length >= 12) assert.notEqual(sk, en, `${name}${path}: untranslated`)
    }
  }
})

test('internal links in guide copy lead to pages that exist', async () => {
  const known = new Set(staticPaths)
  const machineSlugs = new Set(MACHINE_GUIDE.map(machine => machine.slug))
  const check = (path: string, where: string) => {
    if (!path.startsWith('/')) return
    const [, kind, slug] = path.split('/')
    if (kind === 'machines' && slug) return assert.ok(machineSlugs.has(slug), `${where}: ${path}`)
    if (kind === 'exercises' && slug) return
    if (['exercises', 'machines', 'muscles'].includes(kind!)) return
    assert.ok(known.has(path.replace(/#.*$/, '')), `${where}: ${path}`)
  }
  for (const plan of WORKOUT_PLANS) {
    for (const path of plan.related) check(path, plan.slug)
    for (const section of plan.sections) for (const path of links(section.html.en)) check(path, plan.slug)
  }
  for (const [name, tool] of Object.entries(TOOL_COPY)) {
    for (const path of tool.related) check(path, name)
    for (const section of tool.sections) for (const path of links(section.html.en)) check(path, name)
  }
  for (const file of (await readdir(new URL('../content/journal/', import.meta.url))).filter(name => name.endsWith('.ts'))) {
    const { en } = await import(new URL(`../content/journal/${file}`, import.meta.url).href)
    if (en?.body) for (const path of links(en.body)) if (/^\/(?:tools|workout-plans|gym-machine-names|journal)\b/.test(path)) check(path, file)
  }
})

test('every guide page is in the sitemap, has a share card and renders its data', async () => {
  const paths = [
    MACHINE_GUIDE_PATH, ...MACHINE_PARTS.map(machinePartPath),
    WORKOUT_PLANS_PATH, ...WORKOUT_PLANS.map(plan => workoutPlanPath(plan.slug)),
    '/tools', ...Object.keys(TOOL_COPY).map(slug => `/tools/${slug}`),
  ]
  for (const path of paths) {
    assert.ok(staticPaths.includes(path), `${path} is missing from STATIC_PAGES`)
    for (const locale of LOCALES) assert.ok(guideOgCard(path, locale)?.title, path)
  }
  assert.equal(guideOgCard('/pricing', 'en'), null)
  assert.throws(() => guideCard('/nowhere', 'en'))
  for (const locale of LOCALES) {
    assert.equal(machineMainData(locale).count, MACHINE_GUIDE.length)
    for (const part of MACHINE_PARTS) assert.ok(machinePartData(part, locale)!.machines.length)
    for (const plan of planIndexData(locale)) {
      const page = planPageData(plan.slug, locale)!
      assert.equal(page.schedule.length, 7, plan.slug)
      await publicFile(`/downloads/${plan.slug}-${locale}.pdf`)
    }
    for (const tool of Object.keys(TOOL_COPY) as ToolSlug[]) assert.ok(toolPageData(tool, locale).related.length)
    for (const file of [`gym-machine-names-${locale}.pdf`, `workout-log-${locale}.pdf`, `workout-log-${locale}.xlsx`, `workout-log-${locale}.webp`]) await publicFile(`/downloads/${file}`)
  }
  assert.equal(machinePartData('nose', 'en'), null)
  assert.equal(planPageData('../secrets', 'en'), null)
})

test('search titles and descriptions fit and are unique', async () => {
  const pages = [
    ...WORKOUT_PLANS.map(plan => ({ name: plan.slug, ...plan })),
    ...Object.entries(TOOL_COPY).map(([name, tool]) => ({ name, ...tool })),
  ]
  for (const locale of LOCALES) {
    for (const page of pages) {
      assert.ok(page.seoTitle[locale].length <= 65, `${page.name} ${locale}: title is ${page.seoTitle[locale].length}`)
      const length = page.description[locale].length
      assert.ok(length >= 110 && length <= 160, `${page.name} ${locale}: description is ${length}`)
    }
    for (const field of ['seoTitle', 'description', 'h1'] as const) {
      const values = pages.map(page => page[field][locale])
      assert.equal(new Set(values).size, values.length, `${field} ${locale}`)
    }
  }
  const css = await readFile(new URL('../components/guide/GuideShell.vue', import.meta.url), 'utf8')
  assert.match(css, /<h1>\{\{ title \}\}<\/h1>/)
})

test('formats doses, rests and localized data', () => {
  assert.equal(formatSets({ sets: 3, reps: [8, 12] }, 'en'), '3 × 8–12')
  assert.equal(formatSets({ sets: 2, reps: [10, 10], unit: 'reps-side' }, 'sk'), '2 × 10 na stranu')
  assert.equal(formatSets({ sets: 1, reps: [10, 10], unit: 'minutes' }, 'en'), '10 min')
  assert.deepEqual([0, 90, 120, 150].map(formatRest), ['–', '90 s', '2 min', '2:30 min'])
  assert.deepEqual(localize({ a: { en: 'x', sk: 'y' }, b: [{ en: ['1'], sk: ['2'] }], c: [8, 12], d: null }, 'sk'), { a: 'y', b: [['2']], c: [8, 12], d: null })
})
