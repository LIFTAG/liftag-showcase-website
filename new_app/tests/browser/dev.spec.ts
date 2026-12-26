import { once } from 'node:events'
import { createServer } from 'node:http'
import { expect, test, type Page } from '@playwright/test'

test('a separate gym website can read the sample contract and check a fictional pass', async ({ page, baseURL }) => {
  const site = new URL(baseURL!)
  // Use two real loopback origins. Chromium treats a synthetic route.fulfill
  // document as public, so it blocks the local request before checking CORS.
  const club = createServer((_request, response) => {
    response.writeHead(200, { 'Content-Type': 'text/html', Connection: 'close' })
    response.end('<title>Club prototype</title>')
  }).listen(0, '127.0.0.1')
  try {
    await once(club, 'listening')
    const address = club.address()
    if (!address || typeof address === 'string') throw new Error('Missing local club address')
    await page.goto(`http://127.0.0.1:${address.port}/`)
  } finally {
    club.close()
  }
  expect(new URL(page.url()).origin).not.toBe(site.origin)
  const result = await page.evaluate(async (host) => {
    const options = { credentials: 'omit', referrerPolicy: 'no-referrer' } as const
    const spec = await (await fetch(host + '/dev/sandbox/openapi.json', options)).json()
    // Keep requests on the build under test, even when the file points to production.
    const path = new URL(spec.servers[0].url).pathname
    const pass = await (await fetch(host + path + '/clubs/river/passes/expired.json', options)).json()
    return { server: spec.servers[0].url, pass }
  }, site.origin)
  expect(result.server).toBe('https://liftag.fit/dev/sandbox/v1')
  expect(result.pass).toEqual({ sandbox: true, clubId: 'river', passId: 'expired', eligible: false, reason: 'expired' })
})

// The fixture never contacts a real inbox, anti-bot service or analytics host.
// Only the provider boundary is replaced. Validation, the form and submission are real.
const provider = `
  let issue
  window.turnstile = {
    render(el, opts) {
      let n = 0
      issue = () => opts.callback('fixture-' + ++n)
      el.textContent = 'Local verification'
      issue()
      return 'widget'
    },
    reset() { issue() },
    remove() {},
  }
`
const attribution = 'utm_source=linkedin&utm_medium=organic_social&utm_campaign=liftag_dev&utm_content=decision'

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.route('**/*', route => {
    const url = new URL(route.request().url())
    if (url.pathname === '/v1/contact') return route.abort()
    if (url.hostname === 'challenges.cloudflare.com' && url.pathname.endsWith('/api.js'))
      return route.fulfill({ contentType: 'text/javascript', headers: { 'Access-Control-Allow-Origin': '*' }, body: provider })
    if (url.pathname === '/_analytics/script.js')
      return route.fulfill({ contentType: 'text/javascript', body: 'window.eventsForTest = []; window.umami = {track: p => window.eventsForTest.push(p)}' })
    if (['localhost', '127.0.0.1'].includes(url.hostname)) return route.continue()
    return route.abort()
  })
})

async function fits(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(1)
}

test('the studio switches between club dashboard and booking concepts', async ({ page, isMobile }) => {
  await page.goto('/dev')
  await expect(page.locator('#brief fieldset')).toBeEnabled()
  await fits(page)
  await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(/custom software for your gym\./i)
  if (isMobile) {
    await page.getByRole('button', { name: 'Menu', exact: true }).click()
    await expect(page.locator('.dv-drawer')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('.dv-drawer')).toBeHidden()
  }
  await page.locator('.dv-device').click()
  await expect(page.locator('.dv-caption')).toContainText('Class booking')
  await page.getByRole('button', { name: 'Previous screen' }).click()
  await expect(page.locator('.dv-caption')).toContainText('Club dashboard')
})

