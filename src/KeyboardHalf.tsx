import { Nrf52840 } from './Nrf52840'
import { RadioFrontend } from './RadioFrontend'
import { BatteryPower } from './BatteryPower'
import { Display } from './Display'
import { UsbC } from './UsbC'
import { Encoder } from './Encoder'
import { Programming } from './Programming'
import * as React from 'react'
import { geometryFor, type Half } from './mechanicalGeometry'
import { KeyCell } from './KeyCell'
import { persistedRouting } from './routing'
export function KeyboardHalf({half,routeMatrix=false,placementOnly=false}: {half:Half;routeMatrix?:boolean;placementOnly?:boolean}) {
 const g=geometryFor(half)
 return <board title={`Custom Sofle ${half} — routed prototype`} name={`custom_sofle_${half}`}
   outline={g.outline} layers={4} thickness={1.6} routingDisabled={placementOnly} routeRemaining={false}
   allowBlindAndBuriedVias={true} isViaInPadAllowed={true} autorouter={{local:true,allowViaInPad:true}}
   minTraceWidth={.125} minTraceToPadEdgeClearance={.1} minPadEdgeToPadEdgeClearance={.1}
   minViaHoleDiameter={.15} minViaPadDiameter={.35} minViaEdgeToPadEdgeClearance={.1}
   schAutoLayoutEnabled={false}>
   <schematicsection name="rail_decoupling" displayName="3V decoupling" sectionTitleFontSize={.18}/>
   <schematicsection name="matrix" displayName="Choc matrix / COL2ROW" sectionTitleFontSize={.18} />
   {g.mountingHoles.map(h=><React.Fragment key={h.reference}>{h.plated
      ? <platedhole name={h.reference} pcbX={h.x} pcbY={h.y} shape="circle" holeDiameter={h.diameter} outerDiameter={h.padDiameter} />
      : <hole name={h.reference} pcbX={h.x} pcbY={h.y} diameter={h.diameter} />}</React.Fragment>)}
   {g.keys.map(k=><KeyCell key={k.reference} position={k} half={half}/>)}
 {routeMatrix&&<autoroutingphase name="matrix-cell-only" autorouter="auto-local" connections={[...g.keys.map(k=>`.${k.reference} > .OUT`),'.ENC1 > .S2']}/>}
 {!placementOnly&&!routeMatrix&&<autoroutingphase name="complete-verified-routing" algorithmFn={persistedRouting(half)}/>}
 <Encoder half={half}/><Nrf52840 half={half}/><RadioFrontend half={half}/>
   <BatteryPower half={half}/><Display half={half}/><UsbC half={half}/><Programming half={half}/>
 {!placementOnly&&!routeMatrix&&(['inner1','inner2'] as const).map(layer=>
   <React.Fragment key={layer}><copperpour name={`GND_${layer}`} layer={layer} connectsTo="net.GND"
    clearance={.125} traceMargin={.125} padMargin={.125} boardEdgeMargin={.25} cutoutMargin={.2}
    useThermalReliefs={false}/></React.Fragment>
 )}
 </board>
}
