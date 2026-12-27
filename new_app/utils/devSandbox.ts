const clubPath = '/dev/sandbox/v1/clubs/river'
export const devSandboxOpenApiPath = '/dev/sandbox/openapi.json'
export const devSandboxScenarios = [
  { id: 'valid', path: `${clubPath}/passes/day.json` },
  { id: 'expired', path: `${clubPath}/passes/expired.json` },
  { id: 'wrongClub', path: `${clubPath}/passes/uptown.json` },
  { id: 'classes', path: `${clubPath}/classes.json` },
] as const
export type DevSandboxScenario = typeof devSandboxScenarios[number]['id']

type SandboxClass = {
  name: string
  startsAt: string
  capacity: number
  spotsLeft: number
}

export type DevSandboxResponse = { sandbox: true, clubId: 'river' } & (
  | { passId: 'day', eligible: true, reason: 'valid' }
  | { passId: 'expired', eligible: false, reason: 'expired' }
  | { passId: 'uptown', eligible: false, reason: 'wrong_club' }
  | { classes: SandboxClass[] }
)

function isSandboxClass(item: SandboxClass) {
  return typeof item?.name === 'string' && typeof item.startsAt === 'string' &&
    Number.isFinite(Date.parse(item.startsAt)) &&
    Number.isInteger(item.capacity) && item.capacity > 0 &&
    Number.isInteger(item.spotsLeft) && item.spotsLeft >= 0 && item.spotsLeft <= item.capacity
}

// Use only fixed public files, even if an untyped caller supplies a path or a pass number.
export async function fetchDevSandbox(id: DevSandboxScenario, signal?: AbortSignal): Promise<DevSandboxResponse> {
  const scenario = devSandboxScenarios.find(item => item.id === id)
  if (!scenario) throw new Error('Unknown sandbox scenario')

  const response = await fetch(scenario.path, {
    signal, credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error',
  })
  if (!response.ok) throw new Error(`Sandbox request failed (${response.status})`)
  const data: DevSandboxResponse = await response.json()
  if (data?.sandbox === true && data.clubId === 'river') {
    if (id === 'classes') {
      if ('classes' in data && Array.isArray(data.classes) && data.classes.every(isSandboxClass)) return data
    } else if ('eligible' in data && typeof data.passId === 'string' && data.eligible === (id === 'valid') &&
      data.reason === (id === 'wrongClub' ? 'wrong_club' : id) &&
      scenario.path === `${clubPath}/passes/${data.passId}.json`) return data
  }
  throw new Error('Unexpected sandbox response')
}
