import { discoveryParam } from '../../../../utils/discoveryApi'
import { addEquipmentLinks } from '../../../../utils/discoveryInventory'
import { readLocalizedGymRecord } from '../../../../utils/gymRecords'
import { defaultDiscoveryLocale } from '../../../../../utils/discovery'
import { normalizeGymDetail } from '../../../../../utils/discoveryData'
export default defineEventHandler(async (event) => {
  const { data, locale } = await readLocalizedGymRecord(event, discoveryParam(event), {
    equipment: getQuery(event).equipment !== '0',
  })
  const detail = normalizeGymDetail(data, locale)
  if (detail.equipment) {
    await addEquipmentLinks(detail.gym.id, detail.equipment.preview, locale, defaultDiscoveryLocale(detail.gym.timezone))
  }
  return detail
})
