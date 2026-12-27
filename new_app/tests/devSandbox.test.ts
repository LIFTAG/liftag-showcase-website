import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { devSandboxOpenApiPath, devSandboxScenarios, fetchDevSandbox } from '../utils/devSandbox.ts'

function publicJson(path: string) {
  return JSON.parse(readFileSync(new URL(`../content${path}`, import.meta.url), 'utf8'))
}

test('the public folder cannot shadow the canonical studio route in development', () => {
  assert.equal(existsSync(new URL('../public/dev', import.meta.url)), false)
})

const spec = publicJson(devSandboxOpenApiPath)
const passPath = '/clubs/{clubId}/passes/{passId}.json'
const classesPath = '/clubs/{clubId}/classes.json'

function checkFields(ref: string, value: object) {
  const schema = spec.components.schemas[ref.replace('#/components/schemas/', '')]
  assert.deepEqual(Object.keys(value).sort(), [...schema.required].sort())
  for (const [key, field] of Object.entries(value)) {
    const rule = schema.properties[key]
    if (rule.enum) assert.ok(rule.enum.includes(field), key)
    if (rule.type === 'array') {
      assert.ok(Array.isArray(field))
      for (const item of field) checkFields(rule.items.$ref, item)
    } else if (rule.type === 'integer') {
      assert.ok(Number.isInteger(field) && field >= rule.minimum, key)
    } else {
      assert.equal(typeof field, rule.type, key)
      if (rule.format === 'date-time') assert.ok(Number.isFinite(Date.parse(field)), key)
    }
  }
}

test('every documented GET has a matching public file, example and response schema', () => {
  assert.equal(spec.info.version, '1.0.0')
  assert.deepEqual(spec.servers, [{ url: 'https://liftag.fit/dev/sandbox/v1' }])
  assert.deepEqual(Object.keys(spec.paths).sort(), [classesPath, passPath])
  const club = spec.components.parameters.ClubId
  assert.deepEqual(club.schema.enum, ['river'])
  const files = []
  for (const template of [passPath, classesPath]) {
    const methods = spec.paths[template]
    assert.deepEqual(Object.keys(methods), ['get'])
    const { parameters, responses } = methods.get
    assert.equal(parameters[0].$ref, '#/components/parameters/ClubId')
    const json = responses['200'].content['application/json']
    const path = new URL(spec.servers[0].url).pathname + template.replace('{clubId}', club.example)
    for (const passId of parameters[1]?.schema.enum ?? ['']) {
      const file = path.replace('{passId}', passId)
      const data = publicJson(file)
      assert.deepEqual(data, passId ? json.examples[passId].value : json.example)
      checkFields(json.schema.$ref, data)
      files.push(file)
    }
  }
  assert.deepEqual(files.sort(), devSandboxScenarios.map(item => item.path).sort())
})

test('the browser requests each scenario without credentials and separates ineligibility from errors', async (t) => {
  const { signal } = new AbortController()
  const request = t.mock.method(globalThis, 'fetch', async (path: string, options: RequestInit) => {
    assert.equal(options.signal, signal)
    assert.equal(options.credentials, 'omit')
    assert.equal(options.referrerPolicy, 'no-referrer')
    assert.equal(options.method ?? 'GET', 'GET')
    return Response.json(publicJson(path))
  })
  // @ts-expect-error An untyped caller cannot turn the helper into a URL or pass lookup.
  await assert.rejects(fetchDevSandbox('../other'), /Unknown sandbox scenario/)
  assert.equal(request.mock.callCount(), 0)
  for (const { id, path } of devSandboxScenarios) {
    const data = await fetchDevSandbox(id, signal)
    assert.deepEqual(data, publicJson(path))
    if ('eligible' in data) {
      assert.equal(data.eligible, id === 'valid')
      assert.equal(data.reason, id === 'wrongClub' ? 'wrong_club' : id)
    } else {
      assert.equal(id, 'classes')
      assert.deepEqual(data.classes[0], { name: 'Strength', startsAt: '2027-01-12T18:00:00+01:00', capacity: 12, spotsLeft: 1 })
      assert.ok(data.classes.some(item => item.spotsLeft === 0))
    }
  }
  request.mock.mockImplementation(async () => new Response(null, { status: 503 }))
  await assert.rejects(fetchDevSandbox('valid'), /503/)
  request.mock.mockImplementation(async () => Response.json({ sandbox: true, clubId: 'river', eligible: true }))
  await assert.rejects(fetchDevSandbox('expired'), /Unexpected sandbox response/)
})
