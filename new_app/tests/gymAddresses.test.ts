import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  addressSlug,
  gymAddressId,
  gymAddressName,
  gymWorkoutsLink,
  isPosterScan,
  legacyGymRoute,
  publicAddress,
  publicGymHref,
} from '../utils/gymAddresses.ts'
import { gymEquipmentModelNote } from '../utils/gymEquipmentModelNote.ts'
import { discoveryIds as ids } from './fixtures/discovery.ts'

test('creates readable addresses from the gym name and a reliably identified locality', () => {
  assert.equal(addressSlug(gymAddressName('Fitness V.N.GYM', 'Oravská Polhora 560, 029 47 Oravská Polhora, Slovensko')),
    'fitness-vn-gym-oravska-polhora')
  assert.equal(addressSlug(gymAddressName('365 Fit&Co Košice Roca', 'Južná trieda, Košice-Juh, District of Košice IV')),
    '365-fit-co-kosice-roca')
  assert.equal(addressSlug(gymAddressName('Fitnessland Petržalka', 'Holíčska 27')), 'fitnessland-petrzalka')
  assert.equal(addressSlug('Polohovateľná lavička'), 'polohovatelna-lavicka')
})

test('duplicate and unusable labels resolve without crossing IDs', () => {
  const inventory = [
    publicAddress(ids.gym, 'Rôžok', 'gym'),
    publicAddress(ids.otherGym, 'Rozok', 'gym'),
    publicAddress(ids.machine, '🏋️', 'gym'),
  ]
  assert.deepEqual(inventory.map(({ slug }) => slug), [`rozok--${ids.gym}`, `rozok--${ids.otherGym}`, `gym--${ids.machine}`])
  assert.equal(gymAddressId(ids.otherGym), ids.otherGym)
  assert.equal(gymAddressId(`old-name--${ids.otherGym}`), ids.otherGym)
  assert.equal(gymAddressId('rozok'), undefined)
})

test('published paths survive name corrections and are never reassigned to a new ID', () => {
  const inventory = [
    publicAddress(ids.gym, 'Updated model', 'gym', 'older-name'),
    publicAddress(ids.machine, 'Retired name', 'gym'),
    publicAddress(ids.trainer, 'Older name', 'gym'),
  ]
  assert.deepEqual(inventory.map(({ slug }) => slug), [
    'older-name', `retired-name--${ids.machine}`, `older-name--${ids.trainer}`,
  ])
})

test('new gyms and equipment retain a resolvable ID after a rename', () => {
  const gym = publicAddress(ids.gym, 'Renamed Gym', 'gym')
  const machine = publicAddress(ids.machine, 'Renamed Machine', 'machine')
  assert.equal(gymAddressId(publicAddress(gym.id, 'Previous Gym', 'gym').slug), gym.id)
  assert.equal(gymAddressId(publicAddress(machine.id, 'Previous Machine', 'machine').slug), machine.id)
})

test('legacy machine links are distinct from global catalog, exercise and QR links', () => {
  assert.deepEqual(legacyGymRoute(`/sk/machines/${ids.machine}`, { gym: ids.gym }), {
    gym: ids.gym, machine: ids.machine, section: 'equipment',
  })
  assert.equal(legacyGymRoute('/machines/leg-extension', {}), null)
  assert.equal(legacyGymRoute(`/exercises/squat`, { gym: ids.gym }), null)
  assert.equal(legacyGymRoute(`/qr/${ids.machine}`, {}), null)
  assert.throws(() => legacyGymRoute(`/machines/${ids.machine}`, { gym: [ids.gym, ids.otherGym] }))
})

test('a gym’s workouts have page addresses, and its poster a link that outlives them', () => {
  assert.equal(publicGymHref('fixture-gym', 'en', 'workouts'), '/gyms/fixture-gym/workouts')
  assert.equal(publicGymHref('fixture-gym', 'sk', 'workouts', ids.routine), `/sk/gyms/fixture-gym/workouts/${ids.routine}`)
  assert.equal(publicGymHref('fixture-gym', 'sk', 'equipment', 'leg-press'), '/sk/gyms/fixture-gym/equipment/leg-press')

  // The poster names the gym by ID, in any language prefix, with or without one workout.
  assert.deepEqual(gymWorkoutsLink(`/gyms/${ids.gym}/workouts`), { gym: ids.gym })
  assert.deepEqual(gymWorkoutsLink(`/sk/gyms/${ids.gym.toUpperCase()}/workouts/`), { gym: ids.gym })
  assert.deepEqual(gymWorkoutsLink(`/gyms/${ids.gym}/workouts/${ids.plan.toUpperCase()}`), { gym: ids.gym, workout: ids.plan })
  // The page it leads to is not a poster link again, or the redirect would never end.
  assert.equal(gymWorkoutsLink('/gyms/fixture-gym/workouts'), null)
  assert.equal(gymWorkoutsLink(`/sk/gyms/fixture-gym--${ids.gym}/workouts/${ids.routine}`), null)
  assert.equal(gymWorkoutsLink(`/gyms/${ids.gym}`), null)
  assert.equal(gymWorkoutsLink(`/gyms/${ids.gym}/equipment`), null)
  // Workout pages are not legacy profile or equipment links; those keep their own permanent redirect.
  assert.equal(legacyGymRoute(`/gyms/${ids.gym}/workouts`, {}), null)
  assert.equal(legacyGymRoute(`/gyms/fixture-gym/workouts/${ids.routine}`, {}), null)
})

test('the model-estimate note belongs to Fitness V.N.GYM in both languages', () => {
  const gym = '79f55d38-5d91-40b1-afb5-7783c689642b'
  assert.match(gymEquipmentModelNote(gym, 'sk')!, /Presný model sa môže líšiť/)
  assert.match(gymEquipmentModelNote(gym, 'en')!, /exact model may differ/)
  assert.equal(gymEquipmentModelNote(ids.gym, 'sk'), undefined)
})

test('a poster scan is a browser opening the poster link as a page, and nothing else', () => {
  const browser = {
    method: 'GET',
    mode: 'navigate',
    destination: 'document',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',
  }
  assert.equal(isPosterScan({}, browser), true)

  // The poster carries the gym's link, never one workout's.
  assert.equal(isPosterScan({ workout: ids.plan }, browser), false)
  // Loaded ahead of time: nobody has looked at it.
  assert.equal(isPosterScan({}, { ...browser, purpose: 'prefetch' }), false)
  assert.equal(isPosterScan({}, { ...browser, purpose: 'prefetch;prerender' }), false)
  assert.equal(isPosterScan({}, { ...browser, method: 'HEAD' }), false)
  // A chat app's link preview, a script and a crawler do not navigate like a browser.
  assert.equal(isPosterScan({}, { method: 'GET', userAgent: 'WhatsApp/2.23' }), false)
  assert.equal(isPosterScan({}, { ...browser, mode: 'cors', destination: 'empty' }), false)
  assert.equal(isPosterScan({}, { ...browser, destination: 'iframe' }), false)
  assert.equal(isPosterScan({}, { ...browser, userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), false)
  assert.equal(isPosterScan({}, { ...browser, userAgent: 'Mozilla/5.0 HeadlessChrome/140.0' }), false)
})
