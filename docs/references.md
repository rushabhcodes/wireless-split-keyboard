# Sources and attribution

The pinned repository records are in `references/source-manifest.json`; the geometry JSON also records source SHA-256 and transformations.

| Reference | Selected revision | License / use |
|---|---|---|
| [Sofle Choc Wireless](https://github.com/db-ok/SofleChocWireless/tree/aae7cc0ac5ca563dab8222320ae8749ed1911e56) | aae7cc0ac5ca563dab8222320ae8749ed1911e56 | MIT; geometry only. Full inherited notice retained in references/Sofle-LICENSE. |
| [Temporal](https://github.com/curbol/temporal/tree/4d35d518220b0a712757711708d3797d40151d52) | 4d35d518220b0a712757711708d3797d40151d52 | CERN-OHL-P-2.0; research only, no copied design. |
| [Rift](https://github.com/cupcake08/Rift/tree/2ac97be22a432acaa47238d5dd636600ae5f6372) | 2ac97be22a432acaa47238d5dd636600ae5f6372 | CERN-OHL-S-2.0; research only, no copied design. |
| [Corax](https://github.com/dnlbauer/corax-keyboard/tree/7e01724621f12f1c1099f78c978bcb6aca19b795) | 7e01724621f12f1c1099f78c978bcb6aca19b795 | MIT; research only. EVQWGD001 horizontal wheel is an alternative idea, not fitted to the required EC11 revision. |

Temporal demonstrates separating mechanical generation from routed PCB output and PCBA documentation. Rift illustrates internal packaging and soft-off integration, but its controller architecture is not reused. Corax's horizontal wheel would require a new mechanical/encoder variant and therefore does not replace the locked Sofle EC11 shaft positions in this revision.

Primary technical sources checked 2026-11-28:

- [Nordic QIAA reference circuitry](https://docs.nordicsemi.com/r/bundle/ps_nrf52840/page/ref_circuitry.html?contentId=~8dvfAp~FNqgG6g6LSuHdA), selected configuration 5; [official reference-layout downloads](https://www.nordicsemi.com/products/nrf52840/compatible-downloads), QIAA layout 1.3. Readable Nordic product specification v1.1 was obtained as an unchanged [Arduino-hosted manufacturer PDF](https://content.arduino.cc/assets/Nano_BLE_MCU-nRF52840_PS_v1.1.pdf); later official circuitry guidance was also checked.
- [TI BQ25185](https://www.ti.com/product/BQ25185), SLUSF65B revised August 2026; [TPS63802](https://www.ti.com/product/TPS63802), SLVSEU9D.
- Sharp LS011B7DH03 specification LD-29Y03, manufacturer document hosted by [Azumo](https://www.azumotech.com/uploads/2020/02/LS011B7DH03_specification_12044838.pdf), raw connector, 2.7–3.3 V recommended supply, external inversion timing and mechanical/FPC drawings. [Nice!view schematic](https://nicekeyboards.com/docs/nice-view/pinout-schematic/) is contextual, not the raw pinout.
- [Hirose FH34SRJ-10S-0.5SH(50)](https://www.hirose.com/en/product/p/CL0580-1251-5-50); imported exact individual land pattern [JLCPCB C324723](https://jlcpcb.com/partdetail/HRS_Hirose-FH34SRJ_10S_0_5SH_50/C324723).
- [Kailh CPG135001S30 manufacturer drawing](https://www.kailhswitch.com/Content/upload/pdf/202115927/CPG135001S30-data-sheet.pdf); Choc V1 alignment-hole reference measurements. The socket lands still need a complete production-footprint audit.
- [Epson FA-128 Q22FA12800025](https://download.epsondevice.com/td/pdf/td_xtal_mhz/FA-128_Q22FA12800025_en.pdf), selected 32 MHz / 8 pF crystal.
- [Alps EC11E15244B2](https://tech.alpsalpine.com/e/products/detail/EC11E15244B2/), 20 mm actuator, 30 detents / 15 pulses, push switch. Mounting slots and exact selected-part fit require final audit.
- [Johanson antenna specification](https://www.johansontechnology.com/docs/3828/Antenna-2450AT18A0100002E-Rev2.0.pdf), revision 2.0.
- [JLCPCB controlled impedance stackups](https://jlcpcb.com/impedance). The conventional JLC04161H-3313 option was superseded by the required HDI construction. No fabrication order or stackup confirmation has occurred.
- [Adafruit protected 500 mAh cell](https://www.adafruit.com/product/1578), sizing/charge-rate candidate only.
- [ZMK new-board integration](https://zmk.dev/docs/hardware-integration/new-board), [split configuration](https://zmk.dev/docs/config/split), [Zephyr Sharp binding](https://docs.zephyrproject.org/latest/build/dts/api/bindings/display/sharp,ls0xx.html). Actual build target is pinned ZMK commit 4de313367288aad5aeaa1243890e40dc813f7008 / its Zephyr v4.1.0+zmk-fixes dependency.
- [tscircuit CLI](https://docs.tscircuit.com/intro/quickstart-cli) and [fabrication files](https://docs.tscircuit.com/guides/understanding-fabrication-files). Local versions: tscircuit 0.0.3301, CLI 0.1.2491, core 0.0.2491. Installed types and tool help override stale skill examples; the current keepout JSX element is `keepout`.

KiCad library pin/land measurements have their [CC-BY-SA 4.0 library exception](https://www.kicad.org/libraries/license/); retain the supplied library license. Their source file hashes must be retained on publication. No KiCad keyboard board import is used at runtime.

Exact supplier imports and post-import corrections: `imports/README.md`, with commands and hashes in `imports/manifest.json`.

- [Nordic AQFN73 board guidelines](https://docs.nordicsemi.com/r/bundle/nan_040/page/app/nan_040/nan40_aqfn73_board.html): inner-row via-in-pad requires filled/capped vias; manufacturing review is required.
- [JLCPCB HDI capabilities](https://jlcpcb.com/pcb-fabrication/hdi-pcb): candidate 1+2+1 construction; exact stackup remains subject to engineering review.
- [Freerouting 2.6.0](https://github.com/freerouting/freerouting/releases/tag/v2.6.0): external routing engine, given only this project's generated geometry and netlist.

- [Rishabh Gupta's Corne keyboard](https://github.com/imrishabh18/corne-keyboard/tree/3d497352c1b16e3c2110e8dbfccf01f98890e9f3): socket/switch assembly comparison requested by the user. Research only; no board or copper copied. [Alignment investigation](socket-alignment.md).


The raw-panel visual envelope and active area use [Sharp's device selection
table](https://global.sharp/products/device/lineup/selection/lcd/mobile/index.html):
32 × 14 × 0.745 mm glass and 25.28 × 10.744 mm active area, rotated for the
portrait carrier. This is an envelope model, not a vendor STEP model or
a confirmed folded-FPC assembly.

Mechanical update checked 2026-11-30:

- [Bourns PEC11R manufacturer drawing](https://www.bourns.com/docs/product-datasheets/pec11r.pdf): shorter encoder, nominal PCB pattern and actuator envelope.
- [FKcaps MBK dimensions](https://custom.fkcaps.com/keycaps/mbk): 17.5 × 16.5 mm Choc V1 cap footprint. The internal stem/cavity model remains illustrative.
- [Adafruit 1578 protected 500 mAh cell](https://www.adafruit.com/product/1578): 29 × 36 × 4.75 mm nominal allocation; no current stock or price promise.
- [Hirose FH34SRJ-10S-0.5SH(50)](https://www.hirose.com/product/p/CL0580-1251-5-50): 0.5 mm pitch, 0.3 mm FPC, horizontal insertion.
- Sharp LD-29Y03 outline drawing (page 42 of the specification, page 45 in the reference PDF): 14 × 32 × 0.745 mm glass, 13.63 mm tail, 6.5 mm tail width, 17.173 mm active-area center from the tail-side glass edge.
- [ZSA's inner-edge tenting explanation](https://www.zsa.io/moonlander/faq/why-doesn-t-the-moonlander-ship-with-outer-legs): interpretation of the requested stand; no commercial stand geometry was copied.

- [Accu SSB-M2-12-A2](https://www.accu.co.uk/socket-button-screws/8086-SSB-M2-12-A2): small M2 × 12 button head, 3.5 mm diameter / 1.3 mm height; check the dimensions of substitutions.
