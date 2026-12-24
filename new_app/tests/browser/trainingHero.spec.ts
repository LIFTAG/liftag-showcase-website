import { expect, test } from '@playwright/test'

test('one trial set follows the lifter through history and the download pass', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Explore LIFTAG' })
  await hero.getByRole('button', { name: 'Try a set' }).click()
  const demo = hero.getByRole('group', { name: 'Try logging a set' })
  await demo.getByRole('button', { name: 'Add 2.5 kg' }).click()
  await demo.getByRole('button', { name: 'Add one rep' }).click()
  await demo.getByRole('button', { name: 'Log set' }).click()

  const history = page.locator('#how')
  await history.scrollIntoViewIfNeeded()
  await expect(history.locator('.today')).toContainText('52.5 kg × 9')
  await expect(history.getByRole('status')).toContainText('472.5 kg')
  const pass = page.locator('.final-cta-section')
  await pass.scrollIntoViewIfNeeded()
  await expect(pass.locator('figure')).toContainText('52.5 kg × 9')
  await expect(pass.locator('figure')).toContainText('472.5 kg')
  await expect(pass.getByRole('link')).toHaveAttribute('href', '/get?lang=en')

  await history.getByRole('button', { name: 'Reset demo' }).click()
  await expect(pass.locator('figure')).toContainText('50 kg × 8')
  await expect(hero.getByRole('button', { name: 'Try a set' })).toBeVisible()
})

test('editing the rack updates the training tools and phone in both directions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const history = page.locator('#how')
  await history.scrollIntoViewIfNeeded()
  await history.getByRole('button', { name: 'Remove 2.5 kg' }).click()
  await history.getByRole('button', { name: 'Add one rep' }).click()
  await history.getByRole('button', { name: 'Log set' }).click()
  await expect(history.getByRole('status')).toContainText('427.5 kg')
  const tools = page.locator('#all-in-one')
  await tools.scrollIntoViewIfNeeded()
  await expect(tools.locator('.mock-icon--set text').last()).toHaveText('47.5 × 9')
  await expect(tools.getByRole('link')).toHaveAttribute('href', '/get?lang=en')
  const hero = page.getByRole('region', { name: 'Explore LIFTAG' })
  await hero.getByRole('button', { name: 'Log', exact: true }).click()
  const phone = hero.getByRole('group', { name: 'Try logging a set' })
  await expect(phone.locator('output')).toHaveText(['47.5 kg', '9'])
  await phone.getByRole('button', { name: 'Add 2.5 kg' }).click()
  await expect(history.getByRole('button', { name: 'Log set' })).toBeVisible()
  await expect(tools.locator('.mock-icon--set text').last()).toHaveText('50 × 9')
})

test('the 3D logger carries the set into the result and resets', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Explore LIFTAG' })
  await expect(hero.locator('canvas')).toBeVisible()
  await hero.getByRole('button', { name: 'Try a set' }).click()
  // The text is present throughout the morph. Wait for the controls to
  // become interactive before WebKit tries to scroll an unused target into view.
  await expect(hero.locator('.logger-glass:not([inert])')).toBeVisible()
  const demo = hero.getByRole('group', { name: 'Try logging a set' })
  await demo.getByRole('button', { name: 'Add 2.5 kg' }).click()
  await demo.getByRole('button', { name: 'Add one rep' }).press('Enter')
  await expect(demo.getByText('472.5 kg')).toBeVisible()
  await demo.getByRole('button', { name: 'Log set' }).click()
  await expect(hero.locator('h1')).toContainText('472.5 kg')
  await expect(hero.locator('.lead')).toContainText('52.5 kg × 9')
  await expect(hero.locator('[role=status]')).toContainText('+92.5 kg')
  await hero.getByRole('button', { name: 'Reset demo' }).click()
  await expect(demo.locator('output')).toHaveText(['50 kg', '8'])
})

test('opening the logger plays one muted instruction, then offers replay', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Explore LIFTAG' })
  await expect(hero.locator('canvas')).toBeVisible()
  const demo = hero.getByRole('group', { name: 'Try logging a set' })
  const clip = hero.locator('.exercise video')
  await expect(clip).toHaveCount(0)
  await hero.getByRole('button', { name: 'Try a set' }).click()
  await expect(clip).toHaveJSProperty('muted', true)
  await expect(clip).toHaveJSProperty('playsInline', true)
  await expect.poll(() => clip.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(.1)
  await expect(clip).toHaveJSProperty('ended', true)
  await hero.getByRole('button', { name: 'Watch instructions' }).click()
  await hero.getByRole('button', { name: 'Pause instructions' }).click()
  await expect(clip).toHaveJSProperty('paused', true)
  await expect(clip).toHaveJSProperty('ended', false)
  await demo.getByRole('button', { name: 'Log set' }).click()
  await expect(clip).toHaveCount(0)
})

