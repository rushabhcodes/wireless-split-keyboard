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
- Printable enclosure STLs are under [outputs/enclosure](outputs/enclosure): base, key plate with raised display carrier, and five M3 spacers per half. The case has a battery bay, retention-strap slots, and separate USB/power-switch access pockets. [Enclosure dimensions and assembly](docs/enclosure.md). Physical fit remains untested.

## Implemented architecture

Each half contains 84 PCB placements from 17 selected JLCPCB component types imported with `tsci import C<number> --lcsc`. Nineteen individual JLCPCB definitions are imported: the top Choc switch supplies a mechanical model, and one capacitor remains an unused package option. The pinned CLI is available through `bun run tsci`.

Each half has a bare nRF52840-QIAA, crystals and support passives, 5×6 COL2ROW matrix (29 Choc sockets + encoder button), EC11 encoder, raw LS011B7DH03 FPC interface, USB-C, BQ25185 power path, TPS63802 buck-boost, battery connector/NTC connection, switched battery sensing, regulator enable switch, reset, and SWD pads.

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

The server build generates native 4096-pixel PCB textures and antialiased 1600 × 1200 3D previews. Both boards have six native schematic sheets: matrix/encoder, processor/RF, power, display, USB, and programming/battery measurement. Individual vector SVGs and 2400-pixel PNGs are in each half's `schematics` folder; [the combined schematic PDF](outputs/wireless-split-keyboard-schematics.pdf) preserves vector detail. USB-C, the power switch and their supporting parts are on the bottom. All silkscreen is on the bottom; top engineering courtyard overlays are not fabrication ink.

## Bottom-side socket alignment

The socket footprints now mirror with their bottom-side models. All 58 exported socket meshes are checked against the actual locating holes and copper pads, including the angled thumb keys. See the [before/after 3D comparison and diagnosis](docs/socket-alignment.md). The matrix is rerouted for the corrected lands; key centers, outline and mounting points are preserved.

## Power-switch access

The PCM12 slide switch is 1 mm farther outboard. Its actuator projects approximately 0.875 mm beyond the PCB edge; all switch lands remain at least 0.535 mm inside the outline. The enclosure has an 12 mm-wide underside access window, with clear space at both ends of the 1.5 mm slide travel. ON/OFF markings are visible in the pocket. The left ground return was rerouted around the moved locator holes. The original outline, key positions and mounting centers are preserved.
