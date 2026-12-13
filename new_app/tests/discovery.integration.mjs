import assert from 'node:assert/strict'
import { request as httpRequest } from 'node:http'
import { discoveryIds as ids } from './fixtures/discovery.ts'

// Run against a local production build pointed at discovery-server.mjs.
const origin = process.env.DISCOVERY_TEST_ORIGIN ?? 'http://127.0.0.1:3002'
const read = async (path, options) => {
  const response = await fetch(new URL(path, origin), options)
  return { response, body: await response.text() }
}
const json = async (path) => {
  const { response, body } = await read(`/api/explore${path}`)
  assert.equal(response.status, 200, `${path}: ${body}`)
  assert.match(response.headers.get('cache-control'), /no-store/)
  return JSON.parse(body)
}
const gym = await json(`/gyms/${ids.gym}`)
assert.equal(gym.locale, 'sk')
assert.equal(gym.gym.name, 'Testovacie fitko')
assert.equal(gym.gym.temporarilyClosed, true)
assert.equal(gym.gym.rating, null)
assert.equal(gym.gym.hours.length, 0)
assert.deepEqual(
  gym.gym.media.map((item) => item.type),
  ['image', 'video'],
)
assert.equal((await json(`/gyms/${ids.gym}?lang=en`)).gym.name, 'Fixture Gym')

const mapPath = '/map?north=51&south=47&west=12&east=23&zoom=7'
assert.equal((await json(mapPath)).items.length, 2)
assert.equal((await json(`${mapPath}&manufacturers=${ids.brand}`)).items.length, 1)
assert.equal((await json(`${mapPath}&manufacturers=${ids.brand},${ids.otherBrand}`)).items.length, 2)
assert.equal((await json('/map?north=80&south=20&west=12&east=23&zoom=3')).meta.tooLarge, true)
assert.equal((await json(`/gyms?search=Second&manufacturers=${ids.brand}`)).items[0].id, ids.otherGym)
assert.equal(
  (await json(`/nearby?lat=48.14&lng=17.12&radius=25000&manufacturers=${ids.brand}`)).items.length,
  1,
)

const first = await json(`/gyms/${ids.gym}/equipment`)
const second = await json(`/gyms/${ids.gym}/equipment?page=2`)
assert.equal(first.items.length, 24)
assert.equal(second.items.length, 6)
assert.equal(new Set([...first.items, ...second.items].map((item) => item.gymMachineId)).size, 30)
const machine = await json(`/gyms/${ids.gym}/machines/${ids.machine}`)
assert.equal(machine.templateId, null)
assert.equal(machine.qrCodeId, null)
assert.equal(machine.exercises[0].templateId, null)
assert.match(machine.exercises[0].instructions, /gym-specific/)

const trainer = await json(`/trainers/${ids.trainer}`)
assert.equal(trainer.userId, 123)
assert.ok(trainer.contacts.some((contact) => contact.href.startsWith('mailto:')))
assert.equal((await json('/users/123/routines?page=2')).items.length, 1)
assert.equal((await json('/users/123/plans?page=2')).items.length, 1)
const routine = await json(`/routines/${ids.routine}`)
assert.equal(routine.exercises.length, 3)
assert.equal(routine.groups[0].rest, 90)
assert.deepEqual(
  routine.exercises[1].sets.map((set) => set.restSeconds),
  [0, 90],
)
assert.deepEqual(
  routine.exercises[1].sets.map((set) => set.weightKg),
  [50, 60],
)

