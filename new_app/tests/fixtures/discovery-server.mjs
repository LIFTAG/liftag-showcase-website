import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'
import {
  discoveryIds as ids,
  reservedGymFixture,
  catalogFixtureIds,
  fixtureCatalogCategory,
  fixtureCatalogExercise,
  fixtureCatalogMachine,
  fixtureEquipment,
  fixtureFeaturedWorkouts,
  fixtureGym,
  fixtureMachine,
  fixturePage,
  fixtureRoutine,
  fixtureTrainer,
} from './discovery.ts'

// Local-only acceptance fixture. Run separately, never as a Nuxt server route.
const port = Number(process.env.DISCOVERY_FIXTURE_PORT ?? 4015)
const mediaOrigin = process.env.DISCOVERY_FIXTURE_SITE ?? 'http://127.0.0.1:3002'
// The local Nitro static server ignores Range. Serve the same clip with
// byte ranges here so a native seek works as it does behind production nginx.
const clip = readFileSync(new URL('../../public/assets/videos/scan-flow.mp4', import.meta.url))
const clipUrl = `http://127.0.0.1:${port}/fixture/scan-flow.mp4`
function sendClip(request, response) {
  const size = clip.length
  const headers = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes' }
  const range = request.headers.range?.match(/^bytes=(\d*)-(\d*)$/)
  if (!range || (!range[1] && !range[2])) {
    response.writeHead(200, { ...headers, 'Content-Length': size })
    return response.end(clip)
  }
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]))
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
  if (start > end) {
    response.writeHead(416, { 'Content-Range': `bytes */${size}` })
    return response.end()
  }
  response.writeHead(206, {
    ...headers,
    'Content-Range': `bytes ${start}-${end}/${size}`,
    'Content-Length': end - start + 1,
  })
  return response.end(clip.subarray(start, end + 1))
}

