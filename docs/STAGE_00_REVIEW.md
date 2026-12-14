# ElectroLab 3D — From Circuit to Atom

**Stage 00 · Architecture review and implementation plan · 14 December 2026**

**Recommendation — approve the foundation only.** All five laboratories and 23 experiences appear feasible in a desktop browser within the specified teaching models. A student should be able to wire a divider, predict a voltage, observe the meter changing it and explain the difference from an exported record. Completing that path in Stage 05 will provide a stronger feasibility check than displaying five populated scenes.

**Decision pending.** The technical review is complete. Owner acceptance and authorization to start Stage 01 are outstanding. No application code, installation, deployment or change to the scientific baseline is part of this review. The proposals below preserve the specification until the owner accepts any changes.

## 1. Decision for the owner

| Decision | Recommended position | When it matters |
|---|---|---|
| Scope and language | Keep all 23 experiences. Use English initially, with stable translation keys, unit formatting and space for Uzbek. Target desktop and laptop only. | Before Stage 01 |
| Design | Use the proposed neutral workbench palette provisionally, with accessible focus and control boundaries. Keep the central view operable at 1366 × 768. | Before Stage 01 |
| Model limits | Retain bounded wiring and named teaching models. Publish the valid ranges and topology for each experiment before enabling it. Separate observation-only demonstrations from quantitative runs. | Agree on the principle now. Verify details by stage. |
| Hosting | Plan a static Vite build on Cloudflare Pages Free, with no paid fallback. Defer connecting the repository and publishing. | Planning now, separate production approval in Stage 11 |
| License | Confirm whether the checked-in MIT license is intended for original software and documentation. Resolve the conflicting README statement before claiming a license or distributing assets. | Before license metadata or distribution |

**Suggested approval wording** — “I accept the Stage 00 review and authorize Stage 01 only.” Record any exceptions and the license decision separately. This approval would cover the scaffold and its tests only.

### Review basis

