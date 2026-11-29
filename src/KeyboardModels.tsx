import * as React from 'react'
import { assembly } from 'tscircuit'
import { jscadPlanner as cad, type Color, type Vector3D } from 'jscad-planner'
import { chocSwitchCadModel } from '../imports/CPG135001D02'
import { geometryFor, type Half } from './mechanicalGeometry'

function coloredBox(position: Vector3D, size: Vector3D, color: Color) {
  return cad.transforms.translate(position, cad.colors.colorize(color, cad.primitives.cuboid({size})))
}

/** Assembly models add no duplicate electrical pads, holes or silkscreen. */
export function KeyboardModels({ half }: { half: Half }) {
  const geometry = geometryFor(half)
  const screenX = half === 'left' ? 53.3 : -53.3
  return <>
    {geometry.keys.map(key => {
      const cap = cad.booleans.subtract(
        cad.primitives.roundedCuboid({size:[17.4,16.4,3.8],roundRadius:.7,segments:16}),
        cad.transforms.translate([0,0,-1.5],cad.primitives.cuboid({size:[14.4,13.4,2.2]})),
      )
      const color: Color = key.row===4 ? [.29,.49,.61] : [.91,.93,.94]
      const keycap = cad.transforms.translate([key.x,key.y,7.5],
        cad.transforms.rotateZ(key.rotation*Math.PI/180,cad.colors.colorize(color,cap)))
      return <React.Fragment key={key.reference}>
        <assembly.part name={`${key.reference}_KEY`} displayName={`${key.reference} Kailh Choc V1 switch`}
          purchaseUrls={['https://jlcpcb.com/partdetail/C400230']}
          cadModel={{...chocSwitchCadModel,modelOriginPosition:{x:0,y:0,z:-3},
            positionOffset:{x:key.x,y:key.y,z:.8},pcbRotationOffset:key.rotation+180}}/>
        <assembly.part name={`${key.reference}_CAP`} displayName={`${key.reference} keycap envelope (illustrative)`}
          cadModel={{jscad:keycap,modelUnitToMmScale:1}}/>
      </React.Fragment>
    })}
    <assembly.part name="LCD_GLASS" displayName="Sharp LS011B7DH03 raw glass, catalog envelope"
      cadModel={{jscad:coloredBox([screenX,29,4.9725],[14,32,.745],[.16,.18,.18])}}/>
    <assembly.part name="LCD_ACTIVE" displayName="LCD active area (illustrative unpowered appearance)"
      cadModel={{jscad:coloredBox([screenX,29,5.351],[10.744,25.28,.012],[.65,.70,.65])}}/>
    <assembly.part name="LCD_FLEX" displayName="LCD tail envelope; folded cable fit pending"
      cadModel={{jscad:coloredBox([screenX,11.5,4.65],[5.5,3,.1],[.69,.36,.08])}}/>
    <assembly.part name="BATTERY_CELL" displayName="Protected Li-ion cell envelope (29 x 36 x 4.75 mm)"
      cadModel={{jscad:coloredBox([half==='left'?-8:8,5,-6.625],[29,36,4.75],[.62,.65,.68])}}/>
    <assembly.part name="ENC1_KNOB" displayName="Encoder knob envelope (illustrative)"
      cadModel={{jscad:cad.transforms.translate([geometry.encoder.x,geometry.encoder.y,23],
        cad.colors.colorize([.26,.45,.56],cad.booleans.subtract(
          cad.primitives.cylinder({radius:6,height:10,resolution:32}),
          cad.transforms.translate([0,0,-1],cad.primitives.cylinder({radius:3.1,height:10,resolution:32})))))}}/>
  </>
}
