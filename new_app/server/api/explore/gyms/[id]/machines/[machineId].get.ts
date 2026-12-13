import { discoveryParam } from '../../../../../utils/discoveryApi'
import { reservedGymSlug, reservedMachineSlug } from '../../../../../utils/discoveryAddresses'
import { readLocalizedGymMachineRecord } from '../../../../../utils/gymRecords'
import { discoveryRecord, normalizeGymMachine } from '../../../../../../utils/discoveryData'
export default defineEventHandler(async (event) => {
  const id = discoveryParam(event),
    machineId = discoveryParam(event, 'machineId')
  const { data, locale } = await readLocalizedGymMachineRecord(event, machineId)
  const resolved = discoveryRecord(data)
  if (discoveryRecord(resolved.gym).id !== id || discoveryRecord(resolved.machine).gymMachineId !== machineId)
    throw createError({ statusCode: 404, statusMessage: 'Machine not found' })
  const detail = normalizeGymMachine(data, locale)
  detail.gym.websiteSlug = reservedGymSlug(id)
  detail.websiteSlug = reservedMachineSlug(id, machineId)
  return detail
})
