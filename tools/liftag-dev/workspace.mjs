import { lstatSync, mkdirSync, realpathSync } from 'node:fs'
import { dirname, isAbsolute, parse, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const repo = realpathSync(fileURLToPath(new URL('../..', import.meta.url)))

function checkOutsideRepo(path) {
  const offset = relative(repo, path)
  if (offset !== '..' && !offset.startsWith('..' + sep) && !isAbsolute(offset)) {
    throw new Error('Keep the private workspace outside this checkout.')
  }
}

// Check the existing ancestor before mkdir so a junction into Git cannot
// silently put private files under version control.
export function workspacePath(path) {
  if (!path || !isAbsolute(path)) throw new Error('Supply an absolute --workspace path outside the checkout.')
  const target = resolve(path)
  if (target === parse(target).root) throw new Error('Use a dedicated workspace directory.')
  checkOutsideRepo(target)
  let ancestor = target
  while (!lstatSync(ancestor, { throwIfNoEntry: false })) {
    const parent = dirname(ancestor)
    if (parent === ancestor) throw new Error('Workspace volume is unavailable.')
    ancestor = parent
  }
  checkOutsideRepo(realpathSync(ancestor))
  mkdirSync(target, { recursive: true, mode: 0o700 })
  const canonical = realpathSync(target)
  if (canonical === parse(canonical).root) throw new Error('Use a dedicated workspace directory.')
  checkOutsideRepo(canonical)
  return canonical
}
