import assert from 'node:assert/strict'
import { test } from 'node:test'
import { BARS, loadBar, nextLoadAbove, PLATES, warmUpSets } from '../utils/plateMath.ts'
import { START_LIFTS, startWeight, startWeights, validBodyweightKg } from '../utils/startingWeight.ts'

test('plate loads match the common weights people know', () => {
  const kg = (target: number, bar = 20) => loadBar(target, bar, PLATES.kg)
  const lb = (target: number) => loadBar(target, 45, PLATES.lb)
  assert.deepEqual(kg(100).perSide, [25, 15])
  assert.deepEqual(kg(60).perSide, [20])
  assert.deepEqual(kg(140).perSide, [25, 25, 10])
  assert.deepEqual(kg(62.5).perSide, [20, 1.25])
  assert.deepEqual(kg(100, 15).total, 100)
  assert.deepEqual(lb(135).perSide, [45])
  assert.deepEqual(lb(225).perSide, [45, 45])
  assert.deepEqual(lb(185).perSide, [45, 25])
  assert.deepEqual(kg(20), { perSide: [], total: 20, exact: true })
})

test('an impossible target is bracketed by the nearest loads', () => {
  const load = loadBar(101, 20, PLATES.kg)
  assert.deepEqual([load.total, load.exact, nextLoadAbove(101, 20, PLATES.kg)], [100, false, 102.5])
  const without = PLATES.kg.filter(plate => plate !== 2.5 && plate !== 1.25)
  assert.deepEqual([loadBar(67, 20, without).total, nextLoadAbove(67, 20, without)], [60, 70])
  assert.equal(nextLoadAbove(12, 20, PLATES.kg), 20)
  assert.equal(nextLoadAbove(100, 20, []), null)
})

test('with any set of plates the answer matches trying every combination', () => {
  for (const unit of ['kg', 'lb'] as const) {
    const sizes = PLATES[unit]
    const bar = BARS[unit][0]!
    for (let mask = 1; mask < 1 << sizes.length; mask++) {
      const plates = sizes.filter((_, index) => mask & 1 << index)
      const limit = 120
      const fewest = new Map([[0, 0]])
      for (let weight = 0; weight <= limit; weight += 0.25) {
        for (const plate of plates) {
          const before = fewest.get(weight - plate)
          if (before !== undefined && before + 1 < (fewest.get(weight) ?? Infinity)) fewest.set(weight, before + 1)
        }
      }
      const loads = [...fewest.keys()].sort((a, b) => a - b)
      for (const side of [7, 15, 30, 42.5, 60, 61]) {
        const target = bar + 2 * side
        const below = loads.filter(load => load <= side).at(-1)!
        const load = loadBar(target, bar, plates)
        assert.deepEqual([load.total, load.perSide.length], [bar + 2 * below, fewest.get(below)], `${target} ${unit} with ${plates}`)
        assert.equal(nextLoadAbove(target, bar, plates), bar + 2 * loads.find(load => load >= side)!, `above ${target} ${unit} with ${plates}`)
      }
    }
  }
})

test('every loadable target is loaded exactly', () => {
  for (const unit of ['kg', 'lb'] as const) {
    const step = Math.min(...PLATES[unit]) * 2
    for (const bar of BARS[unit]) {
      for (let target = bar; target <= 300; target += step) assert.ok(loadBar(target, bar, PLATES[unit]).exact, `${target} ${unit} on ${bar}`)
    }
  }
})

test('warm-up sets climb and stay below the work weight', () => {
  assert.deepEqual(warmUpSets(100, 20, PLATES.kg).map(set => [set.load.total, set.reps]), [[20, 10], [50, 5], [70, 3], [85, 2]])
  assert.deepEqual(warmUpSets(20, 20, PLATES.kg), [])
  for (let work = 22.5; work <= 250; work += 2.5) {
    const loads = warmUpSets(work, 20, PLATES.kg).map(set => set.load.total)
    assert.ok(loads.every((load, index) => load < work && (index === 0 || load > loads[index - 1]!)), `${work}: ${loads}`)
  }
})

test('starting weights are loads that exist and grow with body weight and experience', () => {
  for (const lift of START_LIFTS) {
    for (const sex of ['female', 'male'] as const) {
      for (const unit of ['kg', 'lb'] as const) {
        const at = (bodyweightKg: number, experience: 'never' | 'returning' = 'never') => startWeight(lift, { bodyweightKg, sex, experience, unit }).weight
        assert.ok(at(50) <= at(70) && at(70) <= at(110), lift.exercise)
        assert.ok(at(70) <= at(70, 'returning'), lift.exercise)
        const step = unit === 'kg' ? { stack: 5, plates: 5, dumbbell: 1, barbell: 2.5 } : { stack: 10, plates: 10, dumbbell: 2.5, barbell: 5 }
        assert.equal(at(70) % step[lift.kind], 0, `${lift.exercise} ${at(70)} ${unit}`)
      }
    }
  }
  const results = startWeights({ bodyweightKg: 60, sex: 'female', experience: 'never', unit: 'kg' })
  assert.ok(results.filter(result => result.belowBar).every(result => result.lift.kind === 'barbell'))
  assert.ok(results.some(result => result.belowBar), 'a light beginner is told when the empty bar is too heavy')
})

test('body weight limits reject typos', () => {
  for (const value of [null, undefined, Number.NaN, 0, 34, 201, Infinity]) assert.equal(validBodyweightKg(value), false)
  for (const value of [35, 70.5, 200]) assert.equal(validBodyweightKg(value), true)
})
