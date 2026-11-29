import { inputHash } from './input-hash'
import { Circuit } from '@tscircuit/core'
import Left from '../src/LeftKeyboard'
import Right from '../src/RightKeyboard'
import { KeyboardHalf } from '../src/KeyboardHalf'
import { convertCircuitJsonToPcbSvg, convertCircuitJsonToSchematicSvg } from 'circuit-to-svg'
import { mkdir, writeFile } from 'node:fs/promises'
const inputs = inputHash()
const results: Record<string, unknown> = {}
let failed = false
const placementOnly = process.argv.includes('--placement-only')
for (const [half, Component] of [['left',Left],['right',Right]] as const) {
  console.log(`Building ${half}`)
  const circuit=new Circuit()
  circuit.add(placementOnly ? KeyboardHalf({half,placementOnly:true}) : Component())
  await circuit.renderUntilSettled()
  const json=circuit.getCircuitJson()
  await mkdir(`outputs/${half}`,{recursive:true})
  await writeFile(`outputs/${half}/keyboard.circuit.json`,JSON.stringify(json,null,2)+'\n')
  for(const side of ['top','bottom'] as const) await writeFile(`outputs/${half}/pcb-${side}.svg`,convertCircuitJsonToPcbSvg(json,{layer:side}))
  await writeFile(`outputs/${half}/schematic.svg`,convertCircuitJsonToSchematicSvg(json))
  const errors=json.filter(e=>e.type.includes('error'))
  await writeFile(`outputs/${half}/build-diagnostics.json`,JSON.stringify(errors,null,2)+'\n')
  results[half] = { elements: json.length, diagnostics: errors.length, pcbTraces: json.filter(e => e.type === 'pcb_trace').length }
  failed ||= errors.length > 0
  console.log(`${half}: ${json.length} elements, ${errors.length} diagnostics`)
}

await writeFile('outputs/build-manifest.json', JSON.stringify({ generatedAt: new Date().toISOString(), inputs, results, status: placementOnly ? 'PLACEMENT ONLY' : 'ROUTED PROTOTYPE — hardware validation pending' }, null, 2) + '\n')
if (failed) process.exitCode = 1
