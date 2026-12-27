import { devSandboxScenarios, type DevSandboxScenario } from './devSandbox.ts'
import { SITE_URL } from './seoSchema.ts'

// Copyable examples target the canonical public files, independent of the
// visitor's host, language, referrer and campaign or project parameters.
export function devApiExample(id: DevSandboxScenario) {
  const scenario = devSandboxScenarios.find(item => item.id === id)
  if (!scenario) throw new Error('Unknown example')
  const url = SITE_URL + scenario.path
  const fields = id === 'classes' ? 'data.classes' : 'data.eligible, data.reason'
  return {
    curl: `curl --disable --fail --silent --show-error '${url}'`,
    javascript: `const url = '${url}'
const response = await fetch(url, {
  credentials: 'omit',
  referrerPolicy: 'no-referrer',
  redirect: 'error'
})
if (!response.ok) throw new Error(String(response.status))
const data = await response.json()
console.log(${fields})`,
  }
}
