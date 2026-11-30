import * as React from 'react'
import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["P0_31","AIN7","A8"],
  pin2: ["P0_29","AIN5","A10"],
  pin3: ["P0_02","AIN0","A12"],
  pin4: ["P1_15","A14"],
  pin5: ["P1_13","A16"],
  pin6: ["DEC2","A18"],
  pin7: ["P1_10","A20"],
  pin8: ["VDD1","A22"],
  pin9: ["XC2","A23"],
  pin10: ["VDD2","B1"],
  pin11: ["DCC","B3"],
  pin12: ["DEC4","B5"],
  pin13: ["VSS","B7"],
  pin14: ["P0_30","AIN6","B9"],
  pin15: ["P0_28","AIN4","B11"],
  pin16: ["P0_03","AIN1","B13"],
  pin17: ["P1_14","B15"],
  pin18: ["P1_12","B17"],
  pin19: ["P1_11","B19"],
  pin20: ["XC1","B24"],
  pin21: ["DEC1","C1"],
  pin22: ["P0_00","XL1","D2"],
  pin23: ["DEC3","D23"],
  pin24: ["DEC6","E24"],
  pin25: ["P0_01","XL2","F2"],
  pin26: ["VSS_PA","F23"],
  pin27: ["P0_26","G1"],
  pin28: ["P0_27","H2"],
  pin29: ["ANT","H23"],
  pin30: ["P0_04","AIN2","J1"],
  pin31: ["P0_10","NFC2","J24"],
  pin32: ["P0_05","AIN3","K2"],
  pin33: ["P0_06","L1"],
  pin34: ["P0_09","NFC1","L24"],
  pin35: ["P0_07","TRACECLK","M2"],
  pin36: ["P0_08","N1"],
  pin37: ["DEC5","N24"],
  pin38: ["P1_08","P2"],
  pin39: ["P1_07","P23"],
  pin40: ["P1_09","TRACEDATA3","R1"],
  pin41: ["P1_06","R24"],
  pin42: ["P0_11","T2"],
  pin43: ["P1_05","T23"],
  pin44: ["P0_12","TRACEDATA1","U1"],
  pin45: ["P1_04","U24"],
  pin46: ["P1_03","V23"],
  pin47: ["VDD3","W1"],
  pin48: ["P1_02","W24"],
  pin49: ["VDDH","Y2"],
  pin50: ["P1_01","Y23"],
  pin51: ["SWDCLK","AA24"],
  pin52: ["DCCH","AB2"],
  pin53: ["DECUSB","AC5"],
  pin54: ["P0_14","AC9"],
  pin55: ["P0_16","AC11"],
  pin56: ["P0_18","nRESET","AC13"],
  pin57: ["P0_19","AC15"],
  pin58: ["P0_21","AC17"],
  pin59: ["P0_23","AC19"],
  pin60: ["P0_25","AC21"],
  pin61: ["VBUS","AD2"],
  pin62: ["D_NEG","AD4"],
  pin63: ["D_POS","AD6"],
  pin64: ["P0_13","AD8"],
  pin65: ["P0_15","AD10"],
  pin66: ["P0_17","AD12"],
  pin67: ["VDD4","AD14"],
  pin68: ["P0_20","AD16"],
  pin69: ["P0_22","AD18"],
  pin70: ["P0_24","AD20"],
  pin71: ["P1_00","TRACEDATA0","AD22"],
  pin72: ["VDD5","AD23"],
  pin73: ["EP"],
  pin74: ["SWDIO","AC24"]
} as const