Reviewed the full tracked tree of [crazynine-sudo/Electronics at 0f6f11f](https://github.com/crazynine-sudo/Electronics/tree/0f6f11ffe591be19bc438c469f407dfafcddc9c8). The default branch and remote HEAD matched. Nine tracked files existed. There was no package manifest, source, lockfile, test suite, build output, CI configuration or deployment configuration.

| Document read in full | Authority and consequence |
|---|---|
| [AGENTS.md](../AGENTS.md) lines 3–18 | Documentation only. Preserve the source, record evidence and stop at the authorized milestone. |
| [README.md](../README.md) lines 5–29 | Planning status, inventory and proposed stack. Check license text separately. |
| [PROJECT_SPEC.md](PROJECT_SPEC.md) lines 4–56 | Functional scope, five labs, three modes, desktop targets and exclusions. |
| [ARCHITECTURE.md](ARCHITECTURE.md) lines 4–65 | Separation, request contracts, engines, storage, static delivery. Directory tree is illustrative. |
| [PHYSICS_MODELS.md](PHYSICS_MODELS.md) lines 3–44 | Idealizations, domains and reference values. Device calibration remains open. |
| [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) lines 4–19 | Camera and input behavior, workbench controls, visual and accessibility requirements. |
| [TESTING.md](TESTING.md) lines 4–26 | Independent examples and release evidence. Numerical tolerances are proposed acceptance criteria. |
| [ROADMAP.md](ROADMAP.md) lines 3–36 | Stage order, split delivery of Lab 05 and production gate. |
| [LICENSE](../LICENSE) lines 1–21 | MIT grant and notice for software and associated documentation. Third-party assets need their own records. |

Line references refer to the reviewed commit. The owner's brief limits the present work to Stage 00. The roadmap entry records the review without accepting it on the owner's behalf.

## 2. Findings that affect implementation

| Priority and source | Risk | Proposed resolution and check |
|---|---|---|
| Before packaging · README 26 and LICENSE 1–21 | “No final license” conflicts with an existing MIT grant. | Preserve both files, obtain confirmation, then reconcile the wording. Track origin, author, revision, license and notices for each dependency, font, model and texture. |
| Before UI design · SPEC 12–13, TESTING 20 | A chip tour has no simulated voltage. Uniform measurement and export requirements could invite invented data. | Map Explore to inspection, Experiment to guided tasks and Sandbox to supported model edits. For illustrative tours, save labeled observations, parameters and completion. Confirm this interpretation before building those tours. |
| Before wiring · ARCHITECTURE 4, 51–59 | A mandatory electrical netlist would force synthetic ground and nodes into digital logic, tunneling or structural tours. | Use one run envelope with a typed payload for each analysis. Require ground only where the model needs it. Validate the payload before dispatch. |
| Before Stage 03 · SPEC 10–12, PHYSICS 6–8 | An ideal DC source cannot enforce current limiting by itself. Post-processing a capped ammeter reading breaks circuit balance. | Specify source behavior, meter wiring, shared references, compliance and stored-energy rules. Re-solve the circuit in the active supply mode. Test the resulting voltages and currents together. |
| Before Stage 05 · SPEC 24–26, PHYSICS 18 | Phase reference, finite bandwidth, sampling interval and quantization order are unspecified. | Fix acquisition conventions and uncertainty definitions in versioned fixtures. Reject acquisitions with insufficient data. Label intentional aliasing. |
| Before Stage 07 · SPEC 42–45, PHYSICS 21–25 | The resistive BJT fixture omits the required LED. “Average/RMS power” is ambiguous. Static switching cannot predict delays. | Add a sourced LED model and reference circuit. Show mean power, mean voltage and RMS voltage with distinct units. Obtain a decision on RMS of instantaneous power. Omit timing claims pending calibration. |
| Stages 07 and 09 · ROADMAP 14–16 | Lab 05 needs Lab 03 content two stages later. A direct import of that lab would compromise independent loading. | Finish four switching experiences in 07. Share a geometry and explanation module in 09. Verify direct entry into either lab without opening the other. |
| Before release · TESTING 25–26, ROADMAP 20–26 | A production URL cannot be tested before a first authorized release. | Pass every predeployment check on the exact production artifact. Seek explicit authorization. Run the public smoke test immediately after publishing and withhold release acceptance until it passes. |

There is no evidence yet for a hardware frame rate, student usability, dependency compatibility or complete device fidelity. These remain engineering risks. No numerical typo was found in the checked reference values at their displayed precision.

## 3. Proposed system boundaries

### One experiment and one source of measurements

1. **Catalog and workspace.** A small registry holds stable IDs, localized metadata, capabilities, completion rules and lazy entry points. Load one lab at a time. React and Zustand own navigation, panels, selection and session metadata. Keep camera, mesh placement and visual preferences separate from scientific inputs.
2. **Commands.** The schematic, keyboard controls and 3D bench send the same edit commands. Model parts by stable component and terminal IDs. Map breadboard groups and split rails explicitly. Rebuild connected components after a wire is removed so nets can split. Moving a part affects connectivity only through an explicit reconnect action. Validate wires before committing an edit.
3. **Controller.** Normalize units at the boundary and validate finite values, model ranges, topology and resource limits. Match supported presets by electrical connectivity, allowing harmless node renaming. A wire change must affect the solved circuit or produce a specific unsupported-topology diagnostic. Never keep solving a disconnected preset.
4. **Execution.** Dispatch linear DC, transient, sampled signal, oscillator events, static devices, Boolean graphs or quantum parameters to pure TypeScript kernels. Use a worker for heavy or interruptible work. A structural tour may have no numerical kernel. Keep React, Three.js, dates and frame times outside every kernel.
5. **Presentation.** A single accepted snapshot feeds terminal overlays, meters, scope channels, schematic, Plotly charts, tables and capture. Identify each quantity as theoretical, simulated or illustrative. A noisy meter reading and an ideal scope sample may differ. Record their shared underlying solution and each instrument's transformations.

### Run lifetime and reproducibility

- Keep experiment ID, session generation, revision, request ID, model version, analysis, SI parameters, initial state, physical interval, tolerances and seed together. Increment the revision for electrical changes, including meter loading. Zoom, trigger display, cursor moves and camera changes leave the solution intact.
- Run in bounded chunks on a physical time grid with explicit event boundaries. Pause at a known state, resume from that state and reset to the documented initial condition and seed. A slow computer may fall behind. Show the simulated interval and any lag. Never skip physical steps to sustain animation speed.
- Cancel outstanding work on edit, reset or unmount. Check cancellation between chunks and ignore late replies unless all identities match. On timeout, invalid input, singularity, nonconvergence or worker failure, invalidate live measurements, identify affected elements and suggest a correction. Preserve earlier captures under their original parameters.
- Transfer typed arrays with clear ownership. Keep raw data for the stated acquisition window and any saved captures. Bound rolling history and warn before eviction. Use decimation only for drawing. Two channels plus time at 100,000 Float64 samples occupy 2.4 MB before copies, chart buffers and metadata. Record actual peak memory before choosing final limits.
- Store versioned sessions and completion in IndexedDB. Include topology, separate placement, settings, SI values, model and schema versions, seed, solver status, units, limitations and captures. Test reload, migration, incompatible versions, corrupted records, quota denial and private browsing. Preserve the original on failure and allow in-memory work and export. Explain that clearing browser data removes local records.
- Export a captured snapshot with parameter and provenance fields to CSV and a print layout with tables and plots. Check escaping, units, precision, safe treatment of user text and print pagination. Prevent an edit during export from mixing two runs. Print-to-PDF uses the browser. No server conversion or student account is needed.

### Desktop interaction and rendering

Use a procedural, meter-scale R3F bench with Drei helpers, WebGL 2 capability detection and a clear unsupported-browser message. Lazy-load Plotly and larger assets. Scale nano views separately and label magnification. Provide Low, Medium and High presets for pixel ratio, shadows and geometry detail. Preserve instrument labels and hit areas on Low. Reuse materials and instanced parts, render idle views on demand and release resources on exit.

Give one control ownership of each gesture. Left click selects or wires, right drag orbits, middle drag pans and the wheel zooms. Knobs suspend camera drag. First person requires explicit pointer lock, bounded WASD motion and reliable release on Escape, focus loss or modal entry. Use orthographic top view. Keep camera reset separate from experiment reset. Ignore shortcuts while typing. Provide visible focus, instrument focus, help, optional fullscreen fallback, reduced motion and equivalent keyboard and schematic actions.

At 1366 × 768 collapse secondary panes before obscuring terminals or run controls. Test at 1920 × 1080 with charts open. Calculated sRGB contrast on the proposed surface is 13.88:1 for primary text and 8.43:1 for accent. The border is only 1.58:1 on the surface and 1.81:1 on the background. Reserve it for decorative dividers. Use a high-contrast indicator for meaningful boundaries and focus, and dark text on accent fills. Primary light text on accent gives only 1.65:1. Verify actual states against [WCAG 2.2 non-text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) and test without relying on color.

## 4. Scientific review and reference checks

These are checks of written examples, calculated outside the repository. They establish reference values for future tests. No simulation engine exists yet. Significant figures shown here help detect regressions and do not express physical instrument accuracy.

### Independent arithmetic

| Example | Method and result |
|---|---|
| DC and meters | 10 V across 1 kΩ gives 10 mA. Two equal 1 kΩ resistors in series give 5 mA and 5 V at the midpoint. In parallel they give 500 Ω. A 10 MΩ meter on the lower divider leg gives 10 / (2 + 0.0001) = 4.9997500125 V. A separate 1 kΩ load with a 0.1 Ω ammeter draws 9.9990001 mA at 10 V. |
| RC step | For 1 kΩ, 1 µF and a 0 to 5 V step, τ = 1 ms and V(τ) = 3.160602794 V. Evaluating the backward Euler closed sequence 5[1 − (1 + 1/N)⁻ⁿ] at each grid point through 5τ gave maximum errors of 0.09178% and 0.04594% of full scale at N = 200 and 400 steps per τ. This supports the proposed 0.5% target for this case. |
| NE555 | With 10 kΩ, 20 kΩ and 1 µF, steady high and low intervals are 20.794415 and 13.862944 ms. Their sum is 34.657359 ms, giving 28.853901 Hz and 60% high duty. From 0 V the first high interval is 30 ms × ln(3) = 32.958369 ms. Exclude it from the steady period. |
| Schmitt | For β = 0.5, 10 kΩ and 1 µF, each half-cycle is 10 ms × ln(3). The full period is 21.972246 ms at 50% duty. |
| Acquisition | Proposed coherent fixture with 1,024 points at 8,192 Hz, a 256 Hz sine of 2 V peak and no offset. NumPy gave 1.41421356 V RMS and 2 V at bin 32. Constant 2 V and a 2 V Nyquist cosine each gave 2 V with no doubling. A 6,000 Hz sine peaked at 2,192 Hz after sampling. |
| Static switches | The 5 V, 1 kΩ resistive BJT limit at 0.2 V saturation is 4.8 mA. For an illustrative NMOS with the same supply and load, k = 0.002 A/V² and overdrive 3 V, the triode equation reduces to x² − 7x + 5 = 0 for x in volts. Only the smaller root 0.807417596 V lies in the triode interval. Both branches give 4.192582404 mA. |
| PWM | One high and three low equal time bins at 5 V across 1 kΩ give mean 1.25 V, RMS 2.5 V and mean power 6.25 mW. Squaring the mean voltage would give the wrong heating power. |
| Barrier | At 1 eV incident energy, 3 eV height and 0.5 nm width, matching wave amplitudes and derivatives at both interfaces gives transmission **0.00253426630564** as a fraction. Reflected plus transmitted probability agrees with unity within 10⁻⁵⁵ at 60-digit arithmetic precision. The supplied closed form agrees. The exponential alone gives 0.000713553908, about 72% lower. |
| STM | At effective barrier 4 eV, a 0.1 nm increase in separation multiplies current by **0.12882931513**, consistent with the rounded 0.129 reference. |

**Reproduction notes.** For the barrier, use a unit incoming wave plus a reflected wave, two independent exponentials in the barrier and a transmitted wave referenced to the exit. Solve the four complex continuity equations at 0 and a. With identical media outside, the transmission equals the squared magnitude of the transmitted amplitude. The [NIST 2022 CODATA listing](https://physics.nist.gov/cuu/Constants/Table/allascii.txt) gives electron mass 9.1093837139 × 10⁻³¹ kg, elementary charge 1.602176634 × 10⁻¹⁹ C and Planck constant 6.62607015 × 10⁻³⁴ J s. Use ℏ = h/(2π). Numerical agreement at high precision applies to fixed nominal inputs.

**Device evidence.** [TI xx555 Precision Timers, SLFS022K, March 2026](https://www.ti.com/lit/ds/symlink/ne555.pdf), §5.3 p. 4 and §6.3.2 p. 12, supports the astable topology, threshold interpretation and distinction between driver and waveform duty. TI lists 4.5–16 V for the NE555 and recommends at most 100 kHz to reduce distortion. Constrain the teaching controls to the intersection of device, bench and numerical limits. A typical timing equation does not validate output swing, loading, tolerances or every RC combination.

### Rules to settle before implementing each model

**Electrical networks.** Use positive passive signs, volts, amperes and seconds internally. Reject nonfinite inputs, invalid resistance, capacitance and time steps. Treat ideal wires as node unions. Distinguish missing reference, floating subnet, conflicting voltage constraints, legal open circuits and inconsistent ideal sources. Use pivoted modified nodal analysis with separate scaled checks for current and voltage equations. A proposed node tolerance is 10⁻¹² A plus 10⁻⁸ times the sum of absolute branch currents. Verify source constraints and power balance separately. A small residual alone cannot establish accuracy for an ill-conditioned system.

For a limited source driving a supported passive DC network, solve voltage mode first. If over limit, impose the current constraint and check voltage compliance. Flag an ammeter shunt and power fault visibly. Define common ground versus differential probes to prevent accidental shorts. For resistance mode isolate sources, check stored energy and apply a known test stimulus to the passive network. Distinguish overrange, open and short. Never silently treat a disabled ideal source as removed. Validate capacitor initial voltage and consistent reinitialization on edits. Defer inductive transients and nonlinear AC linearization until their supported topologies and references exist.

**Time and signals.** Specify oscillator polarity, initial state, capacitor continuity and threshold crossing time within a step. Use the inverting RC input and positive feedback fraction for the symmetric Schmitt model. Reject β outside (0,1). Compare independent event times with sampled scope estimates. State channel reference, trigger edge, sample rate, record duration and uncertainty. For the 1% period test, a candidate is at least 400 samples per cycle over five complete steady cycles, with threshold interpolation and separate duty error checks.

Use aligned voltage and current samples for mean instantaneous power. Include offset in total RMS. Specify phase as CH2 relative to CH1, with a wrap convention, and suppress it when no reliable fundamental exists. Define square levels, duty, triangle symmetry and phase origin. Ideal square **and triangle** waves have infinite bandwidth. Distinguish finite harmonic synthesis from the intentional alias demo. For real one-sided spectra double only bins with a distinct negative-frequency partner. Only even lengths have a Nyquist bin. Record window and coherent gain. Triggering and drawing must preserve raw samples.

Separate component tolerance from meter uncertainty. A proposed sequence is seeded component realization, loaded network solution, seeded meter noise, quantization and range check. Preserve nominal, realized and indicated values. State which value is the reference. Signed error equals indicated minus reference. Relative magnitude uses the absolute reference and is undefined at zero.

**Switches and ICs.** Include an LED series resistor and a documented forward characteristic. A fixed-drop approximation, if accepted, needs an explicit off branch and a conducting ceiling of max(0, (VCC − VF − VCEsat)/R). At insufficient headroom a base-driven device with zero load current cannot be classified from the current clamp alone. Test this case separately. Keep base-drive power distinct from collector loss. Bracket the NMOS operating point within the supply rails and check the region and load residual. Distinguish BJT saturation from MOSFET triode operation. For ideal resistive PWM, mean heating power equals Vrms²/R. If RMS of instantaneous power is requested, it equals VCC²√D/R and has a different meaning. Use exhaustive binary logic and reject cycles, multiple drivers and missing inputs before evaluation. A voltage transfer curve needs an independently tested complementary device model.

**Nanoscale models.** Enforce equal masses, 0 < E < V₀ and nonnegative width. Test zero width, near-threshold behavior and thick barriers. Near the upper endpoint, the limiting transmission is 1/(1 + mV₀a²/(2ℏ²)). Use a stable small-argument ratio and log-domain evaluation for large widths. Preserve log transmission when the fraction underflows. The WKB exponential misses a prefactor even for thick barriers. For STM define gap as tip height minus synthetic surface height, with a positive minimum separation. Keep bias and density assumptions fixed. Under the stated model, a positive log current error must increase the gap. Bound feedback steps, scan iterations and allowed travel. Mark unattainable setpoints and unconverged pixels. Neither synthetic contrast nor gate coverage predicts commercial transistor performance.

## 5. Acceptance map for all 23 experiences

IDs below follow the lab and item numbers in PROJECT_SPEC. The final column gives a distinguishing check for each experience. All rows also need the shared workspace, accessibility, save and export checks appropriate to their data. Optional extensions cannot substitute for required behavior.

| ID | Stage | Experience and scope | Evidence required |
|---|---|---|---|
| 02.1 | 05 | Voltage · series and parallel networks | Wire the divider, compare loaded and unloaded voltages, reverse leads and check the sign. |
| 02.2 | 05 | Current · series measurement | Vary burden, miswire in parallel and verify warning, supply limiting and KCL together. |
| 02.3 | 05 | Resistance · part and network | Recover 500 Ω in parallel. Reject energized or charged tests and distinguish open leads. |
| 02.4 | 05 | Power · DC and AC | Cross-check VI, dissipation and mean of synchronized products, including a phase-shifted reference signal. |
| 02.5 | 05 | AC · generator, scope and FFT | Compare sine, square and triangle amplitudes, periods, RMS, phase, spectrum and labeled aliasing. |
| 02.6 | 05 | Errors · tolerance and resolution | Replay a seed, check quantization boundaries, signed and absolute errors and undefined relative error at zero. |
| 01.1 | 06 | NE555 astable | Wire and vary both resistors, C and supply. Compare CH1 capacitor thresholds with CH2 edges, period, frequency and duty. |
| 01.2 | 06 | Op-amp oscillator | Sweep RC and feedback fraction. Check both signed thresholds, period, symmetry and invalid fractions. |
| 01.3 | 06 | RC charging | Vary R, C and voltage. Measure τ, overlay the exponential and verify error declines after step halving. |
| 05.1 | 07 | BJT LED switch | Sweep drive and base resistance. Check cutoff, active and saturation regions, LED headroom, current and load voltage plots. |
| 05.2 | 07 | MOSFET switch | Sweep gate, supply and load. Check cutoff, triode and saturation boundaries, residual, loss and illustrative channel labels. |
| 05.3 | 07 | Switching comparison | Use identical resistive load and supply. Separate control and conduction losses and suppress uncalibrated delays. |
| 05.4 | 07 | PWM | Show control and load traces, duty endpoints, frequency invariance, voltage statistics and mean power. Label LED brightness illustrative. |
| 04.1 | 08 | Chip explorer · illustrative | Inspect and reset package, example bond wires, die, interconnect and device layers in exploded and sectional views. |
| 04.2 | 08 | CMOS inverter | Toggle the single input between logic 0 and 1. Verify complementary pull paths and output inversion. |
| 04.3 | 08 | Logic gates | Exercise all rows for AND, OR, NOT, NAND, NOR and XOR. Match switches, LEDs and truth tables. |
| 04.4 | 08 | Digital design | Construct half and full adders. Verify all four and eight input combinations and reject unsupported feedback. |
| 04.5 | 08 | Fabrication · illustrative | Step through lithography, etch, doping, deposition and metallization. Check layer changes, scale labels and integration tradeoffs. |
| 03.1 | 09 | FinFET · qualitative | Identify gate, fin, source, drain and conceptual channel control in cross section. |
| 03.2 | 09 | GAAFET · qualitative | Inspect gate wrap and nanosheets. Compare with the fin at controlled settings and declared scale. |
| 03.3 | 09 | Quantum tunneling | Vary energy, height and width. Check exact transmission, domain, limits, monotonicity and approximation labels. |
| 03.4 | 09 | STM | Vary tip separation and verify the current ratio. Recover a synthetic step at fixed density and flag feedback failure. |
| 05.5 | 09 | Nano-transistor comparison · qualitative | Open Lab 05 directly. Reuse Lab 03 geometry and explain gate control and leakage tradeoffs without node-specific figures. |

**Scope accounting.** The counts by lab are 3 + 6 + 4 + 5 + 5 = 23. The planned totals after Stages 05 through 09 are 6, 9, 13, 18 and 23. Lab 05.5 counts once. Optional LCR, WKB overlay, compact proxy and voltage transfer curves, sequential logic, motor physics and calibrated delays each need their own model and checks before activation. The proposed directory names do not add experiments.

## 6. Implementation order and exit evidence

Each row is a future milestone. Start only when authorized, extend the smallest working path and record the exact commit, commands, results, limitations and next decision in ROADMAP. Keep main stable. Use focused development branches and preserve the reviewed specification.

| Stage | Work in dependency order | Evidence before advancing |
|---|---|---|
| 01 | Verify supported Node, npm, Vite, React, TypeScript and peer requirements, including the R3F and Drei combination. Lock the selected versions and record licenses. Set up strict typing, ESLint, Vitest, Playwright and CI. Build the hash router, five English lab cards, catalog navigation, accessible shell and local settings. | Clean npm ci, typecheck, lint, registry and routing tests, production build, static refresh, unknown route, keyboard navigation and both desktop sizes. Show accurate availability. No mock readings, false completion or empty engines. |
| 02 | Build one procedural bench, terminal picking, three camera modes, interaction priority, accessible alternatives, quality settings and resource disposal. | Test focus, reset, drag, pointer-lock release, fallback paths and repeated entry. Record an initial real-device frame-time and memory baseline. |
| 03 | Define SI contracts, validation, connectivity, worker lifecycle, DC MNA and backward Euler RC. | Check independent series, parallel, divider, KCL, residual and RC convergence fixtures. Reject singular, floating and contradictory inputs. Inject delayed replies after edit, pause and reset. |
| 04 | Connect the supply, generator, loaded multimeter, dual-channel scope, terminals, wires, breadboard and schematic to those contracts. | Test a complete measurement in 2D and 3D, common references, meter faults and source limits. Verify scope scales, trigger, cursor, range, probe and overload behavior. |
| 05 | Finish the six measurement activities. Build capture, save, CSV and print for this first complete lab so later labs reuse a tested workflow. | Run the divider walkthrough below, AC and FFT checks, error replay, reload and export comparison. Confirm the full path on a static build. |
| 06 | Add event-driven oscillator presets and reuse the RC solver. | Meet the documented RC bound, NE555 analytic 0.1% and sampled 1% targets. Verify Schmitt timing, startup, crossing events and wiring rejection. |
| 07 | Add four switching activities after agreeing on LED parameters and PWM quantities. | Check the region, load-line and power fixtures in the map. Keep the fifth comparison explicitly pending. |
| 08 | Add chip and process views plus a separate combinational logic engine. | Test exhaustive truth tables, unsupported wiring and loops. Review annotations and observation exports for both tours. |
| 09 | Add shared nano geometry, barrier and STM models. Finish the switching comparison. | Compare against independent high-precision references, check feedback stability and direct access to all 23 IDs. |
| 10 | Integrate and profile the release candidate. Exercise saved-version migrations, asset provenance, exports, failure recovery and browser coverage. | All applicable predeployment gates below pass on the candidate commit. Resolve mandatory failures before seeking deployment approval. |
| 11 | Only after explicit owner authorization, recheck quotas, connect GitHub with minimal permissions and deploy the reviewed main revision. | Verify HTTPS, clean refresh, assets, workers, WebGL, all lab routes and export on the public site. Record URL, SHA, limits and rollback result. Obtain separate approval for automatic production releases. |

### First complete workflow to test in Stage 05

A student selects voltage measurement, wires two 1 kΩ resistors across 10 V and predicts 5 V. Connecting the 10 MΩ meter changes the circuit revision and the underlying result to 4.9997500125 V. At low display resolution both values can appear as 5.00 V. The guide should explain this using stored precision and meter resolution. Changing cameras must leave both readings intact. Removing the ground must invalidate live readings even if a worker replies late. After restoring the connection, capture, reload and compare the CSV and printed record to the same run. Return to the dashboard and verify completion. Repeat using the keyboard alone.

### Verification and release policy

- **Automation.** From a clean checkout use npm ci, then the proposed lint, typecheck, unit, scientific, integration, build and end-to-end scripts as they become applicable. Keep Vitest expectations independent of production kernels. For Playwright test the production preview as well as development flows. Record exact commands, exit codes, versions and artifacts. Never count a missing suite as a pass.
- **Scientific acceptance.** Version the circuit diagram, inputs, units, valid domain, provenance, numerical method, tolerances and independent outputs for each quantitative model. Include zero, range endpoints, invalid combinations and step refinement. Preserve TESTING's coherent signal target of at most 0.1% error. Add explicit absolute floors near zero and use separate uncertainty estimates for sampled results. Review qualitative scenes for correct labels and limits.
- **Browser and performance.** Use automated Chromium coverage and verify desktop Chrome and Edge. Smoke-test Firefox when available. Repeat on both target sizes with each quality setting. On a named integrated GPU record CPU, RAM, OS, driver, browser, resolution and pixel ratio. Proposed workload after warm-up is a minute of orbit, wiring and live two-channel acquisition with a chart, followed by repeated lab changes and a nano scan. Record frame-time distribution, sustained FPS, dropped frames, peak memory, retained WebGL resources and cold load. 30 FPS corresponds to roughly 33.3 ms per frame and 60 FPS to 16.7 ms. A headless run cannot establish this target.
- **Costs and delivery.** Keep all runtime assets and workers local to the static origin. Inspect network requests, notices, secrets and emitted files. Prefer hash routes. Avoid mandatory external APIs, accounts, paid CI minutes and automatic upgrades. Math.js or WebAssembly needs a demonstrated numerical or performance benefit. [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/) checked for this review list one concurrent Free build, 500 builds per month, a 20-minute build timeout, 20,000 files and 25 MiB per asset. Keep the stricter project target below 20 MiB per asset. Check quotas, build environment and account terms again at release. If limits are exceeded, optimize or defer deployment.
- **Recovery.** Use Cloudflare Pages with production branch main, command `npm run build`, output `dist` and no backend. Record the last verified deployment and schema compatibility before promotion. On failure restore the last verified deployment, or withdraw a failed first release. Recheck the restored state and preserve incompatible local saves.

## 7. Stage 00 completion record

**Status** — Technical review delivered for owner decision. Stage 01 has not started.

**Changes** — Added this review and appended the review record to ROADMAP. Preserved the other baseline files. The architecture and scientific clarifications are proposals. No underlying specification was rewritten.

**Evidence** — Inspected the tracked tree, history and default revision. Read every document and the license. Checked the written examples with independent scratch calculations using Python 3.12.14, mpmath 1.3.0 and NumPy 2.3.5. Consulted the linked TI, NIST, W3C and Cloudflare references. See the roadmap entry for document checks.

**Build and limits** — No application build or runtime test is available at this stage. The checks above provide reference values only. Dependency versions, final model ranges, LED parameters, uncertainty policy, real GPU performance and deployment remain unverified.

**Next** — Owner review of the decisions in section 1. Stage 01 requires explicit approval. Production deployment remains separately gated.
