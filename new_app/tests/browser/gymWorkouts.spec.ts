import { expect, test, type Page } from '@playwright/test'
import { discoveryIds as ids } from '../fixtures/discovery'

// Uses the discovery fixture server: a gym with one plan and six workouts, three of them leg days.
const workouts = `/sk/gyms/fixture-gym--${ids.gym}/workouts`
const workout = `${workouts}/${ids.routine}`

/**
 * A workout page's sheets open only once its script has loaded. Pressing an
 * exercise until its sheet opens proves the page is live, and is safe to repeat.
 */
async function hydrated(page: Page) {
  const exercise = page.getByRole('button', { name: /Overridden pulldown/ })
  const sheet = page.getByRole('dialog')
  await expect(async () => {
    if (!(await sheet.isVisible())) await exercise.click()
    await expect(sheet).toBeVisible({ timeout: 1_000 })
  }).toPass()
  await page.keyboard.press('Escape')
  await expect(sheet).toHaveCount(0)
}

test('the poster link opens the gym’s workouts in the gym’s language', async ({ page }) => {
  await page.goto(`/gyms/${ids.gym}/workouts`)
  await expect(page).toHaveURL(new RegExp(`${workouts}$`))
  await expect(page.locator('html')).toHaveAttribute('lang', 'sk')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Čo budeš dnes trénovať?')
  await expect(page.getByText('Vitaj vo fitku Testovacie fitko')).toBeVisible()
  // The gym's first pick leads, its plan has a shelf, and the page has no site navigation to wander off into.
  await expect(page.locator('.gw-feat').getByRole('heading')).toHaveText('Superset preview')
  await expect(page.locator('.gw-plan').getByRole('heading')).toHaveText('Three-day base')
  await expect(page.locator('.site-nav')).toHaveCount(0)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0)
})

test('a visitor filters the list, opens a workout and steps through its exercises', async ({ page }) => {
  await page.goto(workouts)
  const list = page.locator('.gw-home__list')
  await expect(list.getByRole('link')).toHaveCount(6)
  const legs = page.getByRole('button', { name: /Nohy a zadok/ })
  // A filter answers once the page's script has loaded, so press until it does.
  await expect(async () => {
    if ((await legs.getAttribute('aria-pressed')) !== 'true') await legs.click()
    await expect(legs).toHaveAttribute('aria-pressed', 'true', { timeout: 1_000 })
  }).toPass()
  await expect(list.getByRole('heading')).toHaveText(['Leg day', 'Quad focus', 'Heavy legs'])
  await page.getByRole('button', { name: /Všetky/ }).click()
  await list.getByRole('link', { name: /Superset preview/ }).click()

  await expect(page).toHaveURL(new RegExp(`${workout}$`))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Superset preview')
  expect(await page.evaluate(() => window.scrollY), 'a new page starts at its top').toBe(0)
  // What to do and how much, but not the author's own weights.
  const first = page.getByRole('button', { name: /Overridden pulldown/ })
  await expect(first).toContainText('2 × 10')
  await expect(page.locator('.gw-exlist')).not.toContainText('kg')

  await first.click()
  const sheet = page.getByRole('dialog')
  await expect(sheet.getByRole('heading', { level: 2 })).toHaveText('Overridden pulldown')
  await expect(sheet.getByRole('button', { name: 'Predošlý cvik' })).toBeDisabled()
  await sheet.getByRole('button', { name: 'Ďalší cvik' }).click()
  await expect(sheet.getByRole('heading', { level: 2 })).toHaveText('Custom row')
  await expect(sheet).toContainText('Keep this note.')
  await expect(sheet).toContainText('2 × 6–12')
  await sheet.getByRole('button', { name: 'Ďalší cvik' }).click()
  // The last exercise hands back to the workout instead of leading nowhere.
  await sheet.getByRole('button', { name: 'Späť na tréning' }).click()
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(first).toBeFocused()
  expect(await page.evaluate(() => document.body.style.overflow), 'the page scrolls again').toBe('')

  await page.getByRole('link', { name: 'Späť na tréningy tohto fitka' }).click()
  await expect(page).toHaveURL(new RegExp(`${workouts}$`))
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Čo budeš dnes trénovať?')
})

