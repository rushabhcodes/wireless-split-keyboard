import * as React from 'react'
import { Circuit } from '@tscircuit/core'
import { KeyboardHalf } from '../src/KeyboardHalf'
import { convertCircuitJsonToPcbSvg } from 'circuit-to-svg'
import { mkdir,writeFile } from 'node:fs/promises'
const half=(process.argv[2]??'right') as 'left'|'right'
if(!['left','right'].includes(half)) throw new Error('Expected left or right')
const c=new Circuit()
c.add(<KeyboardHalf half={half} routeMatrix />)
await c.renderUntilSettled()
const json=c.getCircuitJson()
await mkdir(`outputs/routing-experiments/${half}`,{recursive:true})
await writeFile(`outputs/routing-experiments/${half}/matrix.circuit.json`,JSON.stringify(json,null,2)+'\n')
await writeFile(`outputs/routing-experiments/${half}/matrix.svg`,convertCircuitJsonToPcbSvg(json))
const diagnostics=json.filter(e=>e.type.includes('error'))
const summary={status:'EXPERIMENT ONLY; not accepted for manufacturing',traces:json.filter(e=>e.type==='pcb_trace').length,errors:json.filter(e=>e.type.includes('error')).map(e=>({type:e.type,message:'message' in e?e.message:undefined}))}
await writeFile(`outputs/routing-experiments/${half}/summary.json`,JSON.stringify(summary,null,2)+'\n')
console.log(JSON.stringify(summary,null,2))
if(diagnostics.some(e=>e.type!=='pcb_port_not_connected_error')) process.exitCode=1
