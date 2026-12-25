import { expect, test } from '@playwright/test'

test('a shared workout plan opens with the answers in the link and keeps them', async ({ page }) => {
  await page.goto('/tools/workout-plan-generator?goal=muscle&level=experienced&gear=bodyweight&days=4&minutes=30&focus=balanced&utm_source=share')
  await expect(page.getByRole('radio', { name: 'No weights', exact: true })).toBeChecked()
  await expect(page.getByRole('radio', { name: '30', exact: true })).toBeChecked()

  await page.getByRole('radio', { name: 'Dumbbells', exact: true }).check({ force: true })
  await expect.poll(() => new URL(page.url()).searchParams.get('gear')).toBe('dumbbells')
  expect(new URL(page.url()).searchParams.get('utm_source')).toBe('share')

  await page.reload()
  await expect(page.getByRole('radio', { name: 'Dumbbells', exact: true })).toBeChecked()
  await expect(page.getByRole('radio', { name: '4', exact: true })).toBeChecked()
})

test('switching language keeps the workout plan and its link', async ({ page, isMobile }) => {
  test.skip(isMobile, 'The language menu is the same component on phones.')
  await page.goto('/tools/workout-plan-generator')
  await expect(async () => {
    await page.getByRole('radio', { name: 'No weights', exact: true }).check({ force: true })
    expect(new URL(page.url()).searchParams.get('gear')).toBe('bodyweight')
  }).toPass()
  await page.getByRole('button', { name: /^Language:/ }).click()
  await page.getByRole('option', { name: 'Slovenčina', exact: true }).click()
  await expect.poll(() => new URL(page.url()).pathname).toBe('/sk/tools/workout-plan-generator')
  await expect(page.getByRole('radio', { name: 'S vlastnou váhou', exact: true })).toBeChecked()
  await expect.poll(() => new URL(page.url()).searchParams.get('gear')).toBe('bodyweight')
})

test('the plate calculator finds the plates when some sizes are missing', async ({ page }) => {
  await page.goto('/tools/plate-calculator')
  for (const plate of ['5', '2.5', '1.25']) {
    const button = page.getByRole('button', { name: plate, exact: true })
    await expect(async () => {
      if (await button.getAttribute('aria-pressed') === 'true') await button.click()
      expect(await button.getAttribute('aria-pressed')).toBe('false')
    }).toPass()
  }
  await page.locator('#plate-target').fill('80')
  await expect(page.locator('.plates-answer')).toHaveText(/^20 \+ 10/)
  await expect(page.locator('#plate-message')).toHaveText('')
})