for (const [path, status] of [
  [`/gyms/${ids.otherGym}/machines/${ids.machine}`, 404],
  [`/routines/${ids.private}`, 404],
  ['/gyms/not-an-id', 404],
  ['/map?north=10&south=20&west=10&east=20&zoom=7', 422],
  ['/gyms?page=0', 422],
  ['/gyms?search=fail', 502],
  [`/gyms/${ids.otherGym}/reviews`, 502],
]) {
  assert.equal((await read(`/api/explore${path}`)).response.status, status, path)
}
const gymPath = `/gyms/fixture-gym--${ids.gym}`
const equipmentPath = `${gymPath}/equipment`
const machinePath = `${equipmentPath}/vlastny-stroj--${ids.machine}`
for (const [path, heading, lang] of [
  [`/sk${gymPath}`, 'Testovacie fitko', 'sk'],
  [gymPath, 'Fixture Gym', 'en'],
  [`/sk${machinePath}`, 'Vlastný stroj', 'sk'],
  [`/explore/trainers/${ids.trainer}?lang=en`, 'Fixture Trainer', 'en'],
  [`/explore/routines/${ids.routine}?lang=en`, 'Superset preview', 'en'],
]) {
  const { response, body } = await read(path)
  assert.equal(response.status, 200, path)
  assert.match(body, new RegExp(`<html[^>]*lang="${lang}"`))
  assert.ok(body.includes(heading), `SSR content missing: ${heading}`)
  assert.match(body, /rel="canonical"/)
  assert.match(body, /application\/ld\+json/)
}
const manual = await read(gymPath, { headers: { Cookie: 'liftag-language=en' } })
assert.match(manual.body, /<html[^>]*lang="en"/)
const explicit = await read(`/gyms/${ids.gym}?lang=sk`, { headers: { Cookie: 'liftag-language=en' } })
assert.match(explicit.body, /<html[^>]*lang="sk"/)
assert.equal((await read(`/explore/routines/${ids.private}`)).response.status, 404)
assert.equal((await read(`/gyms/${ids.otherGym}/machines/${ids.machine}`)).response.status, 404)
console.log(
  'Discovery integration checks passed: filters, pagination, custom machines, public content, SSR, language, and error status codes.',
)

const machinePage = `/machines/${ids.machine}?gym=${ids.gym}&lang=en`
const exercisePage = `/exercises/${ids.exercise}?gym=${ids.gym}&machine=${ids.machine}&exercise=${ids.exercise}&lang=en`
for (const [path, heading] of [
  [exercisePage, 'Custom exercise'],
  [`/sk${exercisePage.replace('lang=en', 'lang=sk')}`, 'Vlastný cvik'],
]) {
  const { response, body } = await read(path)
  assert.equal(response.status, 200, path)
  assert.match(response.headers.get('cache-control'), /no-store/)
  assert.ok(body.includes(heading))
  assert.ok(
    body.includes('ma-detail') || body.includes('ex-detail'),
    'Custom content must use the catalog presentation',
  )
  assert.match(body, new RegExp(`rel="canonical"[^>]*gym=${ids.gym}|gym=${ids.gym}[^>]*rel="canonical"`))
}
assert.ok((await read(exercisePage)).body.includes('Use the gym-specific instructions.'))
assert.equal(
  (await read(exercisePage.replace(`exercise=${ids.exercise}`, `exercise=${ids.otherBrand}`))).response
    .status,
  404,
)
assert.equal((await read(machinePage.replace(`gym=${ids.gym}`, `gym=${ids.otherGym}`))).response.status, 404)
assert.equal((await read(`/machines/${ids.machine}?gym=wrong`)).response.status, 400)
assert.equal((await read(`/exercises/${ids.exercise}?gym=${ids.gym}`)).response.status, 400)
async function assertRedirect(from, to, headers) {
  const { response } = await read(from, { redirect: 'manual', headers })
  assert.equal(response.status, 301, from)
  const target = new URL(response.headers.get('location'), origin)
  assert.equal(`${target.pathname}${target.search}`, to, from)
  assert.equal((await read(to, { redirect: 'manual', headers })).response.status, 200, to)
}
await assertRedirect(`/gyms/${ids.gym}`, gymPath)
await assertRedirect(`/gyms/${ids.gym}`, `/sk${gymPath}`, { cookie: 'liftag-language=sk' })
assert.equal((await read(gymPath, { redirect: 'manual', headers: { cookie: 'liftag-language=sk' } })).response.status, 200)
await assertRedirect(`/gyms/${ids.gym}?lang=sk`, `/sk${gymPath}`)
await assertRedirect(`/gyms/${ids.gym}/?lang=sk`, `/sk${gymPath}`)
await assertRedirect(`/sk/gyms/${ids.gym}/equipment?q=stroj&focus=1`, `/sk${equipmentPath}?q=stroj&focus=1`)
await assertRedirect(`/sk/gyms/${ids.gym}/equipment?lang=en&q=custom`, `${equipmentPath}?q=custom`)
await assertRedirect(`/gyms/${ids.gym}/machines/${ids.machine}?lang=en`, machinePath)
await assertRedirect(`${machinePage}&source=archive`, `${machinePath}?source=archive`)
await assertRedirect(`/machines/${ids.machine}?gym=${ids.gym}&lang=sk`, `/sk${machinePath}`)
await assertRedirect(`/sk${equipmentPath}/${ids.machine}`, `/sk${machinePath}`)
await assertRedirect(`/sk/gyms/old-gym-name--${ids.gym}/equipment/old-machine-name--${ids.machine}`, `/sk${machinePath}`)
const unlistedGym = `/gyms/unlisted-gym--${ids.unlistedGym}`
const unlistedMachine = `${unlistedGym}/equipment/vlastny-stroj--${ids.unlistedMachine}`
await assertRedirect(`/gyms/${ids.unlistedGym}`, unlistedGym)
await assertRedirect(`/machines/${ids.unlistedMachine}?gym=${ids.unlistedGym}&lang=sk`, `/sk${unlistedMachine}`)
assert.match((await read(unlistedGym)).body, /name="robots" content="noindex,follow"/)
assert.match((await read(unlistedMachine)).body, /name="robots" content="noindex,follow"/)

