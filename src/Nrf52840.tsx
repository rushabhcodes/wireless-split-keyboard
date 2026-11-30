import * as React from 'react'
import nordic from './generated/nordic-config5-layout.json'
import { NRF52840_QIAA_R } from '../imports/NRF52840_QIAA_R'
import { Q22FA12800025 } from '../imports/Q22FA12800025'
import { ABS07_32_768KHZ_9_T } from '../imports/ABS07_32_768KHZ_9_T'
import packagePins from './generated/nrf-pins.json'
import { gpioNets } from './pinout'
import { placement,offsetPlacement,pcbProps } from './componentPlacement'
import { Passives,type PassiveSpec } from './components'
import type { Half } from './mechanicalGeometry'
const fixed:Record<string,string>={VDD:'VCC',VDDH:'VCC',DCCH:'VCC',VSS:'GND',VSS_PA:'GND',DEC1:'DEC1',DEC3:'DEC3',DEC4:'DEC4_6',DEC6:'DEC4_6',DEC5:'DEC5',DECUSB:'DECUSB',DCC:'DCC',VBUS:'VBUS_NRF','D-':'USB_DM','D+':'USB_DP',SWDIO:'SWDIO',SWDCLK:'SWDCLK',ANT:'RF_ANT',XC1:'XC1',XC2:'XC2','P0.18/~RESET':'RESET','XL1/P0.00':'XL1','XL2/P0.01':'XL2'}
const connections=Object.fromEntries(Object.values(packagePins).flatMap(({pin,name})=>{
 const gpio=name.match(/P[01]\.\d+/)?.[0].replace('.','_')
 const net=fixed[name]??(gpio?gpioNets[gpio]:undefined)
 return net?[[`pin${pin}`,`net.${net}`]]:[]
}))
// Nordic QIAA configuration 5, reference v1.1: 3.0V applied to VDD/VDDH/DCCH.
const caps:PassiveSpec[]=[
 {ref:'C_N9',kind:'C',value:'820pF',from:'DEC5',to:'GND',...nordic.C9},
 {ref:'C_N5',kind:'C',value:'100nF',from:'DEC1',to:'GND',...nordic.C5,dy:2.7},
 {ref:'C_N6',kind:'C',value:'4.7uF',from:'DECUSB',to:'GND',...nordic.C6,footprint:'0603',dx:5.5},
 {ref:'C_N7',kind:'C',value:'100nF',from:'VCC',to:'GND',...nordic.C7},
 {ref:'C_N8',kind:'C',value:'100nF',from:'VCC',to:'GND',...nordic.C8},
 {ref:'C_N12',kind:'C',value:'100nF',from:'VCC',to:'GND',...nordic.C12,dx:-.7,dy:4.4},
 {ref:'C_N14',kind:'C',value:'1uF',from:'VCC',to:'GND',...nordic.C14,footprint:'0603',dx:6.5,dy:4.2},
 {ref:'C_N15',kind:'C',value:'1uF',from:'DEC4_6',to:'GND',...nordic.C15,footprint:'0603',dy:6.2},
 {ref:'C_N16',kind:'C',value:'47nF',from:'DEC4_6',to:'GND',...nordic.C16},
 {ref:'C_N20',kind:'C',value:'4.7uF',from:'VCC',to:'GND',...nordic.C20,footprint:'0603'},
 {ref:'C_N21',kind:'C',value:'4.7uF',from:'VBUS_NRF',to:'GND',...nordic.C21,footprint:'0603',dx:2.15},
 {ref:'L_N2',kind:'L',value:'10uH',from:'DCC',to:'DCC_FILTER',...nordic.L2,footprint:'0603',dx:5.6,dy:6.8},
 {ref:'L_N3',kind:'L',value:'15nH',from:'DCC_FILTER',to:'DEC4_6',...nordic.L3},
 {ref:'C_X1',kind:'C',value:'12pF',from:'XC1',to:'GND',...nordic.C1,dx:-6.35},
 {ref:'C_X2',kind:'C',value:'12pF',from:'XC2',to:'GND',...nordic.C2,dx:-2.15},
 {ref:'C_XL1',kind:'C',value:'12pF',from:'XL1',to:'GND',...nordic.C17,dx:9.3},
 {ref:'C_XL2',kind:'C',value:'12pF',from:'XL2',to:'GND',...nordic.C18,dy:-.75},
 {ref:'C_DEC3',kind:'C',value:'100pF',from:'DEC3',to:'GND',...nordic.C11},
]
export function Nrf52840({half}:{half:Half}) {
 return <>
 <schematicsection name="mcu" displayName="Bare nRF52840" sectionTitleFontSize={.4}/>
 <NRF52840_QIAA_R name="U1"
  pinAttributes={Object.fromEntries(Object.values(packagePins).map(({pin,name})=>[`pin${pin}`,{
   requiresPower:['VDD','VDDH','DCCH','VBUS'].includes(name),
   requiresGround:['VSS','VSS_PA','EP'].includes(name),
   doNotConnect:!connections[`pin${pin}`],
  }]))}
  schX={50} schY={-5} schWidth={1.96} schHeight={7.6} schSectionName="mcu"
  {...pcbProps(placement(half,'U1',{x:-54,y:33,rotation:0,side:'bottom'}))} pcbRotation={(placement(half,'U1',{x:-54,y:33,rotation:0,side:'bottom'}).rotation+90)%360} connections={connections}/>
 <Passives half={half} anchor="U1" section="mcu" specs={caps} schX={62} schY={5}/>
 <Q22FA12800025 name="Y_HF" loadCapacitance="8pF"
   {...pcbProps(offsetPlacement(half,'Y_HF','U1',nordic.X1.dx,nordic.X1.dy,nordic.X1.rotation))} schX={65} schY={-11} schSectionName="mcu"
   connections={{pin1:'net.XC1',pin3:'net.XC2',pin2:'net.GND',pin4:'net.GND'}}/>
 <ABS07_32_768KHZ_9_T name="Y_LF" loadCapacitance="9pF"
   {...pcbProps(offsetPlacement(half,'Y_LF','U1',nordic.X2.dx,nordic.X2.dy,nordic.X2.rotation))} schX={65} schY={-14.7} schSectionName="mcu"
   connections={{pin1:'net.XL1',pin2:'net.XL2'}}/>
 </>
}
