import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { PublicRoutine, RoutineExercise, SetPrescription } from '../types/discovery.ts'
import {
  normalizeFeaturedWorkouts,
  normalizePlanDetail,
  normalizeWorkoutsGym,
  routineNormalizer,
} from '../utils/discoveryData.ts'
import { gymHoursToday } from '../utils/gymHours.ts'
import {
  appTargetPath,
  distinctCovers,
  estimateRoutineMinutes,
  exerciseDose,
  gymBranding,
  nameInitials,
  planSpan,
  planTrainingSlots,
  routineCard,
  routineFocus,
  withWorkoutCover,
  workoutFocusFilters,
  workoutMuscles,
} from '../utils/gymWorkouts.ts'
import { doseText, planRhythmText, weekdayInitials, workoutDuration } from '../utils/gymWorkoutsCopy.ts'
import {
  catalogFixtureIds,
  discoveryIds,
  fixtureFeaturedWorkouts,
  fixtureGym,
  fixturePlan,
} from './fixtures/discovery.ts'

const sets = (count: number, set: SetPrescription = { reps: '10' }) => Array.from({ length: count }, () => set)
function exercise(muscle: string | null, count = 3, extra: Partial<RoutineExercise> = {}): RoutineExercise {
  return {
    id: `${muscle}-${count}-${Math.random()}`,
    templateId: null,
    name: 'Exercise',
    description: null,
    instructions: null,
    image: null,
    videos: [],
    muscles: muscle ? [muscle] : [],
    groupId: null,
    notes: null,
    sets: sets(count),
    ...extra,
  }
}
function routine(exercises: RoutineExercise[], extra: Partial<PublicRoutine> = {}): PublicRoutine {
  return {
    id: 'routine',
    name: 'Routine',
    description: null,
    image: null,
    author: 'Author',
    authorAvatar: null,
    authorTrainer: false,
    duration: null,
    difficulty: null,
    muscles: [],
    rating: null,
    ratingCount: null,
    copyCount: null,
    exercises,
    groups: [],
    ...extra,
  }
}

test('a workout is named for the half of the body that takes its sets', () => {
  const focus = (...exercises: RoutineExercise[]) => routineFocus({ exercises })
  assert.equal(focus(exercise('chest'), exercise('back'), exercise('biceps')), 'upper')
  assert.equal(focus(exercise('quadriceps'), exercise('glutes')), 'lower')
  // A leg day keeps its name with one upper-body finisher.
  assert.equal(focus(exercise('quadriceps', 4), exercise('glutes', 4), exercise('hamstrings', 3), exercise('triceps', 3)), 'lower')
  // Workouts their authors call full body put about a fifth of the sets on the legs.
  assert.equal(focus(exercise('back', 7), exercise('chest', 7), exercise('shoulders', 7), exercise('glutes', 6)), 'full')
  assert.equal(focus(exercise('chest', 9), exercise('quadriceps', 6), exercise('abs', 3)), 'full')
  // One token leg set does not make an upper-body day a full-body one.
  assert.equal(focus(exercise('chest', 10), exercise('back', 10), exercise('calves', 2)), 'upper')
  assert.equal(focus(exercise('abs', 4), exercise('abs', 4)), 'core')
  assert.equal(focus(exercise('abs', 12), exercise('chest', 3)), 'core')
  // Cardio and uncategorised exercises say nothing about a body region.
  assert.equal(focus(exercise('cardio'), exercise(null)), null)
  // An exercise without prescribed sets still counts once.
  assert.equal(focus(exercise('quadriceps', 0), exercise('glutes', 0)), 'lower')
})