test('the paused logger follows the cursor and lets visitors drag from the phone', async ({ page, isMobile }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Explore LIFTAG' })
  const canvas = hero.locator('canvas')
  await expect(canvas).toBeVisible()
  await hero.getByRole('button', { name: 'Try a set' }).click()
  await expect(hero.locator('.logger-glass:not([inert])')).toBeVisible()
  const demo = hero.getByRole('group', { name: 'Try logging a set' })
  await expect(demo).toBeVisible()
  await expect(hero.getByRole('button', { name: 'Play animation' })).toBeVisible()

  if (!isMobile) {
    const { width, height } = page.viewportSize()!
    const center = () => demo.evaluate(el => {
      const box = el.getBoundingClientRect()
      return box.left + box.width / 2
    })
    const stage = (await canvas.boundingBox())!
    const middle = stage.x + stage.width / 2
    await page.mouse.move(20, height / 2)
    await expect.poll(center).toBeLessThan(middle - 6)
    await page.mouse.move(width - 20, height / 2)
    await expect.poll(center).toBeGreaterThan(middle + 6)
  }
  await demo.getByRole('button', { name: 'Add one rep' }).click()
  await expect(demo.locator('output').last()).toHaveText('9')
  // WebKit can scroll the top of the phone under the sticky nav when
  // clicking the rep control. Start the drag on the visible photo.
  if (isMobile) await demo.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  const photo = demo.locator('.exercise img')
  await photo.hover()
  const box = (await photo.boundingBox())!
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 - (await canvas.boundingBox())!.width * .36, box.y + box.height / 2, { steps: 5 })
  await page.mouse.up()
  await expect(hero).toHaveAttribute('data-scene', 'progress')
  await expect(hero.locator('h1')).toContainText('See your')
})

test('drag and keyboard navigation both work with playback paused', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Explore LIFTAG' })
  await hero.getByRole('button', { name: 'Pause animation' }).click()
  const canvas = hero.locator('canvas')
  await expect(canvas).toBeVisible()
  const box = (await canvas.boundingBox())!
  const x = box.x + box.width * .7
  const y = box.y + box.height * .5
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - box.width * .36, y, { steps: 4 })
  await page.mouse.up()
  const scan = hero.getByRole('button', { name: 'Scan', exact: true })
  await expect(scan).toHaveAttribute('aria-pressed', 'true')
  await scan.press('ArrowLeft')
  await expect(hero.getByRole('button', { name: 'Lift', exact: true })).toHaveAttribute('aria-pressed', 'true')
  await expect(hero.getByRole('button', { name: 'Play animation' })).toBeVisible()
})

test('reduced motion and the WebGL fallback keep the Slovak demo usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.addInitScript(() => {
    const getContext = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type: string, ...args: unknown[]) {
      return type === 'webgl2' ? null : Reflect.apply(getContext, this, [type, ...args])
    } as typeof getContext
  })
  await page.goto('/sk', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Spoznaj LIFTAG' })
  await expect(hero.getByRole('button', { name: 'Prehrať animáciu' })).toHaveCount(0)
  await hero.getByRole('button', { name: 'Sken', exact: true }).click()
  const still = hero.locator('.still')
  await expect(still).toHaveAttribute('src', '/assets/training/scan-sk.webp')
  await expect.poll(() => still.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0)
  await hero.getByRole('button', { name: 'Zápis' }).click()
  const demo = hero.getByRole('group', { name: 'Skús zapísať sériu' })
  await expect(demo.getByText('Sťahovanie kladky')).toBeVisible()
  await expect(demo.locator('video')).toHaveJSProperty('preload', 'none')
  await expect(demo.locator('video')).toHaveJSProperty('paused', true)
  await demo.getByRole('button', { name: 'Pozrieť inštrukcie' }).click()
  await expect(demo.locator('video')).toHaveJSProperty('paused', false)
  await expect(demo.getByText('47,5 kg × 8')).toBeVisible()
  await demo.getByRole('button', { name: 'Ubrať 2,5 kg' }).click()
  await demo.getByRole('button', { name: 'Zapísať sériu' }).click()
  await expect(hero.locator('[role=status]')).toContainText('Rovnaký objem ako minule')
})

test('each Slovak scene keeps its heading, actions and transport in reach on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/sk', { waitUntil: 'domcontentloaded' })
  const hero = page.getByRole('region', { name: 'Spoznaj LIFTAG' })
  await expect(hero.locator('canvas')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  const controls = hero.getByRole('group', { name: 'Spoznaj LIFTAG' })
  const heading = hero.getByRole('heading', { level: 1 })
  const firstHeight = (await heading.boundingBox())!.height
  for (const name of ['Tréning', 'Sken', 'Zápis', 'Pokrok']) {
    const button = controls.getByRole('button', { name, exact: true })
    await button.click()
    await expect(button).toHaveAttribute('aria-pressed', 'true')
    await expect(controls).toBeInViewport({ ratio: 1 })
    await expect(heading).toBeInViewport({ ratio: 1 })
    const lines = heading.locator('.stack-text__ink')
    await expect(lines).toHaveCount(2)
    const box = (await heading.boundingBox())!
    expect(box.height).toBe(firstHeight)
    // Allow for side bearings beyond the visible edges of the ink.
    for (const line of await lines.all()) {
      expect(Math.abs((await line.boundingBox())!.width / box.width - 1)).toBeLessThan(.04)
      expect(await line.evaluate(el => el.getAnimations().length)).toBe(0)
    }
    await expect(hero.getByRole('link')).toBeInViewport({ ratio: 1 })
  }
})