test('a plan shows its week and opens only the days its author made public', async ({ page }) => {
  await page.goto(`${workouts}/${ids.plan}`)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Three-day base')
  const days = page.locator('.gw-day')
  await expect(days).toHaveCount(3)
  await expect(days.nth(1)).toContainText('Members only legs')
  await expect(days.nth(1)).toContainText('V apke')
  await expect(page.locator('.gw-sched').getByRole('link')).toHaveCount(2)
  await page.getByRole('link', { name: /Plan day pull/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Plan day pull')
  await expect(page.getByRole('link', { name: 'Súčasť plánu Three-day base' })).toBeVisible()
  // Back from a plan's day is the plan, not the gym's whole list.
  await page.getByRole('link', { name: 'Späť na plán' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Three-day base')
})

test('a featured day keeps its plan and the plan’s back link still goes to the list', async ({ page }) => {
  await page.goto(`${workouts}/${ids.plan}`)
  await page.getByRole('link', { name: /Superset preview/ }).click()
  await expect(page).toHaveURL(`${workout}?plan=${ids.plan}`)
  await hydrated(page)
  await expect(page.getByRole('link', { name: 'Späť na plán' })).toHaveAttribute('href', `${workouts}/${ids.plan}`)
  await page.getByRole('link', { name: 'Súčasť plánu Three-day base' }).click()
  await page.getByRole('link', { name: 'Späť na tréningy tohto fitka' }).click()
  await expect(page).toHaveURL(workouts)
})

test('today’s hours follow midnight at the gym while the page stays open', async ({ page }) => {
  // Monday 23:58 in Bratislava. Tuesday has no opening hours.
  await page.clock.install({ time: new Date('2026-09-14T21:58:00Z') })
  await page.goto(`/gyms/second-gym--${ids.otherGym}/workouts`)
  const card = page.locator('.gw-gymcard')
  await expect(card).toContainText('Open today 06:00 – 22:00')
  await page.clock.fastForward('03:00')
  await expect(card).toContainText('Closed today')
})

test('the app sheet leads to the store on a phone and to the phone on a desktop', async ({ page, isMobile }) => {
  await page.goto(workout)
  // Until the page's script has loaded, the way into the app is a plain link to the handoff page.
  const open = page.getByRole('link', { name: 'Trénovať v apke LIFTAG' })
  await expect(open).toHaveAttribute('href', `/routines/${ids.routine}?lang=sk`)
  await hydrated(page)
  await open.click()
  const sheet = page.getByRole('dialog')
  await expect(sheet.getByRole('heading', { level: 2 })).toContainText('Superset preview')
  if (isMobile) {
    await expect(sheet.locator('.gw-ins__store')).toHaveAttribute('href', /^https:\/\/(apps\.apple\.com|play\.google\.com)\//)
    await expect(sheet.getByRole('link', { name: /Otvoriť v apke/ })).toHaveAttribute('href', `/routines/${ids.routine}?lang=sk`)
  } else {
    await expect(sheet.getByRole('img', { name: /QR kód/ })).toBeVisible()
    await expect(sheet.getByRole('link', { name: /App Store/ })).toBeVisible()
  }
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(open).toBeFocused()

  // It also opens over an exercise, and each sheet hands focus back to what opened it.
  const exercise = page.getByRole('button', { name: /Overridden pulldown/ })
  await exercise.click()
  const log = page.getByRole('button', { name: 'Zaznamenať tento cvik v apke' })
  await log.click()
  await expect(page.getByRole('heading', { level: 2, name: /Superset preview/ })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(log).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(exercise).toBeFocused()
})

test('on a phone the install bar follows the page, and a returning visitor finds their workout waiting', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'The install bar and the store path exist only on a phone.')
  await page.goto(workouts)
  const dock = page.locator('.gw-dock')
  await expect(dock).toBeHidden()
  await page.getByRole('heading', { name: /Tréningové plány/ }).scrollIntoViewIfNeeded()
  await expect(dock).toBeVisible()
  // Next to the page's own install button the bar steps aside.
  await page.locator('.gw-app').scrollIntoViewIfNeeded()
  await expect(dock).toBeHidden()
  await expect(page.getByText('Už máš apku?')).toHaveCount(0)

  // Leaving for the store with a workout is remembered in this browser only.
  await page.route(/apps\.apple\.com|play\.google\.com/, (route) => route.fulfill({ status: 204 }))
  await page.goto(workout)
  await hydrated(page)
  await page.getByRole('link', { name: 'Trénovať v apke LIFTAG' }).click()
  await page.getByRole('dialog').locator('.gw-ins__store').click()
  await page.goto(workouts)
  const banner = page.locator('.gw-resume')
  await expect(banner).toContainText('Superset preview')
  await expect(banner.getByRole('link', { name: /Otvoriť v apke/ })).toHaveAttribute('href', `/routines/${ids.routine}?lang=sk`)
  await banner.getByRole('button', { name: 'Zavrieť' }).click()
  await expect(banner).toHaveCount(0)
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(banner).toHaveCount(0)
})

test('a gym that has picked nothing yet still has a page, and it says so', async ({ page }) => {
  await page.goto(`/gyms/second-gym--${ids.otherGym}/workouts`)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('No workouts here yet')
  await expect(page.locator('.gw-row, .gw-feat, .gw-plan')).toHaveCount(0)
  await expect(page.getByRole('link', { name: /Gym profile/ })).toHaveAttribute('href', `/gyms/second-gym--${ids.otherGym}`)
})
