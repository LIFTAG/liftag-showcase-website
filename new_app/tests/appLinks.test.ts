import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { discoveryIds as ids } from './fixtures/discovery.ts'

// iOS opens the app, instead of the website, for the paths this file lists.
// The app can open a gym by its ID and nothing else, so of a gym's addresses
// only the poster's link may be handed over.
const association = JSON.parse(readFileSync(new URL('../public/.well-known/apple-app-site-association', import.meta.url), 'utf8'))
const paths: string[] = association.applinks.details.flatMap((detail: { paths: string[] }) => detail.paths)
/** `*` is any run of characters and `?` any one, as Apple reads them. */
const pattern = (path: string) => new RegExp(`^${path.replace(/[.+^${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*').replaceAll('?', '.')}$`)
const opensApp = (path: string) => paths.some(candidate => pattern(candidate).test(path))

test('the poster link opens the app, and every other address of a gym stays on the website', () => {
  assert.equal(opensApp(`/gyms/${ids.gym}/workouts`), true)
  for (const path of [
    `/gyms/fixture-gym--${ids.gym}/workouts`,
    '/gyms/365-fit-co-eurovea/workouts',
    `/sk/gyms/${ids.gym}/workouts`,
    `/gyms/${ids.gym}/workouts/${ids.plan}`,
    `/gyms/${ids.gym}`,
    `/gyms/${ids.gym}/equipment`,
    '/gyms',
  ]) assert.equal(opensApp(path), false, path)
})

test('the links the app already opens are untouched', () => {
  for (const path of [`/qr/${ids.gym}`, `/routines/${ids.routine}`, `/plans/${ids.plan}`, '/trainer-invites/abc', '/auth/callback']) {
    assert.equal(opensApp(path), true, path)
  }
  assert.equal(opensApp('/explore'), false)
})
