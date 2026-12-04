import { discoveryParam, readLocalizedGym } from '../../../../../utils/discoveryApi'
import { gymLinks } from '../../../../../utils/discoveryInventory'
import { discoveryRecord, normalizeGymMachine } from '../../../../../../utils/discoveryData'
export default defineEventHandler(async (event) => {
  const id = discoveryParam(event),
    machineId = discoveryParam(event, 'machineId')
  const { data, locale } = await readLocalizedGym(event, `/v1/gyms/machines/${machineId}/resolve`)
  const resolved = discoveryRecord(data)
  if (discoveryRecord(resolved.gym).id !== id || discoveryRecord(resolved.machine).gymMachineId !== machineId)
    throw createError({ statusCode: 404, statusMessage: 'Machine not found' })
  const detail = normalizeGymMachine(data, locale)
  const links = await gymLinks(id)
  detail.gym.websiteSlug = links.gym?.slug
  detail.websiteSlug = links.machines.find(machine => machine.id === machineId)?.slug
  return detail
})
