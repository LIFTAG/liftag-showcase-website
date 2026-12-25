import assert from 'node:assert/strict'
import { test } from 'node:test'
import { TRAINING_EXERCISES } from '../content/training/exercises.ts'
import {
  answersFromQuery, answersToQuery, DEFAULT_ANSWERS, focusChangesPlan, generatePlan, PLAN_DAYS, PLAN_FOCUSES, PLAN_GEARS, PLAN_GOALS, PLAN_LEVELS, PLAN_MINUTES,
  type PlanAnswers,
} from '../utils/planGenerator.ts'

const everyAnswer: PlanAnswers[] = PLAN_GOALS.flatMap(goal => PLAN_LEVELS.flatMap(level => PLAN_GEARS.flatMap(gear =>
  PLAN_DAYS.flatMap(days => PLAN_MINUTES.flatMap(minutes => PLAN_FOCUSES.map(focus => ({ goal, level, gear, days, minutes, focus })))))))

const GEAR = {
  machines: ['machine', 'cable', 'smith', 'bodyweight', 'cardio'],
  gym: ['machine', 'cable', 'smith', 'dumbbell', 'barbell', 'bodyweight', 'cardio'],
  dumbbells: ['dumbbell', 'bodyweight'],
  bodyweight: ['bodyweight'],
}

test('every combination of answers gives a usable week', () => {
  assert.equal(everyAnswer.length, 1728)
  for (const answers of everyAnswer) {
    const label = JSON.stringify(answers)
    const plan = generatePlan(answers)
    assert.equal(plan.week.length, 7, label)
    assert.equal(plan.week.filter(day => day !== null).length, plan.answers.days, label)
    for (const day of plan.days) {
      const names = day.slots.map(slot => slot.exercise)
      assert.equal(new Set(names).size, names.length, `${label}: repeated exercise on ${day.key}`)
      assert.ok(names.length >= 3, `${label}: only ${names.length} exercises on ${day.key}`)
      assert.ok(day.minutes <= answers.minutes + 5, `${label}: ${day.key} takes ${day.minutes} min`)
      for (const slot of day.slots) {
        assert.ok(GEAR[answers.gear].includes(TRAINING_EXERCISES[slot.exercise].gear), `${label}: ${slot.exercise}`)
        for (const swap of slot.swaps ?? []) assert.ok(GEAR[answers.gear].includes(TRAINING_EXERCISES[swap].gear), `${label}: swap ${swap}`)
        assert.ok(slot.reps[0] <= slot.reps[1] && slot.sets > 0, label)
      }
    }
  }
})

test('someone new gets no barbell lifts, at most four days, and two alternating sessions on three days', () => {
  for (const answers of everyAnswer.filter(item => item.level === 'new')) {
    const plan = generatePlan(answers)
    assert.ok(plan.answers.days <= 4)
    assert.equal(plan.alternating, answers.days === 3)
    for (const slot of plan.days.flatMap(day => day.slots)) {
      assert.notEqual(TRAINING_EXERCISES[slot.exercise].gear, 'barbell')
      for (const swap of slot.swaps ?? []) assert.notEqual(TRAINING_EXERCISES[swap].gear, 'barbell')
    }
  }
})

test('two- and three-day plans train legs, a push and a pull in every session', () => {
  for (const answers of everyAnswer.filter(item => item.days <= 3 && item.gear !== 'bodyweight')) {
    for (const day of generatePlan(answers).days) {
      const muscles = new Set<string>(day.slots.map(slot => TRAINING_EXERCISES[slot.exercise].muscles[0]))
      const has = (...options: string[]) => options.some(option => muscles.has(option))
      const label = `${JSON.stringify(answers)} ${day.key}: ${[...muscles]}`
      assert.ok(has('quadriceps', 'hamstrings', 'glutes'), label)
      assert.ok(has('chest', 'shoulders'), label)
      assert.ok(has('back'), label)
    }
  }
})

test('a shared link restores the same plan and ignores nonsense', () => {
  for (const answers of everyAnswer.filter((_, index) => index % 37 === 0)) {
    const restored = answersFromQuery(Object.fromEntries(new URLSearchParams(answersToQuery(answers))))
    assert.deepEqual(generatePlan(restored), generatePlan(answers))
  }
  assert.deepEqual(answersFromQuery({ goal: '<script>', days: '9', minutes: '45.5', focus: undefined }), DEFAULT_ANSWERS)
})

test('an extra focus changes the plan, except in short sessions with little equipment', () => {
  const ignored = everyAnswer.filter(answers => answers.focus !== 'balanced' && !focusChangesPlan(answers))
  assert.ok(ignored.every(({ focus, minutes, gear }) => minutes === 30 || (focus === 'upper' && (minutes === 45 || gear === 'bodyweight'))))
  assert.ok(ignored.length < 180, `${ignored.length} plans ignore the focus`)
  assert.ok(everyAnswer.filter(answers => answers.focus === 'balanced').every(answers => !focusChangesPlan(answers)))
})