test('a missing duration is estimated from the prescribed work and rest', () => {
  const estimate = (...exercises: RoutineExercise[]) => estimateRoutineMinutes({ exercises })
  assert.equal(estimate(), null)
  assert.equal(estimate(exercise('chest', 0)), null)
  // 12 sets of an assumed 40 s with an assumed 90 s rest: 26 minutes, shown to the nearest five.
  assert.equal(estimate(exercise('chest', 12)), 25)
  // Prescribed figures replace the assumptions: 10 sets of 60 s work and 120 s rest.
  assert.equal(estimate(exercise('cardio', 10, { sets: sets(10, { durationSeconds: 60, restSeconds: 120 }) })), 30)
  assert.equal(estimate(exercise('abs', 1, { sets: sets(1, { durationSeconds: 20, restSeconds: 0 }) })), 5)

  const estimated = routineCard(routine([exercise('chest', 12)]))
  assert.deepEqual([estimated.duration, estimated.durationEstimated], [25, true])
  const stated = routineCard(routine([exercise('chest', 12)], { duration: 50 }))
  assert.deepEqual([stated.duration, stated.durationEstimated], [50, false])
  assert.equal(workoutDuration(estimated, 'en')?.text, '~25 min')
  assert.ok(workoutDuration(estimated, 'en')?.label, 'an estimate is announced as one')
  assert.deepEqual(workoutDuration(stated, 'en'), { text: '50 min' })
  assert.equal(workoutDuration({ duration: null, durationEstimated: true }, 'en'), null)
})

test('a card is built from exercise photos and no two cards lead with the same one', () => {
  const photo = (name: string) => `https://cdn.example/${name}.webp`
  const card = (...names: string[]) =>
    routineCard(routine(names.map((name) => exercise('chest', 3, { image: photo(name) })), { image: photo('author-upload') }))
  const cards = distinctCovers([
    card('squat', 'press', 'row', 'curl', 'squat'),
    card('squat', 'press'),
    card('squat'),
    routineCard(routine([exercise('chest')])),
  ])
  assert.deepEqual(cards[0]!.images, ['squat', 'press', 'row'].map(photo), 'three photos, duplicates dropped')
  assert.deepEqual(cards[1]!.images, [photo('press'), photo('squat')], 'the next unused photo leads')
  assert.deepEqual(cards[2]!.images, [photo('squat')], 'a workout with one photo keeps it')
  assert.deepEqual(cards[3]!.images, [])
  assert.ok(cards.every((item) => !item.images.includes(photo('author-upload'))))
  assert.deepEqual([cards[0]!.exerciseCount, cards[0]!.setCount], [5, 15])
})

test('workout details keep the list cover only if it is still in the current routine', () => {
  const card = (...images: string[]) => routineCard(routine(images.map((image) => exercise('chest', 3, { image }))))
  const pick = distinctCovers([card('squat'), card('squat', 'press')])[1]!
  const cover = pick.images[0]
  assert.equal(cover, 'press')
  const current = card('squat', 'row', 'curl', 'press')
  assert.deepEqual(withWorkoutCover(current, cover).images, ['press', 'squat', 'row'])
  assert.deepEqual(withWorkoutCover(card('row'), cover).images, ['row'])
  assert.deepEqual(withWorkoutCover(card(), cover).images, [])
  assert.deepEqual(withWorkoutCover(current).images, ['squat', 'row', 'curl'])
})

test('the body-part filter appears only when it would split a long list', () => {
  const cards = (...focuses: (string | null)[]) =>
    focuses.map((focus) => ({ ...routineCard(routine([])), focus }) as ReturnType<typeof routineCard>)
  assert.deepEqual(workoutFocusFilters(cards('upper', 'upper', 'lower', 'lower', 'full')), [], 'five is a short list')
  assert.deepEqual(workoutFocusFilters(cards('upper', 'upper', 'upper', 'upper', 'upper', 'upper')), [], 'one group')
  assert.deepEqual(workoutFocusFilters(cards('lower', 'upper', 'lower', 'upper', 'full', null)), [
    { focus: 'full', count: 1 },
    { focus: 'upper', count: 2 },
    { focus: 'lower', count: 2 },
  ])
})

