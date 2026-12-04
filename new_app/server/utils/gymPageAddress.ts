import type { H3Event } from 'h3'
import { defaultDiscoveryLocale } from '../../utils/discovery'
import { discoveryRecord } from '../../utils/discoveryData'
import { findPublicAddress, gymAddressId, type GymPageAddress } from '../../utils/gymAddresses'
import { readDiscoveryApi } from './discoveryApi'
import { getGymAddresses, getMachineAddresses } from './discoveryInventory'

const addressPattern = /^[a-z0-9-]{1,140}$/i
const notFound = () => createError({ statusCode: 404, statusMessage: 'Not found' })
const unavailable = () => createError({ statusCode: 503, statusMessage: 'Gym directory temporarily unavailable' })

export async function resolveGymPageAddress(event: H3Event, gymKey: string, machineKey?: string): Promise<GymPageAddress> {
  if (!addressPattern.test(gymKey) || (machineKey !== undefined && !addressPattern.test(machineKey))) throw notFound()
  const gyms = await getGymAddresses().catch(() => { throw unavailable() })
  const listedGym = findPublicAddress(gyms, gymKey)
  const gymId = listedGym?.id ?? gymAddressId(gymKey)
  if (!gymId) throw notFound()

  // Gyms hidden by their own staff still have working direct links. Verify ID
  // requests with the original endpoints without adding these gyms to discovery.
  const machineId = machineKey ? gymAddressId(machineKey) : undefined
  let gym = listedGym
  let resolvedMachine: Record<string, unknown> | undefined
  if (!gym) {
    const response = machineId
      ? await readDiscoveryApi(event, `/v1/gyms/machines/${machineId}/resolve`)
      : await readDiscoveryApi(event, `/v1/gyms/${gymId}`, { equipment: 'summary' })
    const detail = discoveryRecord(discoveryRecord(response).data)
    const location = discoveryRecord(detail.gym)
    if (location.id !== gymId) throw notFound()
    // Keep unlisted addresses independent of the current UI language.
    gym = { id: gymId, slug: `gym--${gymId}`, locale: defaultDiscoveryLocale(String(location.timezone ?? '')) }
    if (machineId) resolvedMachine = discoveryRecord(detail.machine)
  }
  if (!machineKey) return { gym, indexable: Boolean(listedGym) }
  const machines = listedGym ? await getMachineAddresses(gym).catch(() => { throw unavailable() }) : []
  const listedMachine = findPublicAddress(machines, machineKey)
  if (listedMachine) return { gym, machine: listedMachine, indexable: true }
  if (!machineId) throw notFound()
  if (!resolvedMachine) {
    const response = await readDiscoveryApi(event, `/v1/gyms/machines/${machineId}/resolve`, {}, gym.locale)
    const detail = discoveryRecord(discoveryRecord(response).data)
    if (discoveryRecord(detail.gym).id !== gymId) throw notFound()
    resolvedMachine = discoveryRecord(detail.machine)
  }
  if (resolvedMachine.gymMachineId !== machineId) throw notFound()
  return { gym, machine: { id: machineId, slug: `machine--${machineId}` }, indexable: false }
}
