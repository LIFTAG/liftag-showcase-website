import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'
import { devApiExample } from '../utils/devApiExample.ts'
import { devSandboxScenarios, type DevSandboxScenario } from '../utils/devSandbox.ts'

for (const { id, path } of devSandboxScenarios) {
  test(`the ${id} code example reads a single public file and logs the gym's result`, async () => {
    const sample = JSON.parse(readFileSync(new URL('../content' + path, import.meta.url), 'utf8'))
    const expected = 'https://liftag.fit' + path
    const code = devApiExample(id)
    assert.equal(code.curl, `curl --disable --fail --silent --show-error '${expected}'`)
    const calls: string[] = []
    const results: unknown[][] = []
    // Only run our own generated snippet in a mock context, with no network.
    await runInNewContext(`(async () => { ${code.javascript} })()`, {
      fetch: async (url: string, options: object) => {
        calls.push(url)
        assert.deepEqual({ ...options }, { credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error' })
        return Response.json(sample)
      },
      console: { log: (...args: unknown[]) => results.push(args) },
    })
    assert.deepEqual(calls, [expected])
    assert.deepEqual(results, [id === 'classes' ? [sample.classes] : [sample.eligible, sample.reason]])
  })
}

test('copyable requests cannot be pointed at another endpoint', () => {
  assert.throws(() => devApiExample('/api/other' as DevSandboxScenario), /Unknown example/)
})
