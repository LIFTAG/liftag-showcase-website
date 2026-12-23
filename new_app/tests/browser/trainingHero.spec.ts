import { expect, test } from '@playwright/test'

test('the sample set compares volume and can be reset', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const demo = page.getByRole('group', { name: 'Try logging a set' })
  await demo.getByRole('button', { name: 'Add 2.5 kg' }).click()
  await demo.getByRole('button', { name: 'Add one rep' }).press('Enter')
  await demo.getByRole('button', { name: 'Log set' }).click()
  await expect(demo.getByText('82.5 kg × 9')).toBeVisible()
  await expect(demo.getByText('742.5 kg', { exact: true })).toBeVisible()
  await expect(demo.getByRole('status')).toContainText('+122.5 kg')
  await demo.getByRole('button', { name: 'Reset demo' }).click()
  await expect(demo.locator('output')).toHaveText(['80 kg', '8'])
})

test('a simulated scan loads a different lift and its own history', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/sk', { waitUntil: 'domcontentloaded' })
  const demo = page.getByRole('group', { name: 'Skús zapísať sériu' })
  await page.getByRole('button', { name: 'Skús sken' }).click()
  await expect(demo.getByText('Sťahovanie kladky')).toBeVisible()
  await expect(demo.getByText('47,5 kg × 8')).toBeVisible()
  await demo.getByRole('button', { name: 'Ubrať 2,5 kg' }).click()
  await demo.getByRole('button', { name: 'Zapísať sériu' }).click()
  await expect(demo.getByRole('status')).toContainText('Rovnaký objem ako minule')
  await page.getByRole('button', { name: 'Späť na bench' }).click()
  await expect(demo.getByText('Bench press')).toBeVisible()
  await expect(demo.locator('output')).toHaveText(['80 kg', '8'])
})
