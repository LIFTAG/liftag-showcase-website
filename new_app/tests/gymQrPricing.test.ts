import assert from 'node:assert/strict'
import { test } from 'node:test'
import { gymQrGlanceRows, gymQrMatrixFor, gymQrCards, GYM_QR_COMPARISON_PUBLISHED, GYM_QR_COMPARISON_UPDATED } from '../utils/gymQrComparison.ts'
import { sk as table, skGlance } from '../content/comparisons/gymQrTable.ts'
import { sk as cards } from '../content/comparisons/gymQrCards.ts'
import { en, sk } from '../content/comparisons/gymQrPage.ts'
import { en as article, sk as clanok } from '../content/journal/qr-nfc-gym-tracking.ts'
import { STATIC_PAGES } from '../utils/staticPages.ts'

test('gym prices distinguish billing periods and custom quotes in each table', () => {
  for (const variant of ['full', 'gym', 'tags'] as const) {
    const row = gymQrMatrixFor(variant).find(item => item.id === 'gym-cost')
    assert.ok(row)
    assert.match(row.cells.Liftd.text, /\$49.+annual/i)
    assert.match(row.cells.RepTag.text, /quote/i)
    assert.match(table[row.id]!.cells.Liftd, /49.+ročnej/i)
    assert.match(table[row.id]!.cells.RepTag, /na vyžiadanie/i)
  }
  const copies = JSON.stringify([gymQrGlanceRows, gymQrCards, skGlance, cards, en, sk, article, clanok])
  assert.doesNotMatch(copies, /150 (?:€|eur)|after (?:the )?trial|po skúšobnej dobe|pilot discounts|v pilotnej prevádzke/i)
})

test('retain original publication and keep the gym comparison sitemap date in sync', () => {
  assert.equal(GYM_QR_COMPARISON_PUBLISHED, '2026-08-19')
  assert.ok(GYM_QR_COMPARISON_UPDATED > GYM_QR_COMPARISON_PUBLISHED)
  assert.equal(STATIC_PAGES.find(page => page.path === '/best-gym-qr-nfc-app')?.lastmod, GYM_QR_COMPARISON_UPDATED)
  for (const copy of [article, clanok]) {
    assert.equal(copy.datePublished, '2026-05-25')
    assert.equal(copy.dateModified, STATIC_PAGES.find(page => page.path === copy.path)?.lastmod)
  }
})
