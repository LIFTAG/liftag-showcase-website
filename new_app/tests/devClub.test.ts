import { strict as assert } from 'node:assert'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { clubEvent, clubSnapshot, startClub } from '../utils/devClub.ts'

test('the studio agrees with the published sample class and protects its last place', () => {
  const path = new URL('../content/dev/sandbox/v1/clubs/river/classes.json', import.meta.url)
  const [strength] = JSON.parse(readFileSync(path, 'utf8')).classes
  const initial = startClub()
  assert.equal(clubSnapshot(initial).occupied, strength.capacity - strength.spotsLeft)
  assert.equal(clubEvent(initial, 'miss'), initial)
  const booked = clubEvent(initial, 'reserve')
  assert.equal(clubEvent(booked, 'reserve'), booked)
  const missed = clubEvent(booked, 'miss')
  assert.equal(clubEvent(missed, 'reserve'), missed)
  const retried = clubEvent(missed, 'retry')
  assert.deepEqual(clubSnapshot(retried), { ...clubSnapshot(booked), attempts: 2 })
  assert.equal(clubEvent(retried, 'retry'), retried)
  assert.equal(clubSnapshot(retried).occupied, strength.capacity)
  assert.equal(clubSnapshot(retried).waitlist, clubSnapshot(initial).waitlist - 1)
  assert.deepEqual(clubEvent(retried, 'reset'), initial)
})

test('booking a class never grants physical access, and a pass check does not reserve a place', () => {
  const state = clubEvent(startClub(), 'valid')
  assert.equal(clubSnapshot(state).booked, false)
  const reservation = clubEvent(clubEvent(state, 'expired'), 'reserve')
  assert.equal(clubSnapshot(reservation).pass, 'expired')
  assert.equal(clubSnapshot(clubEvent(reservation, 'valid')).booked, true)
  assert.equal(clubSnapshot(clubEvent(reservation, 'reset')).pass, 'idle')
})