test('an exercise is summarised as sets of an amount, without the author’s weights', () => {
  const dose = (list: SetPrescription[]) => exerciseDose({ sets: list })
  assert.deepEqual(dose([{ reps: '8-12', weightKg: 60, restSeconds: 90 }, { reps: '8-12', weightKg: 70, restSeconds: 90 }]), {
    sets: 2,
    reps: '8–12',
    duration: null,
    rest: 90,
  })
  assert.equal(dose([{ reps: '12' }, { reps: '10' }, { reps: '8' }]).reps, '8–12', 'a pyramid reads as its range')
  assert.equal(dose([{ reps: '8-12' }, { reps: '8-12' }, { reps: '6' }]).reps, '6–12')
  assert.equal(dose([{ reps: '10' }, { reps: '6 – 8' }, { reps: '12-15' }]).reps, '6–15')
  assert.equal(dose([{ reps: '10' }, { reps: '10' }]).reps, '10')
  assert.equal(dose([{ reps: 'AMRAP' }, { reps: '10' }]).reps, 'AMRAP', 'free text is not turned into a range')
  assert.deepEqual(dose([{ durationSeconds: 30 }, { durationSeconds: 30 }]), { sets: 2, reps: null, duration: 30, rest: null })
  // A superset member rests only after the round: zero is no rest.
  assert.equal(dose([{ reps: '10', restSeconds: 0 }]).rest, null)

  assert.deepEqual(doseText(dose([{ reps: '8-12', restSeconds: 180 }, { reps: '8-12', restSeconds: 180 }]), 'en'), {
    amount: '2 × 8–12',
    rest: 'rest 3 min',
  })
  assert.deepEqual(doseText(dose([{ durationSeconds: 600 }]), 'en'), { amount: '10 min', rest: null })
  assert.deepEqual(doseText(dose([{ durationSeconds: 45, restSeconds: 75 }, { durationSeconds: 45 }]), 'en'), {
    amount: '2 × 45 s',
    rest: 'rest 75 s',
  })
  assert.equal(doseText(dose([{ rpe: 8 }, { rpe: 8 }, { rpe: 8 }]), 'en').amount, '3 sets')
  assert.ok(!JSON.stringify(doseText(dose([{ reps: '5', weightKg: 140 }]), 'en')).includes('140'))
})

test('the logo and cover a gym chose reach its workouts page', () => {
  const chosen = { logoUrl: 'https://cdn.example/logo.webp', coverUrl: 'https://cdn.example/cover.jpg' }
  const gym = normalizeWorkoutsGym({ ...fixtureGym(), ...chosen })
  assert.equal(gym.logo, chosen.logoUrl)
  assert.equal(gym.cover, chosen.coverUrl)
  // Anything that is not a web address is dropped, and the gallery answers instead.
  const unsafe = normalizeWorkoutsGym({ ...fixtureGym(), logoUrl: 'javascript:alert(1)', coverUrl: '' })
  assert.deepEqual([unsafe.logo, unsafe.cover], [normalizeWorkoutsGym(fixtureGym()).logo, normalizeWorkoutsGym(fixtureGym()).cover])
})