const entityId = (base, index) => `${base.slice(0, -4)}${index.toString(16).padStart(4, '0')}`
/** Poster scans the website has reported, per gym, for the tests to read back. */
const posterScans = new Map()
/** Reads of each gym's own record, per language, for the tests to read back. */
const recordReads = new Map()
const server = createServer(async (request, response) => {
  const url = new URL(request.url, 'http://127.0.0.1')
  const path = url.pathname
  const lang = url.searchParams.get('lang') ?? request.headers['accept-language']?.split(/[-,;]/)[0] ?? 'en'
  const page = Number(url.searchParams.get('page') ?? 1)
  const limit = Number(url.searchParams.get('limit') ?? 24)
  const send = (data, status = 200) => {
    response.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
    response.end(JSON.stringify(data))
  }
  const scan = request.method === 'POST' && path.match(/^\/v1\/gyms\/([0-9a-f-]{36})\/workouts-page\/scans$/)
  if (scan) {
    // The counter fails together with the directory, so the outage run also covers a scan nobody could count.
    if (process.env.DISCOVERY_FIXTURE_DIRECTORY_DOWN === '1') return send({ error: 'Counter unavailable' }, 503)
    posterScans.set(scan[1], (posterScans.get(scan[1]) ?? 0) + 1)
    response.writeHead(204)
    return response.end()
  }
  if (request.method !== 'GET') return send({ error: 'Read only' }, 405)
  if (path === '/fixture/scan-flow.mp4') return sendClip(request, response)
  if (path === '/fixture/poster-scans') return send(Object.fromEntries(posterScans))
  if (path === '/fixture/record-reads') return send(Object.fromEntries(recordReads))
  if (path.includes(ids.private)) return send({ error: 'Not public' }, 404)
  if (url.searchParams.get('search') === 'fail') return send({ error: 'Temporary failure' }, 503)
  if (url.searchParams.get('search') === 'slow') await new Promise((resolve) => setTimeout(resolve, 800))

  if (path === '/v1/catalog/machine-manufacturers')
    return send({
      data: [
        { id: ids.brand, name: 'Fixture Works' },
        { id: ids.otherBrand, name: 'Second Manufacturer' },
      ],
    })
  if (path === '/v1/catalog/exercise-categories')
    return send(fixturePage([fixtureCatalogCategory(lang)], page, limit))
  if (path === '/v1/catalog/exercise-templates') return send(fixturePage([fixtureCatalogExercise(lang)], page, limit))
  if (path === '/v1/catalog/machine-templates') return send(fixturePage([fixtureCatalogMachine(lang)], page, limit))
  if (path === `/v1/catalog/exercise-templates/${catalogFixtureIds.exercise}`) return send({ data: fixtureCatalogExercise(lang) })
  if (path === `/v1/catalog/machine-templates/${catalogFixtureIds.machine}`) return send({ data: fixtureCatalogMachine(lang) })
  const gym = {
    ...fixtureGym(lang),
    media: [
      { type: 'image', url: `${mediaOrigin}/logo-apple-touch.png` },
      {
        type: 'video',
        url: clipUrl,
        posterUrl: `${mediaOrigin}/logo-apple-touch.png`,
      },
    ],
  }
  const other = {
    ...gym,
    id: ids.otherGym,
    name: 'Second Gym',
    openingHours: [{ day: 'monday', open: '06:00', close: '22:00' }],
    longitude: 17.14,
    isLiftagSupported: false,
    storefrontStatus: 'visible',
    isOpen: true,
    rating: 4.6,
    reviewCount: 2,
    media: [],
  }
  const unlisted = { ...gym, id: ids.unlistedGym, name: 'Unlisted Gym', storefrontStatus: 'hidden' }
  const reserved = { ...unlisted, id: reservedGymFixture.gym, name: 'Renamed venue' }
  const recordGym = { ...gym, id: ids.recordGym, name: 'Record Gym' }
  const gyms = [gym, other]
  if (path === '/v1/gyms' && process.env.DISCOVERY_FIXTURE_DIRECTORY_DOWN === '1')
    return send({ error: 'Gym directory unavailable' }, 503)
  if (['/v1/gyms/map', '/v1/gyms/nearby', '/v1/gyms'].includes(path)) {
    let found = gyms
    const search = url.searchParams.get('search')?.toLowerCase()
    const brands = url.searchParams.getAll('machineManufacturerIds[]')
    if (search) found = found.filter((g) => `${g.name} ${g.address}`.toLowerCase().includes(search))
    else if (brands.length)
      found = found.filter((g) => brands.includes(g.id === ids.gym ? ids.brand : ids.otherBrand))
    if (path.endsWith('/map')) {
      const tooLarge = Number(url.searchParams.get('north')) - Number(url.searchParams.get('south')) > 20
      return send({
        data: tooLarge ? [] : found,
        metadata: { limit: 200, count: found.length, truncated: tooLarge, tooLarge },
      })
    }
    return send(fixturePage(found, page, limit))
  }
  const directGym = [gym, other, unlisted, reserved, recordGym].find(location => path === `/v1/gyms/${location.id}`)
  if (directGym) {
    const read = `${directGym.id}:${lang}`
    recordReads.set(read, (recordReads.get(read) ?? 0) + 1)
    const preview = fixtureEquipment(lang)
    if (directGym.id === reserved.id) preview.gymMachineId = reservedGymFixture.machine
    return send({
      data: {
        gym: directGym,
        equipment: {
          totalEntries: 30,
          manufacturers: [preview.manufacturer],
          preview: [preview],
        },
        trainers: [fixtureTrainer()],
      },
    })
  }
  if (path === `/v1/gyms/${ids.gym}/featured-workouts`) return send(fixtureFeaturedWorkouts())
  // The selection still lists a routine that the detail API has since withdrawn.
  if (path === `/v1/gyms/${ids.unlistedGym}/featured-workouts`)
    return send({ data: [{ kind: 'routine', routine: { ...fixtureRoutine(), id: ids.private } }], hasMore: false })
  // A partner gym that has not picked anything yet.
  if ([ids.otherGym, ids.recordGym].some((id) => path === `/v1/gyms/${id}/featured-workouts`))
    return send({ data: [], hasMore: false })
  if (path === `/v1/gyms/${reserved.id}/machines`) {
    return send(fixturePage([{ ...fixtureEquipment(lang), gymMachineId: reservedGymFixture.machine }], page, limit))
  }
  if (path === `/v1/gyms/${ids.otherGym}/machines`) return send(fixturePage([], page, limit))
  if (path === `/v1/gyms/${ids.unlistedGym}/machines`) {
    return send(fixturePage([{ ...fixtureEquipment(lang), gymMachineId: ids.unlistedMachine }], page, limit))
  }
  if (path === `/v1/gyms/${ids.gym}/machines`) {
    let equipment = [
      fixtureEquipment(lang),
      ...Array.from({ length: 29 }, (_, i) => ({
        ...fixtureEquipment(lang),
        gymMachineId: entityId(ids.machine, i + 1),
        name: `${fixtureEquipment(lang).name} ${i + 2}`,
      })),
    ]
    const search = url.searchParams.get('search')?.toLowerCase()
    if (search) equipment = equipment.filter((e) => e.name.toLowerCase().includes(search))
    return send(fixturePage(equipment, page, limit))
  }
  if (/\/gyms\/machines\/[^/]+\/resolve$/.test(path)) {
    const machine = fixtureMachine(lang)
    const id = path.split('/').at(-2)
    const index = Array.from({ length: 29 }, (_, i) => entityId(ids.machine, i + 1)).indexOf(id)
    if (![ids.machine, ids.unlistedMachine, reservedGymFixture.machine].includes(id) && index < 0) return send({ error: 'Machine not found' }, 404)
    machine.machine.gymMachineId = id
    if (id === ids.unlistedMachine) machine.gym = unlisted
    if (id === reservedGymFixture.machine) {
      machine.gym = reserved
      machine.machine.name = 'Renamed machine'
    }
    if (index >= 0) machine.machine.name = `${machine.machine.name} ${index + 2}`
    machine.machine.photoUrls = [`${mediaOrigin}/logo-apple-touch.png`]
    // Distinct URLs exercise switching an active player between adjacent video thumbnails.
    machine.machine.videoUrls = ['a', 'b'].map((clip) => `${clipUrl}?clip=${clip}`)
    return send({ data: machine })
  }
  if (path.endsWith('/reviews')) {
    if (path.includes(ids.otherGym)) return send({ error: 'Review service unavailable' }, 503)
    return send(fixturePage([], page, limit))
  }
  if (path === `/v1/trainers/${ids.trainer}`) return send({ data: fixtureTrainer() })
  if (path === '/v1/users/123/profile')
    return send({
      data: {
        id: 123,
        isTrainer: true,
        publicRoutinesCount: 25,
        publicPlansCount: 25,
      },
    })
  if (path.endsWith('/routines')) {
    const routines = [
      fixtureRoutine(),
      ...Array.from({ length: 24 }, (_, i) => ({
        ...fixtureRoutine(),
        id: entityId(ids.routine, i + 1),
        name: `Public routine ${i + 2}`,
      })),
    ]
    return send(fixturePage(routines, page, limit))
  }
  if (path === `/v1/routines/${ids.planRoutine}`)
    return send({ data: { ...fixtureRoutine(), id: ids.planRoutine, name: 'Plan day pull' } })
  if (/^\/v1\/routines\/[^/]+$/.test(path)) {
    const pick = fixtureFeaturedWorkouts().data.find((item) => item.kind === 'routine' && path === `/v1/routines/${item.id}`)
    return send({ data: pick?.routine ?? fixtureRoutine() })
  }
  if (/\/v1\/plans\/[^/]+$/.test(path)) return send({ data: { name: 'Public plan' } })
  if (path === '/v1/users/123/plans')
    return send(
      fixturePage(
        Array.from({ length: 25 }, (_, i) => ({
          id: entityId(ids.routine, i + 100),
          name: `Public plan ${i + 1}`,
          description: 'Public plan preview. Continue in the app to follow it.',
        })),
        page,
        limit,
      ),
    )
  send({ error: 'Unknown fixture resource' }, 404)
})
server.listen(port, '127.0.0.1', () =>
  process.stdout.write(`Discovery fixture API: http://127.0.0.1:${port}\n`),
)
