import assert from 'node:assert/strict'
import { test } from 'node:test'
import { isPosterScan } from '../server/utils/gymPosterScan.ts'
import { discoveryIds as ids } from './fixtures/discovery.ts'

test('a poster scan is a browser opening the poster link as a page, and nothing else', () => {
  const browser = {
    method: 'GET',
    mode: 'navigate',
    destination: 'document',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Version/18.0 Mobile/15E148 Safari/604.1',
  }
  assert.equal(isPosterScan({}, browser), true)

  // The poster carries the gym's link, never one workout's.
  assert.equal(isPosterScan({ workout: ids.plan }, browser), false)
  // Loaded ahead of time: nobody has looked at it.
  assert.equal(isPosterScan({}, { ...browser, purpose: 'prefetch' }), false)
  assert.equal(isPosterScan({}, { ...browser, purpose: 'prefetch;prerender' }), false)
  assert.equal(isPosterScan({}, { ...browser, method: 'HEAD' }), false)
  // A chat app's link preview, a script and a crawler do not navigate like a browser.
  assert.equal(isPosterScan({}, { method: 'GET', userAgent: 'WhatsApp/2.23' }), false)
  assert.equal(isPosterScan({}, { ...browser, mode: 'cors', destination: 'empty' }), false)
  assert.equal(isPosterScan({}, { ...browser, destination: 'iframe' }), false)
  assert.equal(isPosterScan({}, { ...browser, userAgent: 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), false)
  assert.equal(isPosterScan({}, { ...browser, userAgent: 'Mozilla/5.0 HeadlessChrome/140.0' }), false)
})
