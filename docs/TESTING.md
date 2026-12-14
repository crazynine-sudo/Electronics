# Verification and release acceptance

## Test levels
Use Vitest for pure numerical unit/scientific tests, integration tests for instrument/engine wiring, Playwright for browser flows and production preview. Separate analytic expected values from implementation; never calculate expected using the function under test. Record exact commands, exit codes, browser/hardware and failures. Initial targets are engineering acceptance proposals, not measured results.

## Scientific fixtures
- Linear DC: 10 V across 1 kohm -> 10 mA; series 1k+1k -> 5 mA and 5 V midpoint; parallel 1k||1k -> 500 ohm. KCL residual scaled by branch current, initial target relative 1e-8 with absolute floor 1e-12 A. Detect missing ground and singular circuits.
- Meter loading: 1k series divider with 10 Mohm across lower 1k; compare equivalent network independently. Ammeter burden changes branch current. Verify both branch currents and terminal voltages when a supply enters or leaves current limiting. Validate the LED load separately from the resistive BJT fixture. Energized ohmmeter must reject measurement.
- RC: at one tau 63.212% of step. With dt<=tau/200 target transient error <=0.5% full-scale and convergence under dt halving.
- NE555 fixture in PHYSICS_MODELS: T=34.657359 ms, duty 60%; analytic target 0.1% relative; sampled scope measurement within 1% with adequate resolution. Verify capacitor threshold crossings and initial-state handling.
- Schmitt oscillator beta=0.5, R=10k, C=1uF -> T=21.972246 ms, 50% duty. Confirm threshold symmetry.
- Sine peak 2 V -> RMS sqrt(2) V for integer periods; FFT coherent tone amplitude 2 V, correct frequency bin. Test DC and Nyquist scaling and alias behavior. Target <=0.1% for analytic coherent samples.
- BJT cutoff and saturation reference: VCC=5 V, RL=1k, VCEsat=0.2 -> max IC=4.8 mA. Test active case and zero input.
- MOSFET: validate load-line residual and regime boundaries; compare against independent analytic roots for simple resistive circuits. Do not claim datasheet match unless tested.
- PWM 5 V, D=0.25 -> mean 1.25 V, RMS 2.5 V, P=6.25 mW for 1k. D=0 and 1 endpoints. No frequency-dependent ideal average.
- Logic: exhaustive truth tables, inverter and half/full adder; unsupported cycles rejected.
- Quantum: compare rectangular barrier formula with independently evaluated high-precision fixtures; enforce 0<=T<=1, monotonic decay with width at fixed E,V0, stable large width. Test WKB approximation separately, not as exact result. STM current decreases with separation, reference ratio verified from independent calculation.

## Interaction and integration
Each lab opens, loads assets, runs preset, changes parameters, captures results, resets, exports and returns to dashboard. 3D camera changes cannot alter netlist or solver readings. Wire creation/removal, terminal identity, breadboard rails and invalid circuits tested. Scope and multimeter read same engine snapshot; no stale result after parameter change. Worker cancellation, invalid parameters, unit conversions and numerical error messages tested. Local save/reload and version mismatch tested. All 23 experiences must be reachable; distinguish quantitative tests from illustrative demos.

## Browser/performance
Desktop Chrome/Edge or Chromium baseline, Firefox if available. 1366x768 and 1920x1080 layouts; no clipped required controls. Test orbit/pan/zoom, first-person exit, top view, keyboard navigation and fullscreen fallback. Target >=30 FPS during a documented representative scene on integrated GPU, 60 FPS aspirational; measure frame time, peak memory and initial load on actual hardware. Headless tests do not prove GPU performance. Check repeated lab mount/unmount for resource growth. Validate model asset sizes, license inventory and no runtime paid-service dependency.

## Release gate
npm ci, lint, typecheck, unit/scientific tests, integration tests, production build, e2e and production URL smoke test (after approved deployment). Confirm all supported models have sources/assumptions, exports label simulated results, no console fatal errors, no secrets in output. Record remaining limitations. If any mandatory criterion fails, do not mark release ready. No tests have run at documentation stage.
