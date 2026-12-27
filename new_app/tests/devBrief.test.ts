import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DEV_LIMITS, DEV_PROJECTS, devCampaign, devPayload, devQuery, validateDevBrief, type DevBrief } from '../utils/devBrief.ts'
import { devGuide } from '../content/dev/guide.ts'
import { devService } from '../content/dev/service.ts'

const example: DevBrief = {
  name: '  Jo R. ', gym: ' Štúdio 1 ', email: ' studio@example.test ',
  brief: ' Sync class changes.\nKeep a history. ', project: 'sync', locations: '2-5',
}
const params = {
  utm_source: 'linkedin', utm_medium: 'organic_social', utm_campaign: 'liftag_dev', utm_content: 'member',
}
const campaign = { channel: 'linkedin', variant: 'member' } as const
const organic = { channel: 'unattributed', variant: 'none' }

test('every project has a localized service and an editable example in the same order', () => {
  for (const locale of ['en', 'sk'] as const) {
    const services = devService[locale].services
    const examples = devGuide[locale].examples
    assert.equal(services.length, DEV_PROJECTS.length - 1)
    assert.equal(examples.length, services.length)
    for (const [i, project] of DEV_PROJECTS.entries()) {
      if (project === 'other') continue
      const sample = examples[i]!
      assert.equal(devQuery(organic, project), '?example=' + project)
      assert.deepEqual(validateDevBrief({ ...example, project, brief: sample.body }), {})
      assert.match(services[i]!.title, { member: /app|aplik/i, staff: /SaaS/, sync: /API/, access: /IoT/ }[project])
      assert.match(sample.body, { member: /waiting|náhradn/i, staff: /freeze|prerušiť/i, sync: /attendance|dochádzku/i, access: /QR/ }[project])
    }
  }
})

test('a project enquiry uses the contact envelope, a fixed subject and the inbox field order', () => {
  assert.deepEqual(validateDevBrief(example), {})
  const dto = devPayload(example, 'token', 'sk', campaign)
  assert.deepEqual(dto, {
    name: 'Jo R.',
    email: 'studio@example.test',
    subject: 'LIFTAG Dev project enquiry',
    message: [
      'LIFTAG Dev project enquiry',
      'Language: sk', 'Channel: linkedin', 'Variant: member', 'Project: sync',
      'Locations: 2-5', 'Gym: Štúdio 1', '', 'Brief:', 'Sync class changes.', 'Keep a history.',
    ].join('\n'),
    turnstileToken: 'token',
  })
})

test('the largest accepted form fits the API limit with room for labels', () => {
  const values = {
    ...example, name: 'a'.repeat(DEV_LIMITS.name), email: 'a'.repeat(DEV_LIMITS.email - 13) + '@example.test',
    gym: 'g'.repeat(DEV_LIMITS.gym), brief: 'b'.repeat(DEV_LIMITS.brief),
  }
  assert.equal(values.email.length, DEV_LIMITS.email)
  assert.deepEqual(validateDevBrief(values), {})
  const dto = devPayload(values, 't', 'en', devCampaign({}))
  assert.ok(dto.message.length <= 5000 && dto.name.length <= 120 && dto.email.length <= 254)
  for (const key of Object.keys(DEV_LIMITS) as Array<keyof typeof DEV_LIMITS>) {
    assert.equal(validateDevBrief({ ...values, [key]: values[key] + 'z' })[key], 'length')
    assert.equal(validateDevBrief({ ...values, [key]: '\n ' })[key], 'required')
  }
})

test('one-line fields reject injected headers and the brief needs a concrete description', () => {
  for (const key of ['name', 'gym', 'email'] as const) {
    assert.equal(validateDevBrief({ ...example, [key]: 'Gym\r\nChannel: linkedin' })[key], 'singleLine')
  }
  assert.deepEqual(validateDevBrief({ ...example, email: 'a@b', brief: ' 123456789 ' }), { email: 'invalidEmail', brief: 'short' })
})

test('only known combinations survive a guide handoff, never unrelated URL text or duplicate fields', () => {
  assert.deepEqual(devCampaign({ ...params, name: 'private', other: 'private' }), campaign)
  assert.deepEqual(devCampaign(params, true), organic)
  for (const key of Object.keys(params)) {
    assert.deepEqual(devCampaign({ ...params, [key]: 'private' }), organic)
    assert.deepEqual(devCampaign({ ...params, [key]: ['linkedin', 'member'] }), organic)
  }
  assert.deepEqual(devCampaign({ ...params, utm_source: 'newsletter' }), organic)
  const newsletter = devCampaign({ ...params, utm_source: 'newsletter', utm_medium: 'email', utm_content: 'decision' })
  assert.equal(devQuery(newsletter, 'staff'), '?utm_source=newsletter&utm_medium=email&utm_campaign=liftag_dev&utm_content=decision&example=staff')
  assert.equal(devQuery(devCampaign(params, true), 'sync'), '?example=sync')
  assert.equal(devQuery(devCampaign({}), 'other'), '')
})
