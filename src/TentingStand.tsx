import * as React from 'react'
import { assembly } from 'tscircuit'
import { jscadPlanner as cad, type Vector3D } from 'jscad-planner'
import tenting from './generated/tenting.json'
import type { Half } from './mechanicalGeometry'

/** Optional lift-out cradle, built natively from the same watertight STL plan. */
export function TentingStand({half,angle=10}:{half:Half;angle?:5|10|15}) {
  const plan=tenting.halves[half][String(angle) as '5'|'10'|'15']
  return <assembly.printedpart name={plan.name} displayName={`${half} ${angle}° inner-edge tenting cradle`}
    material="pla" color="#263b4d" cadModel={{jscad:cad.geometries.geom3.create(plan.faces.map(face=>({vertices:face.map(i=>plan.vertices[i] as Vector3D)})))}}/>
}
