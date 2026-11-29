import { readFile,writeFile,copyFile,mkdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { convertCircuitJsonToPcbSvg,convertCircuitJsonToSchematicSvg } from 'circuit-to-svg'
import { inputHash } from './input-hash'
const results: Record<string,unknown>={}
for(const half of ['left','right']) {
  const folder=`dist/${half}`
  const raw=await readFile(`${folder}/circuit.json`,'utf8')
  const json=JSON.parse(raw)
  const errors=json.filter((e:{type:string})=>e.type.includes('error'))
  if(errors.length)throw new Error(`${half}: ${errors.length} native diagnostics`)
  await mkdir(`outputs/${half}`,{recursive:true})
  await writeFile(`outputs/${half}/keyboard.circuit.json`,raw)
  await writeFile(`outputs/${half}/build-diagnostics.json`,'[]\n')
  for(const layer of ['top','bottom'] as const)await writeFile(`outputs/${half}/pcb-${layer}.svg`,convertCircuitJsonToPcbSvg(json,{layer}))
  await writeFile(`outputs/${half}/schematic.svg`,convertCircuitJsonToSchematicSvg(json))
  if(existsSync(`${folder}/3d.glb`))await copyFile(`${folder}/3d.glb`,`outputs/${half}/keyboard-placement.glb`)
  for(const asset of ['3d.png','pcb.png','assembly.svg']) {
    if(existsSync(`${folder}/${asset}`))await copyFile(`${folder}/${asset}`,`outputs/${half}/${asset}`)
  }
  results[half]={elements:json.length,diagnostics:errors.length,pcbTraces:json.filter((e:{type:string})=>e.type==='pcb_trace').length,vias:json.filter((e:{type:string})=>e.type==='pcb_via').length}
}
await writeFile('outputs/build-manifest.json',JSON.stringify({generatedAt:new Date().toISOString(),builder:'tsci build --disable-parts-engine --pcb-png --svgs --glbs --3d-png --all-images',inputs:inputHash(),results,status:'ROUTED PROTOTYPE — hardware validation pending'},null,2)+'\n')
console.log(results)