for (const path of [gymPath, equipmentPath, machinePath]) {
  for (const prefix of ['', '/sk']) {
    const { response, body } = await read(`${prefix}${path}`, { redirect: 'manual' })
    assert.equal(response.status, 200, `${prefix}${path}`)
    assert.match(response.headers.get('cache-control'), /no-store/)
    assert.ok(body.includes(`rel="canonical" href="https://liftag.fit${prefix}${path}"`))
    assert.ok(body.includes(`hreflang="en" href="https://liftag.fit${path}"`))
    assert.ok(body.includes(`hreflang="sk" href="https://liftag.fit/sk${path}"`))
  }
}
const equipmentPage = await read(`/sk${equipmentPath}`)
assert.ok(equipmentPage.body.includes(`href="/sk${machinePath}"`), 'SSR equipment link uses the canonical machine URL')
const filteredPage = await read(`/sk${equipmentPath}?q=stroj`)
assert.match(filteredPage.body, /name="robots" content="noindex,follow"/)
assert.ok(filteredPage.body.includes(`rel="canonical" href="https://liftag.fit/sk${equipmentPath}"`))
assert.ok((await read(machinePath)).body.includes('Custom gym machine'))
assert.ok((await read(machinePath)).body.includes('ma-detail'))
assert.equal((await read(`/gyms/second-gym--${ids.otherGym}/equipment/${ids.machine}`)).response.status, 404)
const { response: sitemapResponse, body: sitemap } = await read('/sitemap-discovery.xml')
assert.equal(sitemapResponse.status, 200)
assert.ok(sitemap.includes(`<loc>https://liftag.fit/sk${machinePath}</loc>`))
const lastMachineId = `${ids.machine.slice(0, -4)}001d`
const lastMachine = `${equipmentPath}/vlastny-stroj-30--${lastMachineId}`
assert.ok(sitemap.includes(`<loc>https://liftag.fit${lastMachine}</loc>`), 'sitemap includes machines beyond the first display page')
assert.equal((await read(lastMachine, { redirect: 'manual' })).response.status, 200)
assert.ok(!sitemap.includes(`/gyms/${ids.gym}`) && !sitemap.includes('?gym=') && !sitemap.includes(ids.unlistedGym))
console.log('Public discovery migration passed: one-hop 301s, SSR links, canonical and language links, sitemap, filters, and machine ownership.')

