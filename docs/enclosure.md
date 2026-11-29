# Wireless Split Keyboard enclosure

The default left/right tscircuit entries assemble each PCB with a native JSCAD enclosure. The server builds these shapes from `src/KeyboardAssembly.tsx` and the committed `src/generated/enclosure.json`; it does not require Python, a prebuilt mesh or a local `dist` upload. The 3D viewer's `open-case` explosion stage lifts the keys, key plate with retained screen, and spacers. The plate and screen move as one group.

The imported Choc switch flange sits at Z 3.8 mm, matching the corrected key-plate top. Top switches use the imported C400230 geometry. Keycaps, knob, cell and raw-panel appearance are separately selectable assembly envelopes; they add no PCB pads or silkscreen. The glass uses Sharp's 14 × 32 × 0.745 mm catalog envelope and 10.744 × 25.28 mm portrait active area. Keycap stem fit and the folded FPC remain unverified.

Each half has a base, a key plate with raised display carrier, and five separate spacers. STL files and enclosure GLBs are in [outputs/enclosure](../outputs/enclosure). These are prototype CAD parts; physical fit has not been tested.

| Feature | Nominal design |
|---|---|
| PCB edge clearance | 0.35 mm |
| Wall / floor | 1.8 / 1.8 mm |
| Key plate | 1.2 mm, 29 apertures at the locked key centers |
| Encoder opening | 15 × 15 mm, clearing its body below the knob |
| Mounts | Five existing TH3–TH7 centers; PCB holes unchanged |
| Fasteners | Five M3 × 14 mm screws per half, 2.6 mm base pilots |
| Upper PCB spacers | 1.8 mm tall, 5.6 mm OD, 3.2 mm ID |
| Battery allocation | 29 × 36 × 4.75 mm, with 0.5 mm XY play and strap slots |
| Raw-panel allocation | 14 × 32 × 1 mm; exact glass/FPC fit still requires confirmation |
| Display carrier | Raised raw-panel carrier; USB receptacle is now below the PCB |
| Switch access | 12 mm-wide underside side window, covering both ends of the 1.5 mm travel |

The PCB lies at Z ±0.8 mm. The floor is at Z −10.8…−9 mm, the key plate at Z 2.6…3.8 mm, and the display carrier reaches Z 6.8 mm. The battery allocation ends at Z −4.25 mm. Verify real socket, cell, cable and panel heights before final assembly.

The PCM12 switch was moved 1 mm outboard, placing the lever approximately 0.875 mm beyond the unchanged PCB edge. Its copper lands remain at least 0.535 mm inside the outline. The lever has an unobstructed case path in both positions, and ON/OFF legends are visible in the service pocket. The actuator's intentional body overhang is declared with `allowOffBoard`; copper and hole clearances are still checked independently. Ground returns around the moved locator holes were rerouted.

The USB pocket and raised display carrier keep the connector accessible while preserving the narrow electronics area. The USB body is allocated to Z −4.1 mm, with side access from Z −6 to +2.6 mm. The key plate is continuous above both underside controls. A 3 mm base service hole gives access to reset. The carrier is based on a provisional raw-panel envelope; confirm the exact Sharp panel, retention and FPC bend before using the parts as final production CAD.

For assembly, place the PCB on the five base posts, add the five loose spacers, then fit the key plate and screws. The source's seven mechanical hole centers stay unchanged. Fit the protected cell in the bay with suitable retention through the provided strap slots, then install the raw panel/FPC. Confirm the switch reaches both detents and USB plugs insert freely. Size and trial-fit the printed screw pilots before applying final tightening torque.

All fourteen exported part meshes are watertight and have positive volume. CAD checks cover both switch detents, the 11 × 7 mm USB plug corridor, reset probe access, battery bay placement and mounting alignment. The native explosion collision checker cannot certify all imported electronics meshes; a complete physical fit and RF test remains necessary.

For mechanical development, `scripts/generate-enclosure.py` regenerates the polygon plan, STL files and `clearance-check.json` from the locked PCB geometry and TypeScript component placements. This authoring helper runs on a developer machine; the hosted build consumes the committed plan and compiles the JSCAD directly.