export const NRF52840_QIAA_R = (props: Omit<ChipProps<typeof pinLabels>, 'pinAttributes'> & Pick<ChipProps, 'pinAttributes'>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C190794"
  ]
}}
      manufacturerPartNumber="NRF52840-QIAA-R"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-3.24993mm" pcbY="-1.249934mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin2"]} pcbX="-3.24993mm" pcbY="-0.750062mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin3"]} pcbX="-3.24993mm" pcbY="-0.249936mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin4"]} pcbX="-3.24993mm" pcbY="0.249936mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin5"]} pcbX="-3.24993mm" pcbY="0.750062mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin6"]} pcbX="-3.24993mm" pcbY="1.249934mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin7"]} pcbX="-3.24993mm" pcbY="1.75006mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin8"]} pcbX="-3.24993mm" pcbY="2.249932mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin9"]} pcbX="-3.24993mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin10"]} pcbX="-2.750058mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin11"]} pcbX="-2.750058mm" pcbY="-2.499868mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin12"]} pcbX="-2.750058mm" pcbY="-1.999996mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin13"]} pcbX="-2.750058mm" pcbY="-1.49987mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin14"]} pcbX="-2.750058mm" pcbY="-0.999998mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin15"]} pcbX="-2.750058mm" pcbY="-0.499872mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin16"]} pcbX="-2.750058mm" pcbY="0mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin17"]} pcbX="-2.750058mm" pcbY="0.500126mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin18"]} pcbX="-2.750058mm" pcbY="0.999998mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin19"]} pcbX="-2.750058mm" pcbY="1.500124mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin20"]} pcbX="-2.750058mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin21"]} pcbX="-2.249932mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin22"]} pcbX="-1.999996mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin23"]} pcbX="-1.999996mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin24"]} pcbX="-1.75006mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin25"]} pcbX="-1.49987mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin26"]} pcbX="-1.49987mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin27"]} pcbX="-1.249934mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin28"]} pcbX="-0.999998mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin29"]} pcbX="-0.999998mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin30"]} pcbX="-0.750062mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin31"]} pcbX="-0.750062mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin32"]} pcbX="-0.499872mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin33"]} pcbX="-0.249936mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin34"]} pcbX="-0.249936mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin35"]} pcbX="0mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin36"]} pcbX="0.249936mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin37"]} pcbX="0.249936mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin38"]} pcbX="0.500126mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin39"]} pcbX="0.499872mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin40"]} pcbX="0.750062mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin41"]} pcbX="0.750062mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin42"]} pcbX="0.999998mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin43"]} pcbX="0.999998mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin44"]} pcbX="1.249934mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin45"]} pcbX="1.249934mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin46"]} pcbX="1.49987mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin47"]} pcbX="1.75006mm" pcbY="-3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin48"]} pcbX="1.75006mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin49"]} pcbX="1.999996mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin50"]} pcbX="1.999996mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin51"]} pcbX="2.249932mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin52"]} pcbX="2.500122mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin53"]} pcbX="2.750058mm" pcbY="-1.999996mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin54"]} pcbX="2.750058mm" pcbY="-0.999998mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin55"]} pcbX="2.750058mm" pcbY="-0.499872mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin56"]} pcbX="2.750058mm" pcbY="0mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin57"]} pcbX="2.750058mm" pcbY="0.500126mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin58"]} pcbX="2.750058mm" pcbY="0.999998mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin59"]} pcbX="2.750058mm" pcbY="1.500124mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin60"]} pcbX="2.750058mm" pcbY="1.999996mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin61"]} pcbX="3.24993mm" pcbY="-2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin62"]} pcbX="3.24993mm" pcbY="-2.249932mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin63"]} pcbX="3.24993mm" pcbY="-1.75006mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin64"]} pcbX="3.24993mm" pcbY="-1.249934mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin65"]} pcbX="3.24993mm" pcbY="-0.750062mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin66"]} pcbX="3.24993mm" pcbY="-0.249936mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin67"]} pcbX="3.24993mm" pcbY="0.249936mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin68"]} pcbX="3.24993mm" pcbY="0.750062mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin69"]} pcbX="3.24993mm" pcbY="1.249934mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin70"]} pcbX="3.24993mm" pcbY="1.75006mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin71"]} pcbX="3.24993mm" pcbY="2.249932mm" radius="0.1250061mm" shape="circle" />
<smtpad portHints={["pin72"]} pcbX="3.24993mm" pcbY="2.750058mm" radius="0.1250061mm" shape="circle" />
<smtpad noSolderPaste portHints={["pin73"]} pcbX="0mm" pcbY="0mm" width="4.850003mm" height="4.850003mm" shape="rect" />
<smtpad portHints={["pin74"]} pcbX="2.750058mm" pcbY="3.24993mm" radius="0.1250061mm" shape="circle" />
<silkscreenpath route={[{"x":-3.5001200000000097,"y":-3.0500319999999874},{"x":-2.999994000000001,"y":-3.549903999999998},{"x":-2.990850000000009,"y":-3.549903999999998}]} />
<silkscreenpath route={[{"x":3.5500056000000058,"y":-3.5500055999999915},{"x":3.5500056000000058,"y":3.549980199999993},{"x":-3.549980199999993,"y":3.549980199999993},{"x":-3.549980199999993,"y":-3.5500055999999915},{"x":3.5500056000000058,"y":-3.5500055999999915}]} />
<silkscreencircle pcbX="-3.350006mm" pcbY="-3.850132mm" radius="0.100076mm" />
<silkscreentext text="{NAME}" pcbX="0.008128mm" pcbY="4.547872mm" anchorAlignment="center" fontSize="1mm" />
<fabricationnotepath route={[{"x":-3.549980199999993,"y":-2.7999944000000028},{"x":-3.549980199999993,"y":-3.5500056000000058},{"x":-2.7999943999999886,"y":-3.5500056000000058},{"x":-3.549980199999993,"y":-2.7999944000000028}]} strokeWidth="0mm" isFilled hasStroke={false} />
<courtyardoutline outline={[{"x":-3.7499930000000035,"y":3.7499929999999893},{"x":3.7499930000000035,"y":3.7499929999999893},{"x":3.7499930000000035,"y":-3.7499929999999893},{"x":-3.7499930000000035,"y":-3.7499929999999893},{"x":-3.7499930000000035,"y":3.7499929999999893}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C190794.obj?uuid=766a57c2d96e4e63aab255597c4e7669",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C190794.step?uuid=766a57c2d96e4e63aab255597c4e7669",
        pcbRotationOffset: 90,
        modelOriginPosition: { x: 0, y: 0, z: 0 },
      }}
      {...props}
    />
  )
}