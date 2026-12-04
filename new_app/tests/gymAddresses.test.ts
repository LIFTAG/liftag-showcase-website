import assert from 'node:assert/strict'
import { test } from 'node:test'
import { addressSlug, gymAddressId, gymAddressName, legacyGymRoute, publicAddress } from '../utils/gymAddresses.ts'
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

test('the model-estimate note belongs to Fitness V.N.GYM in both languages', () => {
  const gym = '79f55d38-5d91-40b1-afb5-7783c689642b'
  assert.match(gymEquipmentModelNote(gym, 'sk')!, /Presný model sa môže líšiť/)
  assert.match(gymEquipmentModelNote(gym, 'en')!, /exact model may differ/)
  assert.equal(gymEquipmentModelNote(ids.gym, 'sk'), undefined)
})
