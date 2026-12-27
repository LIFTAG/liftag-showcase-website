import assert from 'node:assert/strict'
import { test } from 'node:test'
import { devGuide } from '../content/dev/guide.ts'
import { duration, exampleMonth, pilotChange, staffTime, supplierWorksheet } from '../utils/devGuideWorksheet.ts'

test('staff time uses real minutes and distinguishes a missing pilot from a zero-minute result', () => {
  assert.deepEqual(staffTime(exampleMonth), { total: 780, compared: null, difference: null })
  assert.equal(staffTime({ ...exampleMonth, minutes: 30 }).total, 1560)
  assert.deepEqual(staffTime({ ...exampleMonth, pilot: 0 }), { total: 780, compared: 0, difference: -780 })
  assert.deepEqual(staffTime({ ...exampleMonth, pilot: 17 }), { total: 780, compared: 884, difference: 104 })
  assert.deepEqual(staffTime({ minutes: 240, clubs: 50, days: 31, pilot: 240 }),
    { total: 372000, compared: 372000, difference: 0 })
  assert.equal(duration(0, 'sk'), '0 h')
  assert.equal(duration(1, 'en'), '1 min')
  assert.equal(duration(61, 'en'), '1 h 1 min')
})

test('the supplier sheet keeps selected checks through language changes without a campaign URL or assumed savings', () => {
  for (const locale of ['en', 'sk'] as const) {
    const copy = devGuide[locale]
    const checked = ['0.1', '2.0']
    const result = supplierWorksheet(copy, locale, checked, exampleMonth)
    assert.ok(result.includes('https://liftag.fit' + (locale === 'sk' ? '/sk' : '') + '/dev/gym-software-guide\r\n'))
    assert.ok(result.includes(copy.situation))
    assert.ok(result.includes('[x] ' + copy.sections[0]!.points[1]))
    assert.ok(result.includes('[x] ' + copy.sections[2]!.points[0]))
    assert.ok(result.includes('[ ] ' + copy.sections[2]!.points[2]))
    assert.equal(result.match(/^\[x\]/gm)?.length, 2)
    assert.equal(result.match(/^\[ \]/gm)?.length, 7)
    assert.ok(result.includes('13 h'))
    assert.ok(!result.includes(copy.trial.compared))
    assert.doesNotMatch(result, /utm_|example=/)
    const slower = supplierWorksheet(copy, locale, checked, { ...exampleMonth, pilot: 17 })
    assert.ok(slower.includes('14 h 44 min'))
    assert.ok(slower.includes('1 h 44 min ' + copy.trial.more))
    const faster = supplierWorksheet(copy, locale, checked, { ...exampleMonth, pilot: 10 })
    assert.ok(faster.includes('4 h 20 min ' + copy.trial.fewer))
    assert.equal(pilotChange(0, copy.trial, locale), copy.trial.equal)
  }
})
