import { expect, test } from '@playwright/test'

test('an exercise machine card opens its exercise list in the current language', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [prefix, machine] of [['', 'Fixture Bench'], ['/sk', 'Testovacia lavička']] as const) {
    await page.goto(`${prefix}/exercises/barbell-bench-press`, { waitUntil: 'load' })
    const path = `${prefix}/machines/fixture-bench`
    const card = page.getByRole('link', { name: machine, exact: true })
    await expect(card).toHaveAttribute('href', `${path}#exercises`)
    const navigation = page.waitForRequest(request => request.isNavigationRequest() && new URL(request.url()).pathname === path)
    await card.click()
    await navigation
    await expect(page).toHaveURL(url => url.pathname === path && url.hash === '#exercises')
    await expect(page.getByRole('heading', { name: machine, level: 1, exact: true })).toBeVisible()
    await expect(page.locator('#exercises a')).toHaveCount(1)
    await expect(page.locator('#exercises h2')).toBeInViewport()
  }
})
