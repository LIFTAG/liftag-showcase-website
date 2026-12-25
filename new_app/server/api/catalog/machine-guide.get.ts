import { parseCatalogLocale } from '../../../utils/catalogLocale'
import { machineDetailData } from '../../../utils/guideData'

/**
 * Written setup notes for one catalog machine, or `guide: null` when there are
 * none. Served from here because the guide library is far too large to ship to
 * a browser that needs one entry of it.
 */
export default defineEventHandler((event) => {
  const { slug, locale } = getQuery(event)
  return { guide: machineDetailData(String(slug), parseCatalogLocale(locale)) }
})
