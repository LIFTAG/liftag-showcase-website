import type { H3Event } from 'h3'
import { defaultDiscoveryLocale } from '../../utils/discovery'
import { discoveryRecord } from '../../utils/discoveryData'
import { isTestGym, type GymPageAddress } from '../../utils/gymAddresses'
import { gymIdForAddress, gymPublicAddress, machineIdForAddress, machinePublicAddress } from './discoveryAddresses'
import { readGymMachineRecord, readGymRecord } from './gymRecords'

const addressPattern = /^[a-z0-9-]{1,140}$/i
const notFound = () => createError({ statusCode: 404, statusMessage: 'Not found' })

export async function resolveGymPageAddress(event: H3Event, gymKey: string, machineKey?: string): Promise<GymPageAddress> {
  if (!addressPattern.test(gymKey) || (machineKey !== undefined && !addressPattern.test(machineKey))) throw notFound()
  const gymId = gymIdForAddress(gymKey)
  if (!gymId) throw notFound()
  const machineId = machineKey === undefined ? undefined : machineIdForAddress(gymId, machineKey)
  if (machineKey !== undefined && !machineId) throw notFound()

  // Keep detail routes independent of the paginated inventories. The individual
  // endpoints also validate that a reservation still belongs to a live record.
  // In English: the address is made from the gym's name, and it must not change with the visitor's language.
  const gymResponse = await readGymRecord(event, gymId, 'en').catch(error => {
    // The existing machine endpoint can still resolve a machine in an admin-hidden gym.
    if (machineId && error.statusCode === 404) return null
    throw error
  })
  const location = discoveryRecord(discoveryRecord(discoveryRecord(gymResponse).data).gym)
  if (gymResponse && location.id !== gymId) throw notFound()
  const gym = gymPublicAddress(gymId, location)
  const indexable = Boolean(gymResponse) && location.storefrontStatus !== 'hidden' && !isTestGym(gymId)
  const locale = defaultDiscoveryLocale(String(location.timezone ?? ''))
  if (!machineId) return { gym, indexable, locale }

  const machineResponse = await readGymMachineRecord(event, machineId, locale)
  const detail = discoveryRecord(discoveryRecord(machineResponse).data)
  const machine = discoveryRecord(detail.machine)
  if (discoveryRecord(detail.gym).id !== gymId || machine.gymMachineId !== machineId) throw notFound()
  return { gym, machine: machinePublicAddress(gymId, machineId, machine.name), indexable, locale }
}
