// Run against the exact standalone file that will be taken to the meeting.
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { chromium, webkit } from '@playwright/test'

if (!process.argv[2]) throw new Error('Supply the generated river-club.html path.')
const url = pathToFileURL(process.argv[2]).href + '#en'
for (const [engine, width, height] of [[chromium, 1440, 900], [webkit, 390, 844]]) {
  const browser = await engine.launch()
  try {
    // WebKit on Windows also blocks file:// under its offline emulation. Block
    // every HTTP request from the start, then emulate disconnect after file load.
    const localFile = engine === webkit && process.platform === 'win32'
    const page = await browser.newPage({ offline: !localFile, viewport: { width, height },
      reducedMotion: engine === chromium ? 'no-preference' : 'reduce' })
    const errors = []
    page.on('pageerror', error => errors.push(error.message.slice(0, 200)))
    page.on('console', message => {
      if (message.type() === 'error') errors.push(message.text().slice(0, 200))
    })
    await page.route(/^https?:/, route => {
      errors.push(new URL(route.request().url()).origin)
      return route.abort()
    })
    await page.goto(url)
    if (localFile) await page.context().setOffline(true)
    assert.deepEqual(errors, [])
    await page.locator('#dev-title').waitFor()
    const fits = async () => {
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map(image => image.decode()))
      })
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    }
    await fits()
    await page.locator('.model-switch button').last().click()
    await page.locator('.model.is-plan:not(.is-moving)').waitFor()
    await page.locator('.pin.room-1').click()
    await page.locator('.dv-caption').click()
    await page.locator('.demo-act').click()
    assert.match(await page.locator('.dv-caption').innerText(), /confirmed/)
    await page.locator('.demo-next').click()
    assert.match(await page.locator('.dv-sample').innerText(), /12\s*\/\s*12/)
    await page.locator('.demo-next').click()
    await page.locator('.demo-replay').click()
    await page.locator('.demo-replay').click()
    assert.deepEqual(await page.locator('.demo-delivery code').allTextContents(), ['RC-1812', '2'])
    await page.locator('.demo-next').click()
    await page.locator('.demo-act').click()
    await page.locator('.demo-act').click()
    assert.match(await page.locator('.dv-sample').innerText(), /Expired/)
    await page.locator('header button').click()
    assert.equal(await page.locator('html').getAttribute('lang'), 'sk')
    await fits()
    assert.equal(await page.locator('.model.is-plan').count(), 1)
    for (const [i, reason] of ['valid', 'expired', 'wrong_club'].entries()) {
      await page.locator('.options button').nth(i).click()
      const data = JSON.parse(await page.locator('.response code').textContent())
      assert.equal(data.reason, reason)
      assert.equal(data.eligible, i === 0)
      assert.match(await page.locator('.response strong').innerText(), i ? /zamietnutý/i : /povolený/i)
    }
    assert.equal(await page.locator('form,iframe,script[src],a:not([href^="#"]):not([href^="mailto:"])').count(), 0)
    assert.deepEqual(errors, [])
    console.log(engine.name(), width, 'offline booking, retry, entry, language and pass examples passed')
  } finally {
    await browser.close()
  }
}