// A gym's workouts page: the selection, each workout, the poster link and the server-rendered pages.
const workouts = await json(`/gyms/${ids.gym}/workouts`)
assert.equal(workouts.locale, 'sk')
assert.equal(workouts.gym.shortName, 'Testovacie fitko')
assert.ok(workouts.gym.logo?.endsWith('/logo-apple-touch.png'), 'a leading graphic in the gallery is the logo')
assert.deepEqual(
  workouts.workouts.map((workout) => workout.kind),
  ['routine', 'plan', 'routine', 'routine', 'routine', 'routine', 'routine'],
  'staff order, without the unreadable row',
)
// The muscle of a list row comes from the catalog's categories, which this fixture maps to chest.
assert.deepEqual(workouts.workouts.slice(2).map((workout) => workout.focus), ['lower', 'upper', 'lower', 'upper', 'lower'])
assert.ok(!JSON.stringify(workouts).includes('weightKg'), 'cards carry no prescriptions')
assert.ok(!/member@example\.com|auth-user-7/.test(JSON.stringify(workouts)), 'an author’s account details never leave the server')
assert.equal((await json(`/gyms/${ids.gym}/workouts?lang=en`)).gym.name, 'Fixture Gym')
assert.deepEqual((await json(`/gyms/${ids.otherGym}/workouts`)).workouts, [])

const memberWorkout = await json(`/gyms/${ids.gym}/workouts/${workouts.workouts[2].id}`)
assert.equal(memberWorkout.summary.author.name, 'Fixture Member')
assert.ok(!/member@example\.com|auth-user-7/.test(JSON.stringify(memberWorkout)))
const pick = await json(`/gyms/${ids.gym}/workouts/${ids.routine}`)
assert.deepEqual([pick.kind, pick.routine.exercises.length, pick.plan], ['routine', 3, null])
assert.equal(pick.summary.setCount, 5)
const plan = await json(`/gyms/${ids.gym}/workouts/${ids.plan.toUpperCase()}`)
assert.deepEqual([plan.kind, plan.plan.rhythm.kind], ['plan', 'weekly'])
assert.deepEqual(plan.plan.days.map((day) => [day.slot, day.viewable]), [[0, true], [2, false], [4, true]])
// A public day of a featured plan opens under the gym with its plan; nothing else does.
const planDay = await json(`/gyms/${ids.gym}/workouts/${ids.planRoutine}`)
assert.deepEqual([planDay.routine.name, planDay.plan], ['Plan day pull', { id: ids.plan, name: 'Three-day base' }])
const fromPlan = await json(`/gyms/${ids.gym}/workouts/${ids.routine}?plan=${ids.plan}`)
assert.deepEqual(fromPlan.plan, planDay.plan, 'a standalone pick keeps the plan it was opened from')
const unrelated = await json(`/gyms/${ids.gym}/workouts/${memberWorkout.routine.id}?plan=${ids.plan}`)
assert.equal(unrelated.plan, null, 'the plan must actually include the routine')
for (const detail of [pick, planDay, fromPlan]) {
  assert.ok(!JSON.stringify(detail).includes('weightKg'), 'no author weights in gym workout details')
}
const stale = await json(`/gyms/${ids.unlistedGym}/workouts`)
assert.equal(stale.workouts[0].id, ids.private, 'the cached selection still lists the withdrawn pick')
for (const [path, status] of [
  [`/gyms/${ids.unlistedGym}/workouts/${ids.private}`, 404],
  [`/gyms/${ids.gym}/workouts/${ids.trainer}?plan=${ids.plan}`, 404],
  [`/gyms/${ids.gym}/workouts/${ids.private}`, 404],
  [`/gyms/${ids.gym}/workouts/${ids.trainer}`, 404],
  [`/gyms/${ids.otherGym}/workouts/${ids.routine}`, 404],
  [`/gyms/${ids.gym}/workouts/not-an-id`, 404],
  [`/gyms/${ids.private}/workouts`, 404],
]) {
  assert.equal((await read(`/api/explore${path}`)).response.status, status, path)
}

