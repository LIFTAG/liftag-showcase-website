import { resolveGymPageAddress } from '../../../utils/gymPageAddress'

export default defineEventHandler((event) => {
  const machine = getQuery(event).machine
  if (machine !== undefined && typeof machine !== 'string') {
    throw createError({ statusCode: 404, statusMessage: 'Not found' })
  }
  return resolveGymPageAddress(event, getRouterParam(event, 'gym') ?? '', machine)
})
