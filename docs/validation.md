# Validation record — 2026-11-29

**Routed prototype. Manufacturing and hardware validation remain open.** The left and right default entries include the complete PCB copper. No board has been ordered or physically tested.

| Check | Left | Right |
|---|---:|---:|
| Native PCB errors | 0 | 0 |
| PCB trace records | 937 | 927 |
| Unique vias | 245 | 235 |
| Bottom–inner2 blind vias, 0.15/0.35 mm | 21 | 26 |
| Independent open nets | 0 | 0 |
| Independent copper shorts | 0 | 0 |
| Copper clearances below 0.1 mm | 0 | 0 |
| Copper outside board / keep-out intrusions | 0 | 0 |
| Gap in checked RF reference strip | 0 mm² | 0 mm² |
| Gerber-derived all-layer shorts | 0 | 0 |

Trace-record counts include standalone vias and explicit contacts inside via-in-pad lands. Physical continuity is checked independently from pad, wire, via and pour geometry, including the component's declared internal connections. The checker uses a 0.0005 mm comparison allowance at the 0.1 mm copper-clearance threshold. Native DRC and the independent checker also check routed copper against non-plated holes; the current independent hole-clearance violation counts are zero.

The current hashes and results are in [validation-summary.json](../outputs/validation-summary.json), [build-manifest.json](../outputs/build-manifest.json), and each half's `native-copper-check.json` and `gerber-shorts-check.json`. `bun scripts/check-routed.ts` reruns the physical checks and `tsci check shorts` in Gerber mode on all layers. `bun run validate` rejects stale reports, failed contracts, missing copper or native PCB errors.

The pinned CLI builds both board entries successfully. TypeScript passes. Twenty-five contract tests pass, including locked geometry, real socket drills, all 74 MCU terminals, regulator nodes, raw LCD mapping, both USB orientations, matrix/GPIO allocation, supplier IDs, native routing, unique drills and HDI layer spans. Netlist checks report zero errors and zero warnings for both entries; schematic-placement checks report no issues.

## Enclosure and switch access

Both default entries include a native JSCAD base, key plate with raised display carrier, and five mounting spacers. All fourteen exported STL meshes are watertight with positive volume. The switch moved 1 mm outboard: its lever extends about 0.875 mm beyond the unchanged PCB outline, while copper lands remain at least 0.535 mm inside it. The 12 mm side opening clears both ends of its 1.5 mm travel. The ground return around the shifted locator holes was rerouted and checked. The display carrier clears the USB body height allocation by 0.5 mm. Exact glass/FPC, cell and printed-part fit remain untested; see [enclosure.md](enclosure.md).

The CLI build renders both assembled 3D views successfully. The explosion checker reports limitations for non-closed imported switch meshes and unsupported PCB geometry; its warnings do not constitute complete mechanical collision certification.

## Hosted build verification

The CLI source publication `0.2.0` completed on tscircuit's cloud at 2026-11-29 14:45:33 UTC, build `734fd5c2-c38c-485e-9434-08c9fa322157`. No local `dist` was uploaded. Both server-generated PCB element sets and native JSCAD enclosure records match the independently verified local output exactly, with zero native errors. Both halves' GLBs, 3D PNGs, PCB previews and schematic SVGs are present. The [publication record](../outputs/publication.json) contains release/build IDs and fetched artifact hashes. Linked GitHub pushes also trigger hosted builds; later synchronization releases are tracked on the project's Builds page.

## Routing and fabrication evidence

Only this project's own netlist, individual pads and exact locked outlines were sent to Freerouting 2.6.0. The initial routing inputs and sessions are preserved under `references/routing`. Protected surface RF traces, MCU blind escapes and final reviewed repairs are persisted in `src/routing`. The final charger/regulator/status connections and reset clearances were checked after repair. Merging protected input vias with session vias initially produced duplicate records; these were removed before publication, and a contract checks unique via centers.

The default native router adapter rejects changed terminal positions or connection identities. Its independent all-layer check validates complete copper connectivity. Standalone via records avoid fictitious outer-layer wire tails. Explicit contacts remain inside existing pad/via copper. The current complete-saved-phase cache cannot save standalone via-only routes; its cache warning does not remove copper from the generated circuit.

Gerber ZIPs contain all four copper layers, solder mask/paste/silkscreen, outline, separate `drill-L1-L4.drl`, `drill-L3-L4.drl`, and non-plated drills. The blind-drill hit counts match the unique native blind vias. The automatic BOM/PnP files inside these ZIPs still have unverified rotations and unsourced parts; they are review outputs, not assembly order files.

The MCU requires 1+2+1 HDI and filled/capped via-in-pad construction. The conventional through-hole-only stackup considered earlier was superseded. The 0.20 mm RF feed and illustrative 0.103 mm outer dielectric require a fabricator field-solver result and stackup approval. Both inner pours exclude the antenna reservation and Nordic matching-network clearance. The checked 0.2 mm-wide strip beneath the RF feed has continuous inner2 ground.

## Mechanical, schematic and firmware limits

All 58 switch stems and 14 mounting drill centers match the pinned Sofle reference; outline arcs are tessellated within 0.005 mm. Component lands stay within the outline. CLI PCB, schematic and 3D previews and GLBs render successfully. Some CAD bodies are generic; meshes are not a physical fit test. The reset switch was moved clear of the power-switch locator holes while all external mechanical anchors stayed fixed.

Current full placement-adviser runs finish for both halves with zero placement DRC errors and one internal-FPC access warning each. Scoped SW_PWR checks have zero errors and warnings. The left adviser gives 19 orientation recommendations and the right gives five; these use connection direction rather than the verified routed copper and do not justify changing the locked socket pattern or protected RF network. Two right-side overlap recommendations use axis-aligned bounds for the rotated, stepped SW26 footprint. An [exact courtyard-polygon review](../outputs/right/placement-review.json) confirms no intersection: SW26–D26 gap 5.800 mm, SW26–C_REG_OUT1 gap 0.081 mm. The SWD access direction is perpendicular probing. The raw FPC is intentionally internal; its cable insertion and folded-panel fit remain physical review items. Current native DRC and independent routed geometry checks pass for both halves.

Native source warnings remain for some pin classifications, reference naming, PCB-feature courtyards, intentionally unconnected pins and internal FPC access. They are not evidence of a sourcing-ready assembly. Seventeen individual JLCPCB definitions were imported with `tsci import`; 16 are selected in 83 of 136 PCB component records per half. Each assembly also contains seven native JSCAD printed parts, giving 143 source component records. Remaining parts and PCB features are distinguished in the draft inventory.

Both native ZMK targets compile and link: left 345,456 B flash / 66,772 B RAM; right 300,836 B flash / 48,576 B RAM. The 960 KiB application / 64 KiB settings split is enforced. Development binaries, configurations and hashes are under `outputs/firmware`; they have not been flashed. PCB placement/routing updates did not change the GPIO allocation.

## Before manufacturing

Obtain fabricator approval of the HDI stackup, RF impedance, filled/capped vias, mask webs and exposed-pad stencil. Complete the remaining MPN/rating/footprint and availability audit. Validate battery polarity/retention/NTC, raw FPC contact side and bend radius, panel/case clearances and component heights. Implement USB suspend-current behavior and panel shutdown/wake sequencing before enabling deep sleep. Bring up current-limited prototypes, measure rails/charging/current/VCOM, test firmware, and tune RF in the final enclosure.

`bun run validate -- --fabrication` intentionally fails until those release tasks are complete.
