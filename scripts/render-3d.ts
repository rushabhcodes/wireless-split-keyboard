import { convertCircuitJsonToGltf } from 'circuit-json-to-gltf'
import { readFile,writeFile } from 'node:fs/promises'
for(const half of ['left','right']) {
 const json=JSON.parse(await readFile(`outputs/${half}/keyboard.circuit.json`,'utf8'))
 const result=await convertCircuitJsonToGltf(json,{format:'glb',includeModels:true,boardTextureResolution:1200})
 await writeFile(`outputs/${half}/keyboard-placement.glb`,new Uint8Array(result as ArrayBuffer))
 console.log(`${half}: 3D placement GLB written`)
}