test('a gym without a chosen logo and cover gets them from its gallery', () => {
  const image = (url: string) => ({ type: 'image' as const, url, posterUrl: null })
  const video = { type: 'video' as const, url: 'https://cdn.example/tour.mp4', posterUrl: null }
  assert.deepEqual(gymBranding([image('https://cdn.example/logo.PNG?v=2'), video, image('https://cdn.example/floor.jpg')]), {
    logo: 'https://cdn.example/logo.PNG?v=2',
    cover: 'https://cdn.example/floor.jpg',
  })
  // A gallery that opens with a photograph has no logo to show.
  assert.deepEqual(gymBranding([image('https://cdn.example/floor.jpg'), image('https://cdn.example/mark.svg')]), {
    logo: null,
    cover: 'https://cdn.example/floor.jpg',
  })
  // Only graphics: the first is the logo and the next stands in as the cover.
  assert.deepEqual(gymBranding([image('https://cdn.example/a.png'), image('https://cdn.example/b.png')]), {
    logo: 'https://cdn.example/a.png',
    cover: 'https://cdn.example/b.png',
  })
  assert.deepEqual(gymBranding([image('https://cdn.example/a.png')]), { logo: 'https://cdn.example/a.png', cover: null })
  assert.deepEqual(gymBranding([video]), { logo: null, cover: null })
  // What the gym chose wins. Its leading graphic is then free to be the cover.
  const chosen = { logo: 'https://cdn.example/logo.webp', cover: 'https://cdn.example/cover.jpg' }
  assert.deepEqual(gymBranding([image('https://cdn.example/a.png'), image('https://cdn.example/floor.jpg')], chosen), chosen)
  assert.deepEqual(gymBranding([image('https://cdn.example/a.png')], { logo: chosen.logo, cover: null }), {
    logo: chosen.logo,
    cover: 'https://cdn.example/a.png',
  })
  assert.equal(nameInitials('365 Fit&Co Eurovea'), '3F')
  assert.equal(nameInitials('železo & oceľ'), 'ŽO')
  assert.equal(nameInitials('Powerhouse'), 'P')
  assert.equal(nameInitials('  '), '')
})

test('a featured selection keeps staff order, mixes kinds and drops rows it cannot read', () => {
  const muscle = (id: string) => (id === catalogFixtureIds.category ? 'chest' : undefined)
  const workouts = normalizeFeaturedWorkouts(fixtureFeaturedWorkouts(), muscle)
  assert.deepEqual(
    workouts.map((card) => [card.kind, card.name]),
    [
      ['routine', 'Superset preview'],
      ['plan', 'Three-day base'],
      ['routine', 'Leg day'],
      ['routine', 'Chest day'],
      ['routine', 'Quad focus'],
      ['routine', 'Press day'],
      ['routine', 'Heavy legs'],
    ],
  )
  const cards = workouts.filter((card) => card.kind === 'routine')
  // List rows carry only a category ID for the muscle; the lookup turns it into a body region.
  assert.deepEqual(
    cards.map((card) => card.focus),
    [null, 'lower', 'upper', 'lower', 'upper', 'lower'],
  )
  const unresolved = normalizeFeaturedWorkouts(fixtureFeaturedWorkouts())[3]!
  assert.equal(unresolved.kind === 'routine' && unresolved.focus, null, 'without the catalog the filter is lost, not the workout')
  assert.deepEqual(workoutFocusFilters(cards).map((filter) => filter.focus), ['upper', 'lower'])
  assert.deepEqual([cards[1]!.author.trainer, cards[0]!.author.trainer], [false, false])
  const hidden = { id: 'hidden', name: 'Hidden', visibility: 'private' }
  assert.deepEqual(normalizeFeaturedWorkouts({ data: [{ kind: 'routine', routine: hidden }] }), [])
  assert.deepEqual(normalizeFeaturedWorkouts({ data: null }), [])
  assert.deepEqual(normalizeFeaturedWorkouts(null), [])
  // The row normaliser stays usable as an Array.map callback next to its factory.
  assert.equal(fixtureFeaturedWorkouts().data.slice(2, 4).map((entry) => entry.routine).map(routineNormalizer(muscle)).length, 2)
})

