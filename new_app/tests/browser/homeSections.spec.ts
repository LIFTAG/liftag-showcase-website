import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
})

test('repeat an earlier pulldown, time the rest and take the set to the download pass', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const rack = page.locator('#how')
  await rack.scrollIntoViewIfNeeded()
  await rack.locator('.copy').nth(2).click()
  await expect(rack.locator('.today')).toContainText('42.5 kg × 8')
  await rack.getByRole('button', { name: 'Log set' }).click()
  await expect(rack.getByRole('status')).toContainText('340 kg')

  const clock = page.locator('#all-in-one .merge-bench')
  await clock.scrollIntoViewIfNeeded()
  const digits = clock.getByRole('timer')
  await expect(digits).toHaveAttribute('aria-label', '1:30')
  const start = clock.locator('button.start')
  await start.click()
  await expect(digits).toHaveAttribute('aria-label', /1:2[0-9]/)
  await start.click()
  await clock.getByRole('button').last().click()
  await expect(digits).toHaveAttribute('aria-label', '1:30')
  await expect(clock.getByRole('button').last()).toBeDisabled()

  const ticket = page.locator('.final-cta-section figure')
  await ticket.scrollIntoViewIfNeeded()
  await expect(ticket).toContainText('42.5 kg × 8')
  await expect(ticket).toContainText('340 kg')
})

test('Slovak guide comparison, version plates and notebook follow the selected item', async ({ page }) => {
  await page.goto('/sk', { waitUntil: 'domcontentloaded' })
  const guide = page.locator('.gyms-video figure')
  await guide.scrollIntoViewIfNeeded()
  await guide.getByRole('button', { name: 'Návod LIFTAG' }).click()
  await expect(guide.getByRole('img')).toHaveAttribute('src', /leg-press-guide/)
  await guide.getByRole('button', { name: 'Tvoj tréner' }).click()
  await expect(guide.getByRole('img')).toHaveAttribute('src', /trainer-instruction-preview/)

  const editions = page.locator('#roadmap')
  await editions.scrollIntoViewIfNeeded()
  const third = editions.getByRole('button').nth(2)
  await third.click()
  await expect(third).toHaveAttribute('aria-expanded', 'true')
  await expect(editions.locator('#version-2')).toBeVisible()
  await expect(editions.locator('.plates img').nth(2)).toHaveCSS('z-index', '4')

  const faq = page.locator('#faq')
  await faq.scrollIntoViewIfNeeded()
  await expect(faq.locator('.faq-a').first()).toHaveAttribute('style', /grid-template-rows/)
  const question = faq.getByRole('button').nth(3)
  await question.press('Enter')
  await expect(question).toHaveAttribute('aria-expanded', 'true')
  await expect(faq.locator('.sheet span')).toHaveText('04')
  // WebKit on Windows reserves a scrollbar gutter inside the viewport.
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBe(0)
  await page.locator('footer a[href="#top"]').click()
  await expect(page.locator('#top h1')).toBeInViewport()
})
