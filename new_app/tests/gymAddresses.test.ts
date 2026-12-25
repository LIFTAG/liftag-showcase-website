import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  addressSlug,
  gymAddressId,
  gymAddressName,
  gymWorkoutsLink,
  isTestGym,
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

test('only the known test gyms are kept out of search', () => {
  assert.equal(isTestGym('8F64B32D-1E33-4322-9137-15D7EEC26EF6'), true)
  assert.equal(isTestGym(ids.gym), false)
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
