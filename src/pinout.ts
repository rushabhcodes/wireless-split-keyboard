/** GPIO allocation shared by native PCB netlist and generated ZMK devicetrees.
 * Avoid NFC P0.09/10, LF crystal P0.00/01, reset P0.18, and RF-sensitive GPIO.
 */
export const pinout = {
 rows: ['P0_11','P0_12','P0_13','P0_14','P0_15'],
 columns: ['P0_16','P0_17','P0_19','P0_20','P0_21','P0_22'],
 encoderA:'P0_23', encoderB:'P0_24',
 displaySck:'P0_26', displayMosi:'P0_27', displayCs:'P1_08',
 displayDisp:'P1_09', displayVcom:'P1_10', displayPower:'P1_11',
 batterySense:'P0_04', batterySenseEnable:'P1_12',
} as const
export const gpioNets:Record<string,string> = Object.fromEntries([
 ...pinout.rows.map((p,i)=>[p,`ROW${i}`]), ...pinout.columns.map((p,i)=>[p,`COL${i}`]),
 ...Object.entries(pinout).filter(([,v])=>typeof v==='string').map(([k,v])=>[v,k]),
])
export function gpioNumber(pin:string){const [port,index]=pin.slice(1).split('_').map(Number);return {port,index}}
