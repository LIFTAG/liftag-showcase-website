import { discoveryListQuery, discoveryParam, readDiscoveryApi, requestedDiscoveryLocale } from '../../../../utils/discoveryApi'
import { addEquipmentLinks } from '../../../../utils/discoveryInventory'
import { discoveryLocale } from '../../../../../utils/discovery'
import { normalizeDiscoveryPage, normalizeEquipment } from '../../../../../utils/discoveryData'

export default defineEventHandler(async (event) => {
  const id = discoveryParam(event)
  const query = discoveryListQuery(event, true)
  const response = await readDiscoveryApi(event, `/v1/gyms/${id}/machines`, query)
  const page = normalizeDiscoveryPage(response, normalizeEquipment)
  const displayLocale = requestedDiscoveryLocale(event) ?? 'en'
  const addressLocale = discoveryLocale(getQuery(event).addressLocale)
  if (addressLocale) await addEquipmentLinks(id, page.items, displayLocale, addressLocale)
  return page
})
