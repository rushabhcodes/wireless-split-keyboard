import * as React from 'react'
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"],
  pin3: ["pin3"],
  pin4: ["pin4"],
  pin5: ["pin5"],
  pin6: ["pin6"],
  pin7: ["pin7"],
  pin8: ["pin8"],
  pin9: ["pin9"],
  pin10: ["pin10"],
  pin11: ["pin11"],
  pin12: ["pin12"]
} as const

export const FH34SRJ_10S_0_5SH_50_ = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C324723"
  ]
}}
      manufacturerPartNumber="FH34SRJ-10S-0.5SH(50)"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="2.2500463mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="1.7499203mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="1.2500483mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="0.7499223mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="0.2500503mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="-0.2500757mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="-0.7499477mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="-1.2500737mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="-1.7499457mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="-2.2500717mm" pcbY="1.2501245mm" width="0.2999994mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin11"]} pcbX="-3.2499935mm" pcbY="-1.2498705mm" width="0.3999992mm" height="0.7999984mm" shape="rect" />
<smtpad portHints={["pin12"]} pcbX="3.2499935mm" pcbY="-1.2501245mm" width="0.3999992mm" height="0.7999984mm" shape="rect" />
<silkscreenpath route={[{"x":-2.7000072999999247,"y":-1.6500983000000815},{"x":2.6999819000000116,"y":-1.6500983000000815}]} />
<silkscreenpath route={[{"x":3.4999802999999474,"y":-0.45004990000018097},{"x":3.4999802999999474,"y":1.1255628999999772}]} />
<silkscreenpath route={[{"x":3.4999802999999474,"y":1.1255628999999772},{"x":2.6311224999999467,"y":1.1255628999999772}]} />
<silkscreenpath route={[{"x":-3.500005700000088,"y":1.1255628999999772},{"x":-3.500005700000088,"y":-0.27443430000016633}]} />
<silkscreenpath route={[{"x":-3.2340169000001424,"y":2.1499194999998963},{"x":3.234220100000016,"y":2.1499194999998963}]} />
<silkscreenpath route={[{"x":3.234220100000016,"y":2.1499194999998963},{"x":3.234220100000016,"y":1.1255628999999772}]} />
<silkscreenpath route={[{"x":-3.500005700000088,"y":1.1255628999999772},{"x":-2.6311733000000004,"y":1.1255628999999772}]} />
<silkscreenpath route={[{"x":-3.2340169000001424,"y":2.1499194999998963},{"x":-3.2340169000001424,"y":1.1255628999999772}]} />
<silkscreentext text="{NAME}" pcbX="0.0206883mm" pcbY="3.1405215mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-3.750005700000088,"y":1.9001236999999946},{"x":3.7499802999999474,"y":1.9001236999999946},{"x":3.7499802999999474,"y":-2.0000980999999456},{"x":-3.750005700000088,"y":-2.0000980999999456},{"x":-3.750005700000088,"y":1.9001236999999946}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C324723.obj?uuid=ae1074c4f73a4108bff40b3ed17d6f2d",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C324723.step?uuid=ae1074c4f73a4108bff40b3ed17d6f2d",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 2.2500126999999566, y: -0.9198986999999259, z: -0.05 },
      }}
      {...props}
    />
  )
}