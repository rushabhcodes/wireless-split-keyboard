# Imported JLCPCB components

There are 17 imported part definitions; the current boards use 16 types in 83 placements per half. C52923 is an available 0402 capacitor option and is currently unused.

Every TSX component in this directory was created with `tsci import C<number> --lcsc`. The pinned local CLI is available as `bun run tsci`. See [manifest.json](manifest.json) for commands, supplier links and current file hashes. Imports remain individual components; no controller or display module is used.

| JLCPCB | Component | Imported file |
|---|---|---|
| [C179635](https://jlcpcb.com/partdetail/C179635) | ABS07-32.768KHZ-9-T | [ABS07_32_768KHZ_9_T.tsx](ABS07_32_768KHZ_9_T.tsx) |
| [C81598](https://jlcpcb.com/partdetail/C81598) | 1N4148W | [A_1N4148W.tsx](A_1N4148W.tsx) |
| [C19725033](https://jlcpcb.com/partdetail/C19725033) | BQ25185DLHR | [BQ25185DLHR.tsx](BQ25185DLHR.tsx) |
| [C52923](https://jlcpcb.com/partdetail/C52923) | CL05A105KA5NQNC | [CL05A105KA5NQNC.tsx](CL05A105KA5NQNC.tsx) |
| [C1525](https://jlcpcb.com/partdetail/C1525) | CL05B104KO5NNNC | [CL05B104KO5NNNC.tsx](CL05B104KO5NNNC.tsx) |
| [C15849](https://jlcpcb.com/partdetail/C15849) | CL10A105KB8NNNC | [CL10A105KB8NNNC.tsx](CL10A105KB8NNNC.tsx) |
| [C19666](https://jlcpcb.com/partdetail/C19666) | CL10A475KO8NNNC | [CL10A475KO8NNNC.tsx](CL10A475KO8NNNC.tsx) |
| [C5333465](https://jlcpcb.com/partdetail/C5333465) | CPG135001S30 | [CPG135001S30.tsx](CPG135001S30.tsx) |
| [C470754](https://jlcpcb.com/partdetail/C470754) | EC11E15244B2 | [EC11E15244B2.tsx](EC11E15244B2.tsx) |
| [C324723](https://jlcpcb.com/partdetail/C324723) | FH34SRJ-10S-0.5SH(50) | [FH34SRJ_10S_0_5SH_50_.tsx](FH34SRJ_10S_0_5SH_50_.tsx) |
| [C190794](https://jlcpcb.com/partdetail/C190794) | NRF52840-QIAA-R | [NRF52840_QIAA_R.tsx](NRF52840_QIAA_R.tsx) |
| [C221841](https://jlcpcb.com/partdetail/C221841) | PCM12SMTR | [PCM12SMTR.tsx](PCM12SMTR.tsx) |
| [C187794](https://jlcpcb.com/partdetail/C187794) | Q22FA12800025 | [Q22FA12800025.tsx](Q22FA12800025.tsx) |
| [C94934](https://jlcpcb.com/partdetail/C94934) | TPD2EUSB30ADRTR | [TPD2EUSB30ADRTR.tsx](TPD2EUSB30ADRTR.tsx) |
| [C2845237](https://jlcpcb.com/partdetail/C2845237) | TPS63802DLAR | [TPS63802DLAR.tsx](TPS63802DLAR.tsx) |
| [C139797](https://jlcpcb.com/partdetail/C139797) | SKRPACE010 reset | [SKRPACE010.tsx](SKRPACE010.tsx) |
| [C3020560](https://jlcpcb.com/partdetail/C3020560) | USB4105-GF-A | [USB4105_GF_A.tsx](USB4105_GF_A.tsx) |

## Reviewed changes after generation

- All files add an explicit React import for this project's classic JSX configuration.
- NRF52840: retain imported numeric IDs and physical terminal aliases. `scripts/import-pin-map.py` checks all 74 terminals against independent package measurements. A +90° package rotation aligns the bottom assembly with the design frame. EP has no full-area solder paste; a segmented stencil and via-in-pad treatment remain a release task.
- CPG135001S30: retain the imported top-authored coordinate frame, so native bottom placement mirrors both the land pattern and CAD model consistently. Add COL/OUT aliases and the Choc V1 stem/locator holes; `KeyCell.tsx` compensates the socket-origin offset while preserving every stem center. Courtyards are authored on top and become bottom courtyards with the component. Four rectangles follow the stepped socket body and solder lands. At SW6/SW12/SW18/SW24, only the outboard land is 2.3 × 2.6 mm instead of 2.6 × 2.6 mm to retain board-edge clearance; the measured metal leg remains fully covered with at least 0.15 mm land margin. The previous `originalLayer="bottom"` declaration suppressed the footprint mirror and was incorrect. Actual GLB mesh-to-pad/drill checks now cover every socket; see [socket alignment](../docs/socket-alignment.md).
- EC11E15244B2: the catalog footprint had 2.54 mm pin spacing and 14.5 mm row separation. Corrected to Alps' mounting-side drawing: 2.5 mm spacing, 12.5 mm row separation, shaft 7.5 mm above A/C/B and 5 mm below D/E. Switch aliases S1/S2 were added. Tabs and real part fit still need physical confirmation. [Alps drawing](https://tech.alpsalpine.com/e/products/detail/EC11E15244B2/).
- SKRPACE010: native pushbutton uses the manufacturer's internally connected pairs 1+2 and 3+4. Each pair is kept on one net (RESET or GND).
- USB4105: use the native USB-C connector element with the imported full 20-contact footprint and pin map. Both VBUS orientations, duplicated data contacts and shields are connected explicitly.

Reimporting overwrites these reviewed corrections. Compare the generated result before replacing a file. A successful import proves library data exists; it does not prove stock, correctness, availability for a particular assembly service, or suitability for manufacture.

The 32 MHz selection is Epson Q22FA12800025 (8 pF, 60 ohm ESR, ±10 ppm initial and ±10 ppm over -20 to +75°C), replacing the initial Abracon candidate. [Manufacturer specification](https://download.epsondevice.com/td/pdf/td_xtal_mhz/FA-128_Q22FA12800025_en.pdf). HF/LF crystal load networks still require oscillator/layout verification.

Some requested catalog parts had no EasyEDA data (for example C2192603 and C5574361). They were not substituted silently. Resistors, RF parts, the regulator inductor, and remaining passives without a validated supplier choice are explicitly listed as unsourced in the draft BOM.


C400230 was imported for the separate, hand-fitted top Choc switch models. Its
mechanical assembly uses the supplier CAD without adding its electrical pads or
drills a second time. C173752 supplies the exact S2B-PH-K-S battery connector
model; the existing PCB lands are retained and its lead alignment is checked
from the exported mesh. Its full side-entry body courtyard is included.
