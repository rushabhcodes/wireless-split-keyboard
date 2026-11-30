import { readFile,writeFile,copyFile,mkdir,cp,readdir } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { convertCircuitJsonToPcbSvg,convertCircuitJsonToSchematicSvg } from 'circuit-to-svg'
import { inputHash } from './input-hash'
const results: Record<string,unknown>={}
for(const half of ['left','right']) {
  const folder=`dist/${half}`
  const raw=await readFile(`${folder}/circuit.json`,'utf8')
  const json=JSON.parse(raw)
  const errors=json.filter((e:{type:string})=>/error|warning/.test(e.type))
  if(errors.length)throw new Error(`${half}: ${errors.length} native diagnostics`)
  await mkdir(`outputs/${half}`,{recursive:true})
  await writeFile(`outputs/${half}/keyboard.circuit.json`,raw)
  await writeFile(`outputs/${half}/build-diagnostics.json`,'[]\n')
  for(const layer of ['top','bottom'] as const)await writeFile(`outputs/${half}/pcb-${layer}.svg`,convertCircuitJsonToPcbSvg(json,{layer}))
  if(existsSync(`${folder}/schematic.svg`))await copyFile(`${folder}/schematic.svg`,`outputs/${half}/schematic.svg`)
  else await writeFile(`outputs/${half}/schematic.svg`,convertCircuitJsonToSchematicSvg(json))
  if(existsSync(`${folder}/3d.glb`))await copyFile(`${folder}/3d.glb`,`outputs/${half}/keyboard-placement.glb`)
  for(const asset of ['3d.png','pcb.png','assembly.svg','tenting-10deg.glb','tenting-10deg.png','battery-bay.glb','battery-bay.png']) {
    if(existsSync(`${folder}/${asset}`))await copyFile(`${folder}/${asset}`,`outputs/${half}/${asset}`)
  }
  await copyFile(`${folder}/schematics/01-matrix.png`,`outputs/${half}/schematic.png`)
  await cp(`${folder}/schematics`,`outputs/${half}/schematics`,{recursive:true})
  await copyFile(`${folder}/preview-quality.json`,`outputs/${half}/preview-quality.json`)
  await mkdir(`outputs/${half}/__snapshots__`,{recursive:true})
  for(const [from,to] of [['3d.png','3d.snap.png'],['pcb.png','pcb.snap.png'],['pcb.svg','pcb.snap.svg'],['schematic.svg','schematic.snap.svg']]) {
    await copyFile(`${folder}/${from}`,`outputs/${half}/__snapshots__/keyboard.circuit-${to}`)
  }
  await cleanSvgFiles(`outputs/${half}`)
  results[half]={elements:json.length,diagnostics:errors.length,pcbTraces:json.filter((e:{type:string})=>e.type==='pcb_trace').length,vias:json.filter((e:{type:string})=>e.type==='pcb_via').length}
}
await writeFile('outputs/build-manifest.json',JSON.stringify({generatedAt:new Date().toISOString(),builder:'tsci build + native 4096px GLB textures and seven A4 schematic sheets via src/build-project.ts',inputs:inputHash(),results,status:'ROUTED PROTOTYPE — hardware validation pending'},null,2)+'\n')
console.log(results)

async function cleanSvgFiles(folder:string) {
  for(const entry of await readdir(folder,{withFileTypes:true})) {
    const file=`${folder}/${entry.name}`
    if(entry.isDirectory())await cleanSvgFiles(file)
    else if(file.endsWith('.svg')) {
      const svg=await readFile(file,'utf8')
      const clean=svg.replace(/[ \t]+$/gm,'')
      if(clean!==svg)await writeFile(file,clean)
    }
  }
}
