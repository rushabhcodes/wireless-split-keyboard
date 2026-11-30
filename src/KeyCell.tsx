import * as React from 'react'
import { CPG135001S30 } from '../imports/CPG135001S30'
import { A_1N4148W } from '../imports/A_1N4148W'
import type { Half, KeyPosition } from './mechanicalGeometry'
export function KeyCell({position,half}: {position:KeyPosition;half:Half}) {
  const n=Number(position.reference.slice(2))
  const a=(position.rotation+180)*Math.PI/180
  // The imported socket origin is between contact holes, not at the switch stem.
  // The catalog footprint is authored on top; native bottom placement mirrors X.
  const socketX=position.x+2.5*Math.cos(a)-4.8*Math.sin(a)
  const socketY=position.y+2.5*Math.sin(a)+4.8*Math.cos(a)
  const diodeX=position.x+7.5*Math.sin(a), diodeY=position.y-7.5*Math.cos(a)
  return <>
    <CPG135001S30 name={`SW${n}`} compactOuterLand={[6,12,18,24].includes(n)}
      pcbX={socketX} pcbY={socketY} pcbRotation={position.rotation} layer="bottom"
      schX={position.column*5} schY={-position.row*3.5}
      schSectionName="matrix" schWidth={1.4} schHeight={1.2}
      connections={{pin1:`net.COL${position.column}`,pin2:`net.KEY${n}`}} />
    <A_1N4148W name={`D${n}`} layer="bottom"
      pcbX={diodeX+(n===26&&half==='right'?1.5:0)} pcbY={diodeY} pcbRotation={0}
      schX={position.column*5+2.5} schY={-position.row*3.5} schSectionName="matrix"
      connections={{anode:`net.KEY${n}`,cathode:`net.ROW${position.row}`}} />
  </>
}
