import { discoveryListQuery, discoveryParam, readDiscoveryApi } from '../../../../utils/discoveryApi'
import { gymLinks } from '../../../../utils/discoveryInventory'
import { normalizeDiscoveryPage, normalizeEquipment } from '../../../../../utils/discoveryData'

export default defineEventHandler(async (event) => {
  const id = discoveryParam(event)
  const query = discoveryListQuery(event, true)
  const [response, links] = await Promise.all([
    readDiscoveryApi(event, `/v1/gyms/${id}/machines`, query),
    gymLinks(id),
  ])
  return normalizeDiscoveryPage(response, row => {
    const item = normalizeEquipment(row)
    return { ...item, websiteSlug: links.machines.find(machine => machine.id === item.gymMachineId)?.slug }
  })
})
