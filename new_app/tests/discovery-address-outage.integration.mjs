import assert from 'node:assert/strict'
import { discoveryIds as ids, reservedGymFixture } from './fixtures/discovery.ts'

// Run against the fixture API with DISCOVERY_FIXTURE_DIRECTORY_DOWN=1.
const origin = process.env.DISCOVERY_TEST_ORIGIN ?? 'http://127.0.0.1:3002'
const read = path => fetch(new URL(path, origin), { redirect: 'manual' })
assert.equal((await read('/api/explore/gym-addresses')).status, 503)

const reservedGym = '/sk/gyms/fitness-vn-gym-oravska-polhora'
const reservedMachine = `${reservedGym}/equipment/polohovatelna-lavicka`
const recentGym = `/sk/gyms/fixture-gym--${ids.gym}`
const recentMachine = `${recentGym}/equipment/vlastny-stroj--${ids.machine}`
for (const [legacy, canonical] of [
  [`/gyms/${reservedGymFixture.gym}?lang=sk`, reservedGym],
  [`/sk/gyms/${reservedGymFixture.gym}/equipment`, `${reservedGym}/equipment`],
  [`/sk/machines/${reservedGymFixture.machine}?gym=${reservedGymFixture.gym}`, reservedMachine],
  [`/sk/gyms/${ids.gym}`, recentGym],
  [`/sk/gyms/${ids.gym}/equipment`, `${recentGym}/equipment`],
  [`/sk/gyms/${ids.gym}/machines/${ids.machine}`, recentMachine],
]) {
  const redirect = await read(legacy)
  assert.equal(redirect.status, 301, legacy)
  assert.equal(redirect.headers.get('location'), canonical, legacy)
  const page = await read(canonical)
  assert.equal(page.status, 200, canonical)
  const html = await page.text()
  assert.ok(html.includes(`rel="canonical" href="https://liftag.fit${canonical}"`), canonical)
  if (canonical.startsWith(reservedGym)) assert.match(html, /name="robots" content="noindex,follow"/)
}
assert.equal((await read(`/sk/machines/${reservedGymFixture.machine}?gym=${ids.gym}`)).status, 404)
// The poster in a gym keeps leading to that gym's workouts, also while its scans cannot be counted:
// the fixture's counter is down in this run, and a phone's browser is what triggers a report.
const poster = await fetch(new URL(`/gyms/${ids.gym}/workouts`, origin), { redirect: 'manual', headers: { 'user-agent': 'Mozilla/5.0 (iPhone) Safari/604.1' } })
assert.equal(poster.status, 302)
assert.equal(poster.headers.get('location'), `${recentGym}/workouts`)
assert.equal((await read(`${recentGym}/workouts`)).status, 200)
console.log('Public and unlisted gym routes remain available during a directory outage.')
