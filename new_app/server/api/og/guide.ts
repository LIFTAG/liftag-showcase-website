import { guideOgCard } from '../../../utils/guideData'
import { siteLocale } from '../../../utils/siteLocale'
import { renderGuideOgCard } from '../../utils/ogToolCard'

export default defineEventHandler(async (event) => {
  const { path, lang } = getQuery(event)
  const card = guideOgCard(String(path), siteLocale(lang) ?? 'en')
  if (!card) throw createError({ statusCode: 404, statusMessage: 'Not found' })
  setHeader(event, 'Content-Type', 'image/png')
  setHeader(event, 'Cache-Control', 'public, max-age=31536000, stale-while-revalidate=86400')
  return renderGuideOgCard(card)
})
