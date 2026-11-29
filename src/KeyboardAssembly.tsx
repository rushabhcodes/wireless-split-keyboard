import * as React from 'react'
import { assembly, jscad } from 'tscircuit'
import { KeyboardHalf } from './KeyboardHalf'
import { placement } from './componentPlacement'
import type { Half } from './mechanicalGeometry'
import enclosure from './generated/enclosure.json'

type PolygonPlan = { outer: number[][]; holes: number[][][] }
type SolidPlan = { z: number; height: number; polygons: PolygonPlan[] }
const points = (ring: number[][]): [number,number][] => ring.map(([x,y])=>[x,y])
function Outline({polygon}:{polygon:PolygonPlan}) {
  const outer=<jscad.polygon points={points(polygon.outer)}/>
  return polygon.holes.length ? <jscad.subtract>{outer}
    {polygon.holes.map((ring,i)=><React.Fragment key={i}><jscad.polygon points={points(ring)}/></React.Fragment>)}
  </jscad.subtract> : outer
}
function PrintedSolid({solids}:{solids:SolidPlan[]}) {
  return <jscad.union>{solids.map((solid,i)=><React.Fragment key={i}>
    <jscad.translate offset={[0,0,solid.z]}>
      <jscad.extrudeLinear height={solid.height}>
        <jscad.union>{solid.polygons.map((polygon,j)=><React.Fragment key={j}><Outline polygon={polygon}/></React.Fragment>)}</jscad.union>
      </jscad.extrudeLinear>
    </jscad.translate>
  </React.Fragment>)}</jscad.union>
}
export function KeyboardAssembly({half}:{half:Half}) {
  const plan=enclosure.halves[half]
  const sw=placement(half,'SW_PWR',{x:0,y:0,rotation:0,side:'top'})
  if(Math.hypot(sw.x-plan.switch.x,sw.y-plan.switch.y)>.001||sw.rotation!==plan.switch.rotation) {
    throw new Error('Enclosure switch access is stale; regenerate the enclosure plan after moving SW_PWR')
  }
  return <assembly.device name={`WIRELESS_SPLIT_KEYBOARD_${half.toUpperCase()}`}>
    <KeyboardHalf half={half}/>
    {plan.parts.map(part=><React.Fragment key={part.name}>
      <assembly.printedpart name={part.name} displayName={part.label} color={part.color} material="pla"
        jscad={<PrintedSolid solids={part.solids}/>}/>
    </React.Fragment>)}
    <assembly.explosion.stage name="open-case">
      <assembly.explosion.move targetRef="CASE_PLATE" offZ={18}/>
      <assembly.explosion.move targetRefs={plan.parts.filter(p=>p.name.startsWith('SPACER_')).map(p=>p.name)} offZ={8}/>
    </assembly.explosion.stage>
  </assembly.device>
}
