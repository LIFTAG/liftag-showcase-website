import { discoveryParam, readLocalizedGym } from '../../../../utils/discoveryApi'
import { gymLinks } from '../../../../utils/discoveryInventory'
import { normalizeGymDetail } from '../../../../../utils/discoveryData'
export default defineEventHandler(async (event) => {
  const { data, locale } = await readLocalizedGym(
    event,
    `/v1/gyms/${discoveryParam(event)}`,
    getQuery(event).equipment === '0' ? {} : { equipment: 'summary' },
  )
  const detail = normalizeGymDetail(data, locale)
  if (detail.equipment?.preview.length) {
    const { machines } = await gymLinks(detail.gym.id)
    for (const item of detail.equipment.preview)
      item.websiteSlug = machines.find(machine => machine.id === item.gymMachineId)?.slug
  }
  return detail
})
