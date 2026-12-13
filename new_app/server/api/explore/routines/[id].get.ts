import { discoveryParam, readPublicRoutine } from '../../../utils/discoveryApi'
import { normalizeRoutine } from '../../../../utils/discoveryData'
export default defineEventHandler(async (event) =>
  normalizeRoutine(await readPublicRoutine(event, discoveryParam(event))),
)
