# Prototype assembly and bring-up

The outputs are a routed prototype, not a manufacturing release. Obtain the specified HDI stackup, filled/capped via-in-pad construction, final stencil and BOM review, RF and mechanical validation before ordering. See validation.md.

Factory SMT candidates: SoC, crystals, passives, charger, regulator, FETs, ESD IC, antenna and FPC connector. USB-C shell soldering and QIAA exposed-pad/stencil strategy need PCBA review. Choc sockets may require manual installation depending on the assembler. Switches, encoder, battery/NTC, panel, keycaps, knobs and enclosure are manual assembly items. Neither battery nor LCD is reflowed with the PCB.

1. Verify bare-board nets and isolation before applying power. No cell, display, switches or debugger power connected initially.
2. Check polarity/placement under magnification, especially QIAA terminal orientation and exposed ground pad. Inspect DEC4–DEC6, crystal lands, USB pins and RF reference layout.
3. With a current-limited supply, measure VBUS, SYS and the regulated 2.989 V rail. Confirm VBUS and raw battery never appear on VCC. Confirm regulator-off isolation and no USB/debug back-power.
4. Connect an SWD programmer referenced to the target voltage. Program the custom board image built at flash address zero. No nice!nano UF2/SoftDevice partition layout is assumed.
5. Validate the matrix and both encoder directions before adding displays. Test simultaneous key presses and both encoder push switches.
6. Verify the raw panel contacts and fold radius. Scope 60 Hz EXTCOMIN and active-high SCS before connecting the LCD. Keep DISP low during the correct power-up interval; verify the driver timing against the exact panel specification. Current startup timing is a development implementation and still needs scope confirmation.
7. Add a protected cell with verified polarity and a physically attached 10 kΩ B3435 NTC. Verify charge current, regulation voltage, NTC hot/cold inhibit, off-state charging, USB insertion/removal and depleted-cell recovery. Test host suspend-current behavior after implementing that control.
8. Fit the enclosure without compressing the cell or FPC. Check encoder shaft height, key travel, socket solder joints, USB cable access, screws, and antenna separation from metal/display/battery.
9. Measure central/peripheral idle and active current, sleep/wake, radio range and reconnects. Tune the antenna on the final assembly; run RF/EMC testing before commercial distribution.

Fit-test STL geometry has not been tried on hardware. Use a fit gauge before a complete print. Do not use mesh watertightness as evidence of battery clearance, fastener fit, switch retention or a safe assembled keyboard.

The external assembly inventory is `outputs/assembly-parts-DRAFT.csv`: two raw panels, two protected cell candidates, two cell thermistors, 58 Choc V1 switches/keycaps, two knobs, and fit-test mechanics. It is separate from the per-PCB draft BOM. The modeled cap profile is KLP Lamé, Choc stem / Choc size. Cell sourcing and physical fit remain to be confirmed; see the README shopping list for the selected screw and retention dimensions.
