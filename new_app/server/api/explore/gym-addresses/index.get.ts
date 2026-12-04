import { getGymAddresses } from '../../../utils/discoveryInventory'

export default defineEventHandler(async () => {
  try {
    return await getGymAddresses()
  } catch {
    throw createError({ statusCode: 503, statusMessage: 'Gym directory temporarily unavailable' })
  }
})
