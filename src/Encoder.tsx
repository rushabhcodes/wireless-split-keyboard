import * as React from 'react'
import type { Half } from './mechanicalGeometry'
import { geometryFor } from './mechanicalGeometry'
import { EC11E15244B2 } from '../imports/EC11E15244B2'
import { A_1N4148W } from '../imports/A_1N4148W'
/** Shaft anchor and rotation are locked to Sofle SW31. Physical EC11E15244B2,
 * terminal labels A,C,B and D,E checked against Alps drawing. Hand-soldered.
 */
export function Encoder({half}:{half:Half}) {
 const p=geometryFor(half).encoder
 return <>
 <schematicsection name="encoder" displayName="EC11 quadrature + push" sectionTitleFontSize={.4}/>
 <EC11E15244B2 name="ENC1"
  pcbX={p.x} pcbY={p.y} pcbRotation={(p.rotation+270)%360} layer="top"
  schX={5} schY={-23.5} schSectionName="encoder" schWidth={1.485} schHeight={.8}
  connections={{pin8:'net.encoderA',pin10:'net.encoderB',pin9:'net.GND',pin11:'net.COL0',pin12:'net.KEY_ENCODER',pin6:'net.GND',pin7:'net.GND'}}/>
 <A_1N4148W name="D_ENC" layer="bottom" pcbX={p.x+(half==='left'?-8:8)} pcbY={p.y-8}
   schX={10} schY={-23.5} schSectionName="encoder" connections={{anode:'net.KEY_ENCODER',cathode:'net.ROW4'}}/>
 </>
}
