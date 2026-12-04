import { discoveryParam, readLocalizedGym } from '../../../../utils/discoveryApi'
import { addEquipmentLinks } from '../../../../utils/discoveryInventory'
import { defaultDiscoveryLocale } from '../../../../../utils/discovery'
import { normalizeGymDetail } from '../../../../../utils/discoveryData'
export default defineEventHandler(async (event) => {
  const { data, locale } = await readLocalizedGym(
    event,
    `/v1/gyms/${discoveryParam(event)}`,
    getQuery(event).equipment === '0' ? {} : { equipment: 'summary' },
  )
  const detail = normalizeGymDetail(data, locale)
  if (detail.equipment) {
    await addEquipmentLinks(detail.gym.id, detail.equipment.preview, locale, defaultDiscoveryLocale(detail.gym.timezone))
  }
  return detail
})
