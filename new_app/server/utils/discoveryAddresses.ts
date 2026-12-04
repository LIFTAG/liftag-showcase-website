import { gymAddressId, gymAddressName, publicAddress } from '../../utils/gymAddresses'
import addressReservations from '../data/gymAddressReservations.json'

const gymReservations: Readonly<Record<string, string>> = addressReservations.gyms
const machineReservations: Readonly<Record<string, Readonly<Record<string, string>>>> = addressReservations.machines
const gymIdsBySlug = new Map(Object.entries(gymReservations).map(([id, slug]) => [slug, id]))
const machineIdsByGymAndSlug = new Map(Object.entries(machineReservations).map(([gymId, machines]) => [
  gymId, new Map(Object.entries(machines).map(([id, slug]) => [slug, id])),
]))

export function gymIdForAddress(key: string) {
  return gymAddressId(key) ?? gymIdsBySlug.get(key.toLowerCase())
}

export function machineIdForAddress(gymId: string, key: string) {
  return gymAddressId(key) ?? machineIdsByGymAndSlug.get(gymId)?.get(key.toLowerCase())
}

export function reservedGymSlug(id: string) {
  return gymReservations[id]
}

export function reservedMachineSlug(gymId: string, id: string) {
  return machineReservations[gymId]?.[id]
}

export function gymPublicAddress(id: string, row: Record<string, unknown>) {
  const name = gymAddressName(String(row.name ?? ''), row.address)
  return publicAddress(id, name, 'gym', reservedGymSlug(id))
}

export function machinePublicAddress(gymId: string, id: string, name: unknown) {
  return publicAddress(id, String(name ?? ''), 'machine', reservedMachineSlug(gymId, id))
}
