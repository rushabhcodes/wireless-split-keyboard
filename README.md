# Custom Sofle Wireless — native tscircuit

**Routed prototype. Hardware validation and fabrication review remain open.** This repository starts from individual components, with separate left and right PCBs. It contains no controller module, radio module, nice!view board, or charging module.

The PCB outline, 29 switch stem positions, encoder shaft position, and seven mounting drill centers per half come from **Sofle Choc Wireless commit `aae7cc0ac5ca563dab8222320ae8749ed1911e56`**. Source copper, schematics, and assembled controller/display boards are not imported. The curved edge is tessellated with a maximum 0.005 mm chord error; original arc geometry is retained.

![Mechanical overlay](outputs/mechanical-overlay.png)

## Open the design

```sh
bun install --frozen-lockfile
bun run build
bun test
bun run validate
bun run dev
```

- [Left entry](left.circuit.tsx), [right entry](right.circuit.tsx).
- [JLCPCB imports and reviewed corrections](imports/README.md), [supplier manifest](imports/manifest.json).
- [Editable electronics placement](src/componentPlacement.ts), [locked geometry](src/generated/mechanical-geometry.json).
- [Shared GPIO allocation](src/pinout.ts), [native firmware boards](firmware/boards/custom/custom_sofle).
- [Left PCB](outputs/left/pcb-bottom.svg), [right PCB](outputs/right/pcb-bottom.svg).
- [Left schematic](outputs/left/schematic.svg), [right schematic](outputs/right/schematic.svg).
- [Draft assembly inventory](outputs/assembly-parts-DRAFT.csv), [left draft BOM](outputs/left/BOM-DRAFT.csv), [right draft BOM](outputs/right/BOM-DRAFT.csv).
- [Overlay validation](outputs/mechanical-validation.json), [calculations](outputs/calculations.json), [validation](docs/validation.md).
- Routed 3D models: [left GLB](outputs/left/keyboard-placement.glb), [right GLB](outputs/right/keyboard-placement.glb), [right 3D preview](outputs/right/__snapshots__/keyboard.circuit-3d.snap.png). Some component models are generic package representations.
- Printable **fit-test** parts are under [outputs/mechanical](outputs/mechanical), with separate base, plate, PCB gauge, and assembly GLBs. They have not been physically fitted or checked against every cable, component body, or battery.

## Implemented architecture

Each half contains 83 placements from 16 selected JLCPCB component types imported with `tsci import C<number> --lcsc`. One additional imported capacitor is an unused package option. The pinned CLI is available through `bun run tsci`.

Each half has a bare nRF52840-QIAA, crystals and support passives, 5×6 COL2ROW matrix (29 Choc sockets + encoder button), EC11 encoder, raw LS011B7DH03 FPC interface, USB-C, BQ25185 power path, TPS63802 buck-boost, battery connector/NTC connection, switched battery sensing, regulator enable switch, reset, and SWD pads.

The shared rail is **2.989 V nominal**, rather than the brief's initial 3.3 V proposal, to leave regulator tolerance within the Sharp panel's 3.3 V recommended maximum. External VCOM is configured at **60 Hz** from the actual LS011 specification. Deep sleep is disabled until panel shutdown and wake sequencing are implemented and tested.

Nordic configuration 5 is the single selected power configuration: VDD, VDDH, and DCCH use the external regulated rail; DEC4 and DEC6 share their own decoupling/DCDC node. DEC pins are not exported as power rails. RF matching uses Nordic's valid v1.1 three-component values; +4 dBm is the initial transmit ceiling. The four-component high-output-power alternative is not mixed into this circuit.

The default entries include complete four-layer routing, native blind/through vias, and inner ground pours. Protected bottom RF copper follows the SoC match and antenna tuning tee. USB data is routed as a differential pair. All functional pads are checked for physical continuity, copper clearances, shorts and antenna/matching keep-outs on all four layers. See the current [validation record](docs/validation.md).

**HDI construction is required.** Use a four-layer 1+2+1 stack with copper-filled/capped 0.15/0.35 mm bottom-to-inner2 microvias. All via-in-pad locations need filling and capping. The 0.20 mm RF feed requires a manufacturer-approved impedance stackup; it is not an independently field-solved fabrication width.

## What still blocks manufacturing

Final fabricator HDI/impedance and stencil review; remaining unsourced parts and footprint audit; USB suspend-current handling; battery/NTC and FPC mechanical validation; prototype RF, charging, sleep and battery measurements. The raw panel's current stock and a purchasing-ready BOM remain unconfirmed.

The native ZMK definitions and build instructions are in [firmware/README.md](firmware/README.md). Build results, limitations and any produced development binaries are recorded in [docs/validation.md](docs/validation.md). No nice!nano bootloader or board definition is used.

See [design](docs/design.md), [pinout](docs/pinout.md), [assembly](docs/assembly.md), [references](docs/references.md), and the preserved [original brief](docs/original-brief.md). No hardware has been ordered or physically tested. Public project: [GitHub](https://github.com/rushabhcodes/custom-sofle-wireless), [tscircuit](https://tscircuit.com/rushabhcodes/custom-sofle-wireless).

## Routing and exports

Saved native routes are in `src/routing`; modifying component locations requires rerouting. Builds reject moved terminals or changed connectivity. `scripts/generate-routing-input.py` exports the exact outline and individual pads to Specctra; `scripts/import-routing-session.py` imports the newly routed session and reviewed final repairs. No reference-design copper is imported. Use a Python environment with Shapely and NumPy for the independent checker:

```sh
python3 -m venv .venv
.venv/bin/pip install shapely numpy
bun run build
.venv/bin/python scripts/check-routing-geometry.py left native
.venv/bin/python scripts/check-routing-geometry.py right native
bun run tsci check shorts outputs/left/keyboard.circuit.json
bun run tsci check shorts outputs/right/keyboard.circuit.json
```

[Left Gerbers](outputs/left/gerbers.zip) and [right Gerbers](outputs/right/gerbers.zip) are prototype review outputs. Confirm blind-via drill spans, stackup, exposed-pad stencil and manufacturing rules with the fabricator before ordering.
