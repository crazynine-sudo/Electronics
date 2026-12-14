# Project specification

## Objective and scope
Create one desktop web application for five electronics and signal processing topics. The experience combines semi-realistic 3D instruments, interactive experiments, circuit schematics, plots and guided scientific interpretation. Students can learn without installing software or paying for runtime services. Target undergraduate physics/electronics learners; English UI initially, Uzbek-ready architecture. No backend, accounts or mobile support in v1. No production deployment until authorized.

## Shared functional requirements
- Dashboard: five lab cards, experiment list, descriptions, completion state stored locally.
- Workspace: 3D viewport, component inventory, properties, schematic, measurements, graphs and guide. Panels collapsible; full-screen optional.
- Camera: orbit/pan/zoom, top view, first-person walking; reset and instrument focus. Mouse and keyboard; consistent control modes.
- Virtual bench: breadboard, terminals, selectable components, wires, oscilloscope (2 channels), multimeter, function generator, DC supply. Add LCR meter only with verified supported test circuits.
- Wiring: select terminal A then B; highlight valid connections; remove wires; preserve electrical node identity; show missing ground, floating nodes, invalid meter mode, shorts or convergence failures. Use safe virtual low-voltage ranges.
- Explore: inspect geometry, cross sections and annotations. Experiment: explicit objective, parameters, steps, run/pause/reset, capture values, compare theory and model. Sandbox: bounded component set, not unrestricted industrial SPICE. Unsupported circuits must be rejected explicitly.
- Data: plots with SI units, time/frequency domain where useful, tables, export CSV and printable PDF report (browser print initially). Include parameter values, model version, limitations and measured versus theoretical labels. Qualitative demonstrations capture observations and scientific explanations. Local save via IndexedDB; no personal data collection.

## Lab 01 — Relaxation oscillators (3)
1. NE555 astable: wire preset circuit, adjust R1, R2, C and supply; CH1 capacitor voltage and CH2 output; measure period, frequency and duty cycle.
2. Op-amp relaxation oscillator: change RC and feedback fraction; observe Schmitt thresholds and output; ideal symmetric saturation model, clearly label limitations.
3. RC charging: adjust resistance, capacitance and supply; measure time constant and compare exponential response.

## Lab 02 — Electrical measurements (6)
1. Voltage: series/parallel resistor circuits, voltmeter across terminals, finite input resistance option.
2. Current: series ammeter, burden resistance, wrong parallel connection warning and current-limited response.
3. Resistance: de-energized circuit only; direct component and network equivalents; refuse energized resistance measurement.
4. Power: DC power and AC average instantaneous power; compare resistance dissipation.
5. AC: sine/square/triangle generator; scope amplitude, period, frequency, RMS and phase; FFT for spectrum and sampling demonstration.
6. Errors: adjustable tolerance, meter resolution and seeded noise; report signed error, absolute error and relative error when reference nonzero.

## Lab 03 — Nanoelectronics (4)
1. FinFET: labeled 3D cross section, gate/fin/source/drain and conceptual channel control; optional normalized compact proxy curve.
2. GAAFET: nanosheet cross section, gate coverage; compare geometry qualitatively under controlled parameters.
3. Quantum tunneling: rectangular barrier, adjustable energy/height/width, exact sub-barrier transmission and optional WKB comparison; no classical electron trajectory claim.
4. STM: synthetic surface, adjustable tip height, current versus distance; simulated topography using constant-current feedback. Distinguish illustrative atomic lattice and surface electronic density from measured data.

## Lab 04 — Integrated circuits (5)
1. Chip explorer: package, bond wires (wire-bond example only), die, interconnect and transistor layers; exploded and cross-sectional view, not to scale unless labeled.
2. CMOS inverter: PMOS/NMOS structure, logic transfer, optional compact-model voltage transfer curve.
3. Logic gates: AND, OR, NOT, NAND, NOR, XOR; truth tables, input switches and LED outputs.
4. Digital circuit design: small combinational circuits (half adder, full adder), optional latch/counter in later milestone; detect unsupported combinational loops.
5. Fabrication: simplified illustrative CMOS process with layers, lithography, etching, doping, deposition and metallization; no manufacturing recipe claim. Explain integration, size, power, reliability and practical applications with tradeoffs.

## Lab 05 — Transistor switching (5)
1. BJT low-side LED switch: vary base resistor and input, identify cutoff/active/saturation; plot currents and load output.
2. MOSFET low-side switch: vary VGS, load and supply; show cutoff/linear/saturation in model context, on-state loss and channel visualization.
3. Switching comparison: use common resistive load and supply; compare control requirements, conduction losses and switching timing only if calibrated capacitance/timing models are implemented.
4. PWM: adjust frequency and duty; display control waveform and load voltage, average voltage, RMS voltage and average power; LED indicator. Motor model optional, not a v1 acceptance requirement.
5. Nano-transistor comparison: reuse Lab 03 models and graphics; compare geometry, leakage/control tradeoffs qualitatively; do not invent node-specific performance numbers.

## Nonfunctional targets
- Desktop Chrome/Edge baseline, Firefox smoke test if available; 1366×768 minimum layout target; 1920×1080 recommended.
- 30 FPS baseline, 60 FPS target, measured on documented hardware; graphics quality presets Low/Medium/High. No guarantee until measured.
- Keyboard-accessible 2D controls, focus indicators and readable contrast; alternative controls for essential 3D interactions.
- Static production build, locally bundled dependencies/assets, lazy-load labs. Each hosting asset target below 20 MiB; check current host limits before release.
- Robust numerical validation and tests; no silent solver failure. All five modules must work independently. Report limitations in UI.

## Out of scope
Industrial-grade TCAD/atomistic computation, general-purpose SPICE compatibility, photorealism requirement, mobile/VR, multi-user collaboration, user login, paid hosting/API, real hardware control. Scope changes require documented owner approval.
