import * as React from 'react'
import { assembly } from 'tscircuit'
import { jscadPlanner as cad, type Color } from 'jscad-planner'
import { coloredBox, mechanical, knobModel, mountingScrewModel } from './mechanicalModels'
import { chocSwitchCadModel } from '../imports/CPG135001D02'
import { geometryFor, type Half } from './mechanicalGeometry'

/** Assembly models add no duplicate electrical pads, holes or silkscreen. */
export function KeyboardModels({ half }: { half: Half }) {
  const geometry = geometryFor(half)
  const screenX = half === 'left' ? 53.3 : -53.3
  return <>
    {geometry.keys.map(key => {
      const cap = cad.booleans.subtract(
        cad.primitives.roundedCuboid({size:[mechanical.keycap.width,mechanical.keycap.depth,mechanical.keycap.height],roundRadius:.7,segments:16}),
        cad.transforms.translate([0,0,-1.5],cad.primitives.cuboid({size:[14.4,14.4,2.2]})),
      )
      const color: Color = key.row===4 ? [.29,.49,.61] : [.91,.93,.94]
      const keycap = cad.transforms.translate([key.x,key.y,mechanical.keycap.centerZ],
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
    {geometry.mountingHoles.slice(2).map(hole=><assembly.part key={hole.reference}
      name={`MOUNT_SCREW_${hole.reference}`} displayName="M2 x 12 button-head envelope, 3.5 mm OD / 1.3 mm head"
      cadModel={{jscad:cad.transforms.translate([hole.x,hole.y,0],mountingScrewModel)}}/>)}
    <assembly.part name="LCD_GLASS" displayName="Sharp LS011B7DH03 raw glass, catalog envelope"
      cadModel={{jscad:coloredBox([screenX,29,2.1725],[14,32,.745],[.16,.18,.18])}}/>
    <assembly.part name="LCD_ACTIVE" displayName="LCD active area (illustrative unpowered appearance)"
      cadModel={{jscad:coloredBox([screenX,30.173,2.551],[10.744,25.28,.012],[.65,.70,.65])}}/>
    <assembly.part name="LCD_FLEX" displayName="LCD 13.63 mm tail envelope, 7.3 mm maximum neck and 6.5 mm stiffener"
      cadModel={{jscad:cad.booleans.union(
        coloredBox([screenX,8.51,1.95],[7.3,8.98,.13],[.69,.36,.08]),
        coloredBox([screenX,1.695,1.95],[6.5,4.65,.3],[.69,.36,.08]))}}/>
    <assembly.part name="BATTERY_CELL" displayName="Protected Li-ion cell envelope (29 x 36 x 4.75 mm)"
      cadModel={{jscad:coloredBox([half==='left'?-8:8,5,-6.625],[29,36,4.75],[.62,.65,.68])}}/>
    <assembly.part name="BATTERY_LABEL" displayName="Protected cell label (illustrative)"
      cadModel={{jscad:coloredBox([half==='left'?-8:8,5,-4.225],[22,26,.05],[.94,.94,.90])}}/>
    <assembly.part name="ENC1_KNOB" displayName="Printed 14 x 10 mm low-mounted knob, radial M3 grub screw"
      cadModel={{jscad:cad.transforms.translate([geometry.encoder.x,geometry.encoder.y,mechanical.knob.centerZ],
        cad.colors.colorize([.26,.45,.56],knobModel))}}/>
  </>
}
