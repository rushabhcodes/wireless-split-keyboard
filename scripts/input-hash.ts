import { createHash } from 'node:crypto'
import { readdirSync, readFileSync } from 'node:fs'
function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = `${dir}/${entry.name}`
    return entry.isDirectory() ? sources(path) : /\.(tsx?|json|patch)$/.test(path) ? [path] : []
  })
}
export function inputHash() {
  const files = [...sources('src'), ...sources('imports'), ...sources('patches'), 'index.tsx', 'left.circuit.tsx', 'right.circuit.tsx', 'stand.circuit.tsx', 'tsconfig.json', 'tscircuit.config.json', 'package.json', 'bun.lock'].sort()
  const hash = createHash('sha256')
  for (const path of files) hash.update(path).update('\0').update(readFileSync(path)).update('\0')
  return { sha256: hash.digest('hex'), files }
}
