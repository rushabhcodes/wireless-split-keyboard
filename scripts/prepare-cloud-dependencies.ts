/** Cloud images link bundled packages outside the project, bypassing project patches. */
import { readFileSync, rmSync } from 'node:fs'
import { resolve } from 'node:path'

const project = JSON.parse(readFileSync('package.json', 'utf8'))
if (project.name !== 'wireless-split-keyboard') throw new Error('Unexpected project directory')
// node_modules is generated. Removing links here never removes their external targets.
rmSync(resolve('node_modules'), { recursive: true, force: true })
const install = Bun.spawn([process.execPath, 'install', '--frozen-lockfile'], {
  stdout: 'inherit', stderr: 'inherit',
})
if (await install.exited !== 0) throw new Error('Clean project dependency installation failed')
console.log('Installed isolated project dependencies, including pinned package patches')
