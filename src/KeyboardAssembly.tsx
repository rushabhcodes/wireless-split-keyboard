import * as React from 'react'
import { assembly, jscad } from 'tscircuit'
import { KeyboardModels } from './KeyboardModels'
import { KeyboardHalf } from './KeyboardHalf'
import { placement } from './componentPlacement'
import { geometryFor, type Half } from './mechanicalGeometry'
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
  for (const [reference, expected] of [['SW_PWR',plan.switch],['J_USB',plan.usb]] as const) {
    const actual=placement(half,reference,{x:0,y:0,rotation:0,side:'bottom'})
    if(Math.hypot(actual.x-expected.x,actual.y-expected.y)>.001 || actual.rotation!==expected.rotation || actual.side!==expected.side) {
      throw new Error(`Enclosure access is stale; regenerate the enclosure plan after moving ${reference}`)
    }
  }
  return <assembly.device name={`WIRELESS_SPLIT_KEYBOARD_${half.toUpperCase()}`}>
    <KeyboardHalf half={half}/>
    {plan.parts.map(part=><React.Fragment key={part.name}>
      <assembly.printedpart name={part.name} displayName={part.label} color={part.color} material="pla"
        jscad={<PrintedSolid solids={part.solids}/>}/>
    </React.Fragment>)}
    <KeyboardModels half={half}/>
    <assembly.explosion.stage name="open-case">
      <assembly.explosion.move targetRefs={geometryFor(half).keys.flatMap(key=>[`${key.reference}_KEY`,`${key.reference}_CAP`])} offZ={26}/>
      <assembly.explosion.move targetRefs={geometryFor(half).mountingHoles.slice(2).map(h=>`MOUNT_SCREW_${h.reference}`)} offZ={18}/>
      <assembly.explosion.move targetRefs={geometryFor(half).mountingHoles.slice(2).map(h=>`MOUNT_SCREW_${h.reference}`)} offX={half==='left'?-160:160}/>
      <assembly.explosion.move targetRefs={['CASE_PLATE','LCD_GLASS','LCD_ACTIVE']} offZ={18}/>
      <assembly.explosion.move targetRefs={plan.parts.filter(p=>p.name.startsWith('SPACER_')).map(p=>p.name)} offZ={8}/>
    </assembly.explosion.stage>
    <assembly.explosion.stage name="battery-access">
      <assembly.explosion.move targetRefs={['CASE_BASE']} offZ={-20}/>
      <assembly.explosion.move targetRefs={['BATTERY_CELL','BATTERY_LABEL']} offZ={-10}/>
    </assembly.explosion.stage>
  </assembly.device>
}