test('a plan is laid out on the pattern it repeats in', () => {
  const weekly = normalizePlanDetail(fixturePlan())
  assert.deepEqual(weekly.rhythm, { kind: 'weekly' })
  // Monday is slot 0, the withdrawn day is gone, and a private day keeps its name but not its content.
  assert.deepEqual(
    weekly.days.map((day) => [day.slot, day.name, day.viewable]),
    [
      [0, 'Plan day pull', true],
      [2, 'Members only legs', false],
      [4, 'Superset preview', true],
    ],
  )
  assert.deepEqual([weekly.days[0]!.routineId, weekly.exerciseCount], [discoveryIds.planRoutine, 9])
  assert.deepEqual([planSpan(weekly), [...planTrainingSlots(weekly)]], [7, [0, 2, 4]])
  assert.equal(planRhythmText(weekly, 'en'), '3× a week')

  const day = (schedule: Record<string, unknown>, name: string) => ({
    routineId: `${name}-id`,
    routine: { name, exerciseCount: 4, targetMuscles: [], visibility: 'public' },
    schedule,
  })
  const rotation = (first: string) => ({ type: 'every_n_days', interval: 5, first_occurrence: first })
  const cycle = normalizePlanDetail({
    id: 'cycle',
    name: 'Rotation',
    items: [day(rotation('2026-05-28'), 'C'), day(rotation('2026-05-26'), 'A'), day(rotation('2026-05-27'), 'B')],
  })
  assert.deepEqual(cycle.rhythm, { kind: 'cycle', length: 5 })
  assert.deepEqual(cycle.days.map((item) => [item.slot, item.name]), [[0, 'A'], [1, 'B'], [2, 'C']])
  assert.equal(planSpan(cycle), 5)
  assert.equal(planRhythmText(cycle, 'en'), '3 workouts · 5-day cycle')

  // Sunday arrives as 7 from the API and as 0 from older rows.
  const sundays = normalizePlanDetail({ id: 'sun', name: 'Sundays', items: [day({ type: 'weekly', day: 7 }, 'A'), day({ type: 'weekly', day: 0 }, 'B')] })
  assert.deepEqual(sundays.days.map((item) => item.slot), [6, 6])
  // Entries that follow no single pattern are listed in the author's order, with no strip to draw.
  const mixed = normalizePlanDetail({ id: 'mix', name: 'Mixed', items: [day({ type: 'weekly', day: 2 }, 'A'), day({ type: 'once' }, 'B')] })
  assert.deepEqual([mixed.rhythm, planSpan(mixed), mixed.days.map((item) => item.name)], [null, null, ['A', 'B']])
  assert.equal(planRhythmText(mixed, 'en'), '2 workouts')
  assert.deepEqual(normalizePlanDetail({ id: 'empty', name: 'Empty' }).days, [])
  assert.deepEqual([weekdayInitials('en')[0], weekdayInitials('sk')[0], weekdayInitials('sk').length], ['Mo', 'Po', 7])
})

test('helpers for what the page shows around a workout', () => {
  assert.deepEqual(workoutMuscles(['cardio', 'chest', 'back', 'abs'], 2), ['chest', 'back'])
  assert.deepEqual(workoutMuscles(['cardio']), ['cardio'], 'cardio is named when it is all there is')
  assert.equal(appTargetPath({ kind: 'routine', id: 'abc' }), '/routines/abc')
  assert.equal(appTargetPath({ kind: 'plan', id: 'abc' }), '/plans/abc')

  const gym = {
    timezone: 'Europe/Bratislava',
    hours: [
      { day: 0, open: '06:00', close: '22:00' },
      { day: 5, open: '08:00', close: '20:00' },
    ],
  }
  // Monday 23:30 UTC is already Tuesday in Bratislava, a day this gym lists no hours for.
  assert.deepEqual(gymHoursToday(gym, new Date('2026-09-14T10:00:00Z')), gym.hours[0])
  assert.equal(gymHoursToday(gym, new Date('2026-09-14T23:30:00Z')), 'closed')
  assert.deepEqual(gymHoursToday(gym, new Date('2026-09-19T10:00:00Z')), gym.hours[1])
  assert.equal(gymHoursToday({ ...gym, hours: [] }, new Date()), null)
  assert.equal(gymHoursToday({ ...gym, timezone: null }, new Date()), null)
})