const workoutsPath = `${gymPath}/workouts`
async function assertPoster(from, to, headers) {
  const { response } = await read(from, { redirect: 'manual', headers })
  assert.equal(response.status, 302, `${from}: a poster link answers each visitor separately`)
  assert.match(response.headers.get('cache-control'), /no-store/)
  const target = new URL(response.headers.get('location'), origin)
  assert.equal(`${target.pathname}${target.search}`, to, from)
  assert.equal((await read(to, { redirect: 'manual', headers })).response.status, 200, to)
}
// Nobody has chosen a language: the gym's own decides. A saved or explicit choice wins.
await assertPoster(`/gyms/${ids.gym}/workouts`, `/sk${workoutsPath}`)
await assertPoster(`/gyms/${ids.gym}/workouts`, workoutsPath, { cookie: 'liftag-language=en' })
await assertPoster(`/gyms/${ids.gym}/workouts?lang=en&utm_source=poster`, `${workoutsPath}?utm_source=poster`)
await assertPoster(`/gyms/${ids.gym}/workouts/${ids.plan}`, `/sk${workoutsPath}/${ids.plan}`)
assert.equal((await read(`/gyms/${ids.private}/workouts`, { redirect: 'manual' })).response.status, 404)

// The gym is told how often its poster is scanned: a person's browser counts once, nothing else counts.
// `fetch` describes its own requests, so these are sent plainly to say what a phone's browser says.
const fixtureOrigin = process.env.DISCOVERY_FIXTURE_ORIGIN ?? 'http://127.0.0.1:4015'
const posterScans = async () => (await (await fetch(`${fixtureOrigin}/fixture/poster-scans`)).json())[ids.gym] ?? 0
const open = (path, headers = {}, method = 'GET') => new Promise((resolve, reject) => {
  httpRequest(new URL(path, origin), { method, headers }, (response) => {
    response.resume()
    response.on('end', () => resolve(response.statusCode))
  }).on('error', reject).end()
})
const phone = {
  'sec-fetch-mode': 'navigate',
  'sec-fetch-dest': 'document',
  'user-agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',
}
const scansBefore = await posterScans()
assert.equal(await open(`/gyms/${ids.gym}/workouts`, phone), 302)
// The report is sent after the visitor has been answered, so give it a moment to land.
for (let waited = 0; waited < 40 && await posterScans() === scansBefore; waited++) await new Promise(resolve => setTimeout(resolve, 50))
assert.equal(await posterScans(), scansBefore + 1, 'a scan is reported once')
assert.equal(await open(`/gyms/${ids.gym}/workouts`), 302, 'a script still gets the page')
assert.equal(await open(`/gyms/${ids.gym}/workouts`, { ...phone, 'sec-purpose': 'prefetch' }), 302)
assert.equal(await open(`/gyms/${ids.gym}/workouts`, { ...phone, 'user-agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), 302)
assert.equal(await open(`/gyms/${ids.gym}/workouts`, phone, 'HEAD'), 302)
assert.equal(await open(`/gyms/${ids.gym}/workouts/${ids.plan}`, phone), 302, 'a link to one workout is not the poster')
assert.equal(await open(`/gyms/${ids.private}/workouts`, phone), 404)
await new Promise(resolve => setTimeout(resolve, 400))
assert.equal(await posterScans(), scansBefore + 1, 'previews, crawlers, scripts and deep links are not scans')

// A scan needs the gym's record three times: for the redirect, for the page's address and for its content.
// The steps share one copy per language, so the API answers each language once, not three times.
const recordReads = async (gym) => Object.fromEntries(
  Object.entries(await (await fetch(`${fixtureOrigin}/fixture/record-reads`)).json())
    .flatMap(([key, count]) => (key.startsWith(`${gym}:`) ? [[key.slice(gym.length + 1), count]] : [])),
)
assert.deepEqual(await recordReads(ids.recordGym), {}, 'nothing else in this run opens the record gym')
await assertPoster(`/gyms/${ids.recordGym}/workouts`, `/gyms/record-gym--${ids.recordGym}/workouts`, { cookie: 'liftag-language=en' })
assert.deepEqual(await recordReads(ids.recordGym), { en: 1 }, 'a scan reads the gym once')

for (const prefix of ['', '/sk']) {
  const { response, body } = await read(`${prefix}${workoutsPath}`, { redirect: 'manual' })
  assert.equal(response.status, 200, `${prefix}${workoutsPath}`)
  assert.match(response.headers.get('cache-control'), /no-store/)
  assert.match(body, new RegExp(`<html[^>]*lang="${prefix ? 'sk' : 'en'}"`))
  assert.ok(body.includes(`rel="canonical" href="https://liftag.fit${prefix}${workoutsPath}"`))
  assert.ok(body.includes(`hreflang="sk" href="https://liftag.fit/sk${workoutsPath}"`))
  assert.match(body, /name="robots" content="index,follow/)
  assert.ok(body.includes('"@type":"ItemList"'), 'the selection is described to search engines')
  for (const name of ['Superset preview', 'Three-day base', 'Heavy legs']) assert.ok(body.includes(name), name)
  assert.ok(body.includes(`href="${prefix}${workoutsPath}/${ids.plan}"`), 'cards link to the gym’s own workout pages')
  assert.ok(!body.includes('class="site-nav"'), 'the gym’s page carries no site navigation')
}
const workoutPage = await read(`/sk${workoutsPath}/${ids.routine}`)
assert.equal(workoutPage.response.status, 200)
for (const text of ['Superset preview', 'Custom row', 'Timed finisher', 'Odporúča Testovacie fitko']) {
  assert.ok(workoutPage.body.includes(text), `workout page: ${text}`)
}
assert.match(workoutPage.body, /name="robots" content="noindex,follow"/)
assert.ok(workoutPage.body.includes(`app-argument=https://liftag.fit/routines/${ids.routine}`), 'Safari’s banner opens this workout in the app')
assert.ok(!workoutPage.body.includes('weightKg'), 'no author weights in the hydration payload')
assert.ok(!/\b(50|60)\s*kg/.test(workoutPage.body), 'the author’s weights stay out of the page')
const planPage = await read(`${workoutsPath}/${ids.plan}`)
assert.ok(planPage.body.includes('Members only legs') && planPage.body.includes('In the app'))
assert.ok(planPage.body.includes(`href="${workoutsPath}/${ids.planRoutine}?plan=${ids.plan}"`))
assert.ok(!planPage.body.includes(`${workoutsPath}/${ids.private}`), 'a private day is named but not linked')
assert.ok(!planPage.body.includes('Withdrawn day'))
const emptyPage = await read(`/gyms/second-gym--${ids.otherGym}/workouts`)
assert.equal(emptyPage.response.status, 200)
assert.match(emptyPage.body, /name="robots" content="noindex,follow"/)
assert.ok(emptyPage.body.includes('No workouts here yet'))
assert.equal((await read(`${workoutsPath}/${ids.private}`)).response.status, 404)
assert.equal((await read(`${workoutsPath}/not-an-id`)).response.status, 404)
await assertRedirect(`/gyms/old-name--${ids.gym}/workouts`, workoutsPath)
await assertRedirect(`/sk/gyms/old-name--${ids.gym}/workouts/${ids.plan.toUpperCase()}`, `/sk${workoutsPath}/${ids.plan}`)
console.log('Gym workouts passed: selection, workout and plan pages, plan days, poster link language, scan reports, SSR metadata and status codes.')
