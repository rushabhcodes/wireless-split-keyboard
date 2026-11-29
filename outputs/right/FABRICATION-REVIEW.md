# Routed prototype: right

Four-layer 1.6 mm 1+2+1 HDI construction is required. `drill-L3-L4.drl` contains 26 blind 0.15 mm laser holes with 0.35 mm capture pads. `drill-L1-L4.drl` contains through vias and plated component holes. `drill_npth.drl` is non-plated. Fill and cap every via-in-pad; inner-row laser vias need copper filling and capping.

The 0.20 mm RF feed is provisional pending fabricator impedance/stackup approval. Preserve the antenna and matching-network keep-outs. The DNP shunt C_ANT_TUNE is for tuning after prototypes.

The ZIP's automatic BOM and pick-and-place files have unverified rotations and remaining unsourced parts. They are review aids. Complete stencil, supplier, FPC/battery fit and physical RF/power validation before manufacture. See ../../docs/validation.md.
