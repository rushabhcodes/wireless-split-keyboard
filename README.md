# Wireless Split Keyboard

**Routed prototype. Hardware validation and fabrication review remain open.** This repository starts from individual components, with separate left and right PCBs. It contains no controller module, radio module, nice!view board, or charging module.

The PCB outline, 29 switch stem positions, encoder shaft position, and seven mounting drill centers per half come from **Sofle Choc Wireless commit `aae7cc0ac5ca563dab8222320ae8749ed1911e56`**. Source copper, schematics, and assembled controller/display boards are not imported. The curved edge is tessellated with a maximum 0.005 mm chord error; original arc geometry is retained.

![Wireless Split Keyboard assemblies](outputs/keyboard-assembly.png)

## Open and build on tscircuit

[**Open Wireless Split Keyboard on tscircuit**](https://tscircuit.com/rushabhcodes/wireless-split-keyboard)

Choose `left.circuit.tsx` or `right.circuit.tsx`, then open the **3D** view. Both entries assemble the routed PCB with its enclosure, top Choc switches, keycaps, raw-panel model, knob and cell envelope. Use the **Builds** page to inspect or rebuild the hosted project. Publishing source with `tsci push` queues the server build; the checked-in build configuration installs the pinned dependencies and generates the circuit, PCB, schematic and 3D outputs on tscircuit.

The source includes the enclosure as native JSCAD in [KeyboardAssembly.tsx](src/KeyboardAssembly.tsx). The hosted build compiles the enclosure geometry directly from the committed plan. Python and a local `dist` upload are not required by the server build.

- [Left entry](left.circuit.tsx), [right entry](right.circuit.tsx).
- [JLCPCB imports and reviewed corrections](imports/README.md), [supplier manifest](imports/manifest.json).
- [Editable electronics placement](src/componentPlacement.ts), [locked geometry](src/generated/mechanical-geometry.json).
- [Shared GPIO allocation](src/pinout.ts), [native firmware boards](firmware/boards/custom/custom_sofle).
- [Left PCB](outputs/left/pcb-bottom.svg), [right PCB](outputs/right/pcb-bottom.svg).
- [Left schematic](outputs/left/schematic.svg), [right schematic](outputs/right/schematic.svg).
- [Draft assembly inventory](outputs/assembly-parts-DRAFT.csv), [left draft BOM](outputs/left/BOM-DRAFT.csv), [right draft BOM](outputs/right/BOM-DRAFT.csv).
- [Overlay validation](outputs/mechanical-validation.json), [calculations](outputs/calculations.json), [validation](docs/validation.md).
- Routed 3D models: [left GLB](outputs/left/keyboard-placement.glb), [right GLB](outputs/right/keyboard-placement.glb), [right 3D preview](outputs/right/3d.png). Some component models are generic package representations.
- Printable enclosure STLs are under [outputs/enclosure](outputs/enclosure): base, key plate with supported display pocket, and five M2 spacers per half; optional tenting cradles and printable knobs. The case has a battery bay, retention-strap slots, and separate USB/power-switch access pockets. [Enclosure dimensions and assembly](docs/enclosure.md). Physical fit remains untested.

## Parts to buy separately

Quantities below are for **one complete two-half keyboard**. Choose an assembler for the PCB BOM first, then order the manual items. Nothing has been purchased; supplier stock, remaining unsourced PCB parts and the prototype fit still need confirmation. The [draft assembly checklist](outputs/assembly-parts-DRAFT.csv) is also downloadable.

| Item | Total | Required selection / supplied by |
|---|---:|---|
| Custom PCBs and PCB assembly | 1 left + 1 right | Four-layer **1+2+1 HDI**, filled/capped via-in-pad. Have the fabricator review the [left](outputs/left/BOM-DRAFT.csv) and [right](outputs/right/BOM-DRAFT.csv) PCB BOMs, including **all** SoCs, crystals, RF parts/antenna, passives, charger, regulator, FETs, USB-C, slide/reset switches, FPC receptacles and JST battery receptacles. BOM entries marked UNSOURCED still require exact rated MPNs. |
| Choc hot-swap sockets | 58, if omitted by assembler | Kailh CPG135001S30 / JLCPCB C5333465. Already in PCB BOM; do not order a second set if fitted. |
| Low-profile key switches | 58 | Kailh **Choc V1**, e.g. CPG135001D02. Hand-plug into sockets after assembly; Choc V2/MX parts do not fit. |
| Keycaps | 58 × 1u | [KLP Lamé](https://github.com/braindefender/KLP-Lame-Keycaps), **Choc stem + Choc size**, approximately 17.5 × 16.5 mm. The assembly uses the actual normal/homing/thumb CAD meshes; buy a set or have the original high-resolution models printed. Test stem tolerances before a full print run. |
| Rotary encoders | 2, if omitted by assembler | **Bourns PEC11R-4215K-S0012 / C18164806**, 15 mm knurled 6 mm shaft, push switch, 24 detents / 12 pulses. Already in PCB BOM. The earlier 20 mm ALPS part does **not** give the lowered assembly. |
| Encoder knobs | 2 prints | [14 × 10 mm STL](outputs/enclosure/encoder-knob-14x10.stl), 6.2 mm bore and radial M3 pilot. A purchased knob must clear the neck at full push and have a shaft cavity at least 8.3 mm deep; do not substitute a tall closed cap blindly. |
| Knob grub screws | 2 | M3 × 4 mm; tap the printed pilot and use the matching hex key. |
| Raw displays | 2 | **Sharp LS011B7DH03**, with its integral ten-contact FPC; glass only, no display board. Confirm pin 1/contact side and engagement with the top-side Hirose receptacle before assembly. |
| Protected LiPo cells | 2 | 1S **3.7 V / 4.2 V**, 500 mAh reference: [Adafruit 1578](https://www.adafruit.com/product/1578), **29 × 36 × 4.75 mm**, JST-PH 2-pin lead. Check connector polarity against VBAT/GND on each PCB. The bay is sized for this envelope, including protection; larger cells need new CAD. Nominal charge current is about 50 mA. |
| Cell temperature sensors | 2 | **10 kΩ NTC, B25/85 = 3435 K**, one insulated sensor attached to each pouch. Add two insulated wire pairs to the TS/GND pads; direct soldering avoids a tall header. Exact NTC MPN is still to be selected. |
| Battery leads, if the chosen cells lack them | 2 sets, conditional | JST PHR-2 mating housings + four SPH contacts or precrimped leads. No extra leads are needed for the reference cell's included harness. |
| Printed enclosures | 2 bases + 2 plates + 10 spacers | [Enclosure STLs](outputs/enclosure), PLA or a print service. Five spacers per half are separate parts. |
| Case screws | 10 | M2 × 12 mm small button-head screws, head ≤3.5 mm diameter and ≤1.3 mm high, e.g. [SSB-M2-12-A2](https://www.accu.co.uk/socket-button-screws/8086-SSB-M2-12-A2), into trial-tapped 1.6 mm base pilots. No inserts or nuts are required. |
| Battery retention / insulation | 2 strap sets + tape | Thin nonconductive straps through the floor slots, Kapton/electrical insulation for solder joints and NTCs. Keep the pouch clear of sharp leads; never drill it. |
| Display adhesive | Small sheet/strip | **0.2 mm** nonconductive double-sided tape on the support ledge, outside the active area and flex tail. |
| Anti-slip feet | 8 | Four thin rubber feet per flat case. |
| Optional tenting | 1 left + 1 right cradle | Print **one matching angle pair**, 5°, **10°** or 15°, from [outputs/enclosure](outputs/enclosure). Add approximately 1 m of 1 mm-thick, 4–6 mm-wide adhesive rubber strip beneath the frames. No hinge, magnets or extra fasteners are needed. |
| USB cables / supply | 1 data cable; 2 for simultaneous charging | USB-C plugs with an overmould within the checked **11 × 7 mm** corridor. Use a compliant 5 V USB source; each half charges separately. |
| Programming / assembly tools | 1 shared set | 3 V-compatible SWD probe (e.g. J-Link/CMSIS-DAP), pogo leads for SWDIO/SWCLK/RESET/VCC-sense/GND, multimeter, current-limited supply, soldering tools/flux if hand-fitting parts, screwdriver, M2 and M3 taps, 1.3 mm screw hex key and knob hex key. A PC with Bluetooth is needed for wireless use. |

No TRRS interconnect cable, controller module, nice!nano, nice!view or charging module is required. The PCB assembly CSVs include electrical parts; the switch, cap, pouch and screen **assembly models are not extra PCBA parts**.

The keycaps now use published sculpted **KLP Lamé** CAD, and the raw screen uses layered Sharp-panel CAD with a shaped flex and ten contacts. USB-C, sockets and the other imported connectors retain their supplier meshes. [Model sources, licenses, dimensions and remaining nominal models](docs/models.md).

## Lower knobs, battery and tenting

The encoder changes to a 15 mm Bourns shaft. The deep-bore 14 × 10 mm knob now tops out at **Z 24 mm**, down from 28 mm, with 0.7 mm nominal shaft-tip clearance and space for the full push stroke. The firmware changes to 48 quadrature steps and 24 detents per turn.

Historical knob-height study (before the sourced keycap update):

![Native models before and after lowering the knob](outputs/encoder-knob-comparison.png)

![10 degree inner-edge tenting](outputs/keyboard-tenting.png)

The removable cradles raise the **inner edges**, like split-keyboard tenting stands. The 10° reference uses the actual exported PCB/case meshes; 5° and 15° printable alternatives are supplied. Each half lifts out for flat use and reset access. The broad contour frame has a retaining lip and clears the USB/power windows. [Stand dimensions, fit checks and assembly](docs/enclosure.md).

![Battery visible inside the enclosure bay](outputs/left/battery-bay.png)

Each native assembly includes the protected 500 mAh cell envelope. The reference above hides the PCB and upper parts to show its bay, rails and retention slots. The separate battery-bay and tenting GLBs provide inspection arrangements. Incomplete SDK explosion animations are omitted so their unsupported collision checks do not produce warnings.

The [exported-mesh fit report](outputs/left/enclosure-fit-check.json) checks the keys at rest, case/screw clearance through a **3.5 mm press**, nominal switch-housing clearance at **3.0 mm**, screen glass/carrier/tail, USB-C, power switch, cell and 10° cradle against the actual case meshes. The panel now sits on an adhesive support ledge with a shaped flex and internal channel to its relocated **top-side FPC connector**; USB-C and power remain on the bottom. CAD clearance is verified; actual printing tolerances, keycap stems, FPC mating and actual switch travel tolerances, cell variation and stand stability still require a physical prototype.

## Implemented architecture

Each half contains 84 PCB placements from 17 selected JLCPCB component types imported with `tsci import C<number> --lcsc`. Twenty individual JLCPCB definitions are imported, including the top Choc mechanical model and the shorter Bourns encoder; the older ALPS encoder and one capacitor remain unused options. The pinned CLI is available through `bun run tsci`.

Each half has a bare nRF52840-QIAA, crystals and support passives, 5×6 COL2ROW matrix (29 Choc sockets + encoder button), Bourns PEC11R encoder, raw LS011B7DH03 FPC interface, USB-C, BQ25185 power path, TPS63802 buck-boost, battery connector/NTC connection, switched battery sensing, regulator enable switch, reset, and SWD pads.

The shared rail is **2.989 V nominal**, rather than the brief's initial 3.3 V proposal, to leave regulator tolerance within the Sharp panel's 3.3 V recommended maximum. External VCOM is configured at **60 Hz** from the actual LS011 specification. Deep sleep is disabled until panel shutdown and wake sequencing are implemented and tested.

Nordic configuration 5 is the single selected power configuration: VDD, VDDH, and DCCH use the external regulated rail; DEC4 and DEC6 share their own decoupling/DCDC node. DEC pins are not exported as power rails. RF matching uses Nordic's valid v1.1 three-component values; +4 dBm is the initial transmit ceiling. The four-component high-output-power alternative is not mixed into this circuit.

The default entries include complete four-layer routing, native blind/through vias, and inner ground pours. Protected bottom RF copper follows the SoC match and antenna tuning tee. USB data connectivity is routed; differential impedance and skew remain part of the fabrication review. All functional pads are checked for physical continuity, copper clearances, shorts and antenna/matching keep-outs on all four layers. See the current [validation record](docs/validation.md).

**HDI construction is required.** Use a four-layer 1+2+1 stack with copper-filled/capped 0.15/0.35 mm bottom-to-inner2 microvias. All via-in-pad locations need filling and capping. The 0.20 mm RF feed requires a manufacturer-approved impedance stackup; it is not an independently field-solved fabrication width.

## What still blocks manufacturing

Final fabricator HDI/impedance and stencil review; remaining unsourced parts and footprint audit; USB suspend-current handling; battery/NTC and FPC mechanical validation; prototype RF, charging, sleep and battery measurements. The raw panel's current stock and a purchasing-ready BOM remain unconfirmed.

The native ZMK definitions and build instructions are in [firmware/README.md](firmware/README.md). Build results, limitations and any produced development binaries are recorded in [docs/validation.md](docs/validation.md). No nice!nano bootloader or board definition is used.

See [design](docs/design.md), [pinout](docs/pinout.md), [assembly](docs/assembly.md), [references](docs/references.md), and the preserved [original brief](docs/original-brief.md). No hardware has been ordered or physically tested. Public project: [GitHub](https://github.com/rushabhcodes/wireless-split-keyboard), [tscircuit](https://tscircuit.com/rushabhcodes/wireless-split-keyboard).

## Routing and development validation

Saved native routes are in `src/routing`; modifying component locations requires rerouting. Builds reject moved terminals or changed connectivity. `scripts/generate-routing-input.py` exports the exact outline and individual pads to Specctra; `scripts/import-routing-session.py` imports the newly routed session and reviewed final repairs. No reference-design copper is imported. Use a Python environment with Shapely and NumPy for the independent checker:

<details>
<summary>Optional checks for development</summary>

```sh
bun install --frozen-lockfile
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
bun run build
bun scripts/collect-cli-build.ts
bun scripts/check-routed.ts
bun test
bun run validate
```

</details>

[Left Gerbers](outputs/left/gerbers.zip) and [right Gerbers](outputs/right/gerbers.zip) are prototype review outputs. Confirm blind-via drill spans, stackup, exposed-pad stencil and manufacturing rules with the fabricator before ordering.

## Preview and schematic quality

The server build generates native 4096-pixel PCB textures and antialiased 1600 × 1200 3D previews. Both boards have seven native A4 schematic sheets: matrix/encoder, processor/clocks, power, display, USB, programming/battery measurement, and RF. Individual vector SVGs and 2400-pixel PNGs are in each half's `schematics` folder; [the combined schematic PDF](outputs/wireless-split-keyboard-schematics.pdf) preserves vector detail. USB-C, the power switch and their supporting parts are on the bottom. All silkscreen is on the bottom; top engineering courtyard overlays are not fabrication ink.

## Bottom-side socket alignment

The socket footprints now mirror with their bottom-side models. All 58 exported socket meshes are checked against the actual locating holes and copper pads, including the angled thumb keys. See the [before/after 3D comparison and diagnosis](docs/socket-alignment.md). The matrix is rerouted for the corrected lands; key centers, outline and mounting points are preserved.

## Power-switch access

The PCM12 slide switch is 1 mm farther outboard. Its actuator projects approximately 0.875 mm beyond the PCB edge; all switch lands remain at least 0.535 mm inside the outline. The enclosure has an 12 mm-wide underside access window, with clear space at both ends of the 1.5 mm slide travel. ON/OFF markings are visible in the pocket. The left ground return was rerouted around the moved locator holes. The original outline, key positions and mounting centers are preserved.