test('one class booking reaches the front desk, API and simulated entrance', async ({ page }) => {
  await page.goto('/dev#services')
  await expect(page.locator('#brief fieldset')).toBeEnabled()
  const demo = page.locator('.dv-sample')
  await demo.getByRole('button', { name: 'Take the spot' }).click()
  await expect(demo.getByRole('status')).toContainText('confirmed')
  await demo.getByRole('button', { name: /Next view.*Front desk/ }).click()
  await expect(demo).toContainText('12 / 12')
  await expect(demo.getByRole('status')).toContainText('Class full')
  await demo.getByRole('button', { name: /Next view.*Booking system/ }).click()
  await demo.getByRole('button', { name: 'Simulate a missed update' }).click()
  await expect(demo.getByRole('status')).toContainText('queued')
  await demo.getByRole('button', { name: 'Retry the update' }).click()
  await expect(demo.getByRole('status')).toContainText('Booking synced')
  await demo.getByRole('button', { name: 'Reset example' }).click()
  await expect(demo.getByRole('status')).toContainText('Awaiting member')
  await demo.getByRole('button', { name: /Next view.*Club entrance/ }).click()
  await demo.getByRole('button', { name: 'Check the pass' }).click()
  await expect(demo.getByRole('status')).toContainText('gate opens')
  await demo.getByRole('button', { name: 'Try an expired pass' }).click()
  await expect(demo.getByRole('status')).toContainText('Expired')
  await page.getByRole('link', { name: 'Discuss this project' }).click()
  await expect(page.locator('input[value="access"]')).toBeChecked()
  await expect(page).toHaveURL(/#brief$/)
})

test('recorded LIFTAG work is separate from the paid project examples', async ({ page }) => {
  await page.goto('/dev#work')
  await expect(page.locator('#brief fieldset')).toBeEnabled()
  const video = page.locator('#work video')
  expect(await video.getAttribute('src')).toBeNull()
  await page.getByRole('button', { name: /Play recording.*Gym dashboard/ }).click()
  await expect(video).toHaveAttribute('src', '/images/dev/dashboard.mp4')
  // Windows WebKit builds may lack an H.264 decoder. A failed play keeps the link.
  if (await video.evaluate(el => (el as HTMLVideoElement).canPlayType('video/mp4; codecs="avc1.42E01E"')))
    await expect.poll(() => video.evaluate(el => (el as HTMLVideoElement).currentTime)).toBeGreaterThan(0)
  else
    await expect(page.locator('#work .dv-example a:visible')).toHaveAttribute('href', '/for-gyms')
  await page.locator('#work .dv-choices button').last().click()
  await expect(video).toHaveAttribute('poster', '/images/dev/coach.webp')
  expect(await video.getAttribute('src')).toBeNull()
  await expect(page.locator('#work .dv-example a:visible')).toHaveAttribute('href', '/for-trainers')
  await page.locator('#faq summary').first().click()
  await expect(page.locator('#faq details').first()).toContainText('paid projects')
})

test('the guide calculates staff hours and opens an editable, attributed brief in Slovak', async ({ page }) => {
  await page.goto('/sk/dev/gym-software-guide?' + attribution + '&extra=private')
  await fits(page)
  const time = page.locator('#time')
  await expect(time.locator('output strong')).toHaveText('13')
  await time.getByRole('slider').first().fill('30')
  await expect(time.locator('output strong')).toHaveText('26')
  const example = page.locator('#examples a').nth(1)
  await expect(example).toHaveAttribute('href', '/sk/dev?' + attribution + '&example=staff#brief')
  await example.click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'sk')
  await expect(page.locator('input[value="staff"]')).toBeChecked()
  const brief = page.locator('textarea[name="brief"]')
  await expect(brief).toHaveValue(/.{50}/)
  await expect(page.locator('.dv-sample-tip')).toBeVisible()
  await brief.fill('Prejdime si obnovu členstva na troch pobočkách.')
  await expect(page.locator('.dv-sample-tip')).toHaveCount(0)
  await fits(page)
  await page.locator('.dv-bar [aria-haspopup="listbox"]').click()
  await page.getByRole('option', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en')
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://liftag.fit/dev')
  await expect(brief).toHaveValue('Prejdime si obnovu členstva na troch pobočkách.')
  await expect(page.locator('input[value="staff"]')).toBeChecked()
})

test('the public API runs four real read-only examples and connects to an editable project', async ({ page }) => {
  const calls: string[] = []
  page.on('request', request => {
    const url = new URL(request.url())
    if (url.pathname.startsWith('/dev/sandbox/v1/')) calls.push(request.method() + ' ' + url.pathname + url.search)
  })
  await page.goto('/dev/gym-api?' + attribution + '&extra=private#sandbox')
  const sandbox = page.locator('#sandbox')
  await expect(sandbox.getByRole('status')).toContainText('Eligible')
  await expect(sandbox.locator('pre')).toContainText('"eligible": true')
  await fits(page)
  await sandbox.getByRole('button', { name: 'Expired pass' }).click()
  await expect(sandbox.getByRole('status')).toContainText('expired')
  await sandbox.getByRole('button', { name: 'Pass for another club' }).click()
  await expect(sandbox.getByRole('status')).toContainText('Uptown')
  await sandbox.getByRole('button', { name: 'Class availability' }).click()
  await expect(sandbox.getByRole('status')).toContainText('1 / 12 places left')
  await expect(sandbox.locator('pre')).toContainText('18:00')
  await fits(page)
  expect(calls).toEqual(['passes/day', 'passes/expired', 'passes/uptown', 'classes']
    .map(path => 'GET /dev/sandbox/v1/clubs/river/' + path + '.json'))
  await page.getByRole('link', { name: 'Discuss a gate integration' }).click()
  await expect(page.locator('input[value="access"]')).toBeChecked()
  await expect(page.locator('textarea[name="brief"]')).toHaveValue(/QR pass/)
  await expect(page).toHaveURL('/dev?' + attribution + '&example=access#brief')
})

test('a failed sample can be retried in Slovak without changing the displayed scenario', async ({ page }) => {
  const path = '**/dev/sandbox/v1/clubs/river/passes/day.json'
  await page.route(path, route => route.fulfill({ status: 503, body: '' }), { times: 1 })
  await page.goto('/sk/dev/gym-api#sandbox')
  const sandbox = page.locator('#sandbox')
  await sandbox.getByRole('button', { name: 'Skúsiť znova' }).click()
  await expect(sandbox.getByRole('status')).toContainText('Vstup povolený')
  await expect(page.locator('a[download]')).toHaveAttribute('href', '/dev/sandbox/openapi.json')
  await fits(page)
})

test('a project request validates, preserves a failed brief and counts only accepted requests', async ({ page }) => {
  const submitted: Record<string, string>[] = []
  const referrers: string[] = []
  page.on('request', request => {
    if (new URL(request.url()).pathname === '/_analytics/script.js')
      referrers.push(request.headers().referer ?? '')
  })
  await page.route('**/v1/contact', async route => {
    const request = route.request()
    const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type', 'Access-Control-Allow-Methods': 'POST' }
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
    submitted.push(request.postDataJSON())
    await route.fulfill({ status: submitted.length === 1 ? 503 : 200, json: {}, headers })
  })
  await page.goto('/dev?' + attribution + '&secret=private#brief')
  const form = page.locator('#brief form')
  const send = form.getByRole('button', { name: 'Send project brief' })
  await send.click()
  await expect(form.locator('input[name=name]')).toBeFocused()
  await expect(form.getByRole('alert')).toHaveCount(4)
  expect(submitted).toHaveLength(0)
  await form.locator('input[name=name]').fill('Jo Example')
  await form.locator('input[name=email]').fill('studio@example.test')
  await form.locator('input[name=gym]').fill('Local Studio')
  await form.locator('select').selectOption('2-5')
  const brief = form.locator('textarea')
  const task = 'Please connect attendance across both of our clubs.'
  await brief.fill(task)
  await expect(form.getByText('Local verification')).toBeVisible()
  await send.click()
  await expect(form.locator('.dv-error')).toBeFocused()
  await expect(brief).toHaveValue(task)
  await send.click()
  await expect(page.locator('.dv-thanks')).toBeFocused()
  expect(submitted).toHaveLength(2)
  expect(submitted[0]?.turnstileToken).not.toEqual(submitted[1]?.turnstileToken)
  expect(submitted[1]).toMatchObject({
    email: 'studio@example.test', name: 'Jo Example', subject: 'LIFTAG Dev project enquiry',
    message: `LIFTAG Dev project enquiry\nLanguage: en\nChannel: linkedin\nVariant: decision\nProject: other\nLocations: 2-5\nGym: Local Studio\n\nBrief:\n${task}`,
  })
  const events = await page.evaluate(() => (window as Window & { eventsForTest?: { name?: string, data?: object }[] }).eventsForTest)
  if (events) {
    expect(referrers).toHaveLength(1)
    expect(referrers[0]).not.toMatch(/secret|linkedin|utm_|\/dev/)
    expect(events.map(event => event.name).filter(Boolean)).toEqual(['dev_view', 'dev_brief_start', 'dev_brief_sent'])
    expect(events.filter(event => event.name).every(event =>
      JSON.stringify(event.data).includes('linkedin') && JSON.stringify(event.data).includes('decision'))).toBe(true)
    expect(JSON.stringify(events)).not.toMatch(/private|@example|Jo Example|Local Studio|attendance/)
  }
})

test('blocked verification keeps an email option and privacy preferences strip tags', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(navigator, 'globalPrivacyControl', { value: true }))
  await page.route('https://challenges.cloudflare.com/**', route => route.abort())
  await page.goto('/dev?' + attribution + '#brief')
  await expect(page.locator('#brief fieldset')).toBeEnabled()
  await expect(page.locator('#brief a[href^="mailto:"]')).toHaveAttribute('href', /info@liftag\.fit\?subject=LIFTAG%20Dev/)
  await expect(page.locator('.dv-footer a[href*="guide"]')).toHaveAttribute('href', '/dev/gym-software-guide')
  await expect(page.locator('script[src="/_analytics/script.js"]')).toHaveCount(0)
  // On phones the challenge sits below the fold and intentionally loads on first focus.
  await page.locator('#brief input[name=name]').focus()
  await expect(page.getByRole('button', { name: 'Retry verification' })).toBeVisible({ timeout: 18000 })
})

test('the free gym page and navigation lead to the localized studio and guide', async ({ page, isMobile }) => {
  await page.goto('/sk/for-gyms')
  await expect(page.locator('.gym-custom a').first()).toHaveAttribute('href', '/sk/dev')
  await expect(page.locator('.gym-custom a').last()).toHaveAttribute('href', '/sk/dev/gym-software-guide')
  await expect(page.locator('footer a[href="/sk/dev"]')).toHaveCount(1)
  if (isMobile) await page.locator('.nav-mobile-toggle').click()
  else await page.locator('.nav-audience__trigger').click()
  const link = page.locator((isMobile ? '.nav-mobile-drawer' : '.nav-audience__panel') + ' a[href="/sk/dev"]')
  await expect(link).toBeVisible()
  await link.click()
  await expect(page.locator('#dev-title')).toContainText('Softvér na mieru')
  await fits(page)
})
