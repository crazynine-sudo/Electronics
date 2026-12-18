# Roadmap

Stage 00 approved. The historical review and its reference calculations are preserved in STAGE_00_REVIEW.md. The owner authorized Stage 01. Work in vertical slices rather than creating an empty full-scale tree. Each milestone requires actual test evidence, a short change summary and known limitations.

| Stage | Deliverable | Exit condition |
|---|---|---|
| 00 | Owner review of specifications | Scope, initial language, design, model limits and free hosting choice reviewed |
| 01 | Core React/TS/Vite scaffold | Local build, lint/typecheck, routing, five lab cards, testing setup |
| 02 | 3D bench and controls | Orbit, first-person, top view, selection, reset; procedural assets and quality settings |
| 03 | Scientific core | Typed netlist, DC MNA, RC transient, worker protocol, independent scientific fixtures |
| 04 | Shared instruments | DC supply, generator, multimeter, scope, wiring/probes and validation |
| 05 | Lab 02 measurement | Six guided experiences, data capture, errors, AC and basic FFT; first complete vertical slice |
| 06 | Lab 01 oscillators | Three experiments with validated RC, NE555 and Schmitt waveforms |
| 07 | Lab 05 switching | BJT, MOSFET, comparison, PWM; nano comparison integration completed with stage 09 |
| 08 | Lab 04 integrated circuits | Five experiences; CMOS, truth tables, design and illustrative fabrication |
| 09 | Lab 03 nanoelectronics | Four experiences, validated tunneling/STM; qualitative FinFET/GAAFET; complete Lab 05 comparison |
| 10 | Integration and release candidate | All 23 experiences, reports, local save, scientific/browser/performance checks |
| 11 | Approved production deployment | Cloudflare Pages free plan connected, public URL smoke-tested, rollback path documented |

## Deployment checklist (stage 11 only)
1. Owner authorizes public site deployment; repository visibility can remain private if hosting integration supports it.
2. Verify actual free quotas, current build environment, asset sizes and license inventory; no paid upgrade.
3. Ensure main points to reviewed release commit. Connect GitHub to Cloudflare Pages with least necessary permissions.
4. Set production branch main, Vite build npm run build, output dist, compatible Node version; no backend or runtime secrets.
5. Verify HTTPS, refresh/deep links, assets, all labs, WebGL, and actual exported data on deployed site.
6. Document URL, commit SHA, tests, limits and rollback. Automatic production deployment only after owner approves the policy.

## Change log template
- Milestone / date / commit:
- Completed requirements:
- Tests run and results:
- Scientific assumptions and sources:
- Known limitations / blockers:
- Next authorized step:

No runtime code, CI workflow or deployment has been created in stage 00. Final dependency versions and real hardware performance remain unverified.

## Stage 00 review · 2026-12-14

**Status** — Technical review complete against main at `0f6f11ffe591be19bc438c469f407dfafcddc9c8`. Owner acceptance pending. No implementation, publication or deployment authorized.

- **Deliverables.** Added [the architecture review and implementation plan](STAGE_00_REVIEW.md) and this roadmap entry. Reviewed all eight documents and LICENSE. Mapped the five labs and 23 experiences to their stages and acceptance checks.
- **Decisions proposed.** English first with Uzbek-ready text, accessible desktop controls, bounded model-specific analyses, shared snapshots for 2D and 3D, local persistence and static Cloudflare Pages Free hosting. Deliver four switching activities in 07 and the shared comparison in 09. Keep forecasts of hardware performance separate from measurements.
- **Evidence.** Repository inventory and remote HEAD check succeeded. Independent scratch arithmetic (`python3 audit.py`, exit 0, outside the project) checked DC and meter values, RC refinement, ideal oscillator periods, coherent sampling and aliasing, static switch examples, PWM, wave matching, STM and proposed color contrast. Reference values and methods are recorded in the review. The ID comparison, local Markdown link check and `git diff --cached --check` passed for the documentation changes.
- **Build status.** No application or package manifest exists. Installation, TypeScript, lint, Vitest, integration, browser automation, production build and GPU benchmarks were not run. No application test result is claimed.
- **Open items.** Confirm the MIT license versus README wording, provisional design, demonstration capture policy and model limits. Specify meter and source behavior, LED characteristics and PWM reporting before their respective stages. Compatibility, hardware targets and release conditions remain unverified.
- **Next step.** Owner review and explicit approval before Stage 01. Stage 11 requires separate production authorization.

## Owner approval following the Stage 00 review

MIT confirmed. Retain five labs and all 23 experiences, English with Uzbek-ready localization, observation and explanation capture for qualitative activities, physically solved CV/CC supply modes, a separately validated LED model, average and RMS voltage plus average power for PWM, and 3:1 essential control contrast. Deliver 05.1–05.4 in Stage 07 and 05.5 in Stage 09. These decisions supersede the pending items in the historical review.

## Stage 01 · 2026-12-14 · complete

Implementation commit 52e3aad on feat/stage-01-core follows the approval in 5071e09 and preserves the Stage 00 review from c1e2714.

The dashboard, hash routing, five lab outlines, 23 expandable objectives, search, settings and English locale with Uzbek fallback are functional. Experiment entries show planned delivery stages. The compact-list preference persists locally. Original MIT illustrations identify topics. Stage 01 uses React, strict TypeScript, Vite and Zustand. The lockfile records the exact production and development dependencies.

### Verification on Debian 13

Node 24.22.3, npm 11.19.1 and Chromium 156.0.8078.79. All final commands exited 0.

| Command | Observed result |
|---|---|
| npm ci | Clean installation, 203 packages added |
| npm run lint | ESLint passed |
| npm run typecheck | Strict TypeScript check passed |
| npm test | 3 Vitest tests passed |
| npm run build | Vite emitted dist with JS 236.93 kB (74.63 kB gzip) and CSS 5.98 kB (2.07 kB gzip) |
| CHROMIUM_PATH=/usr/bin/chromium npm run test:e2e -- --repeat-each=2 | 8 passes in 29.0 s. Two flows at 1366×768 and 1920×1080, repeated twice |

Browser coverage included navigation to every module, reload, all 23 objectives, empty search recovery, unknown route recovery, keyboard focus, compact settings persistence, horizontal overflow and automated axe checks on the overview, measurements and settings pages. Saved dashboard and measurements screenshots at both sizes. The private preview also passed a subdirectory load and direct-route refresh check. During development an ESM JSON import required an explicit type attribute. One early keyboard run sent Tab before React mounted. The final suite waits for the dashboard heading before sending keyboard input.

### Stage 02 preparation after authorization

1. Verify compatible Three.js, R3F and Drei peer ranges against the locked React version. Record WebGL 2 capability and context-loss behavior before mounting the bench.
2. Define meter-scale geometry, stable terminal IDs and separate camera, selection and electrical state. Connect selection to the same accessible HTML controls.
3. Specify orbit, orthographic and pointer-lock input ownership, Escape and reset behavior. Test focus restoration and typing in controls.
4. Define Low, Medium and High presets and cleanup checks. Identify a real integrated GPU for a reproducible frame-time and memory baseline.

The delivered application is the catalog and navigation milestone. The next authorization covers a procedural bench. GPU performance, device models and scientific simulation acceptance belong to subsequent milestones. Browser evidence here covers headless Chromium. Remote CI execution remains unverified.

## Stage 02-A · complete · 2026-12-14

Stage 01 was approved at 8d913a5. The approved light theme applies across the dashboard, laboratory pages, navigation and settings. All five laboratories can load the shared daylight bench on demand. The meter-scale room and camera live in src/graphics. The renderer draws on demand with a capped pixel ratio. Opening a viewport checks WebGL 2. The catalog remains usable when rendering is unavailable.

Three.js 0.187.0, R3F 9.8.2 and Drei 10.7.9 resolve with React 19.3.1 and TypeScript 5.9.3. npm ci, npm run lint, strict TypeScript checking and npm run build succeeded. Vitest passed all 3 tests. Chromium Playwright passed 8 tests in 24.4 seconds across 1366×768 and 1920×1080. The tests cover existing navigation, search, keyboard use, settings, accessibility, WebGL fallback and camera behavior. Each camera action changed the canvas image and reset restored the original image. The initial active-navigation contrast finding was resolved by lightening the selected background.

The production viewport chunk is 950.73 kB before compression and 255.47 kB gzip. Vite reports its standard size advisory. Download is deferred until opening the workbench. GPU frame rate remains unmeasured. Before Stage 02-B, specify camera/input ownership and room bounds, stable selection IDs, keyboard equivalents and an integrated GPU measurement setup. Further implementation requires owner authorization.

## Stage 02-B · camera and object interaction · 2026-12-18 · complete in headless Chromium

Implemented on feat/stage-02b-interaction, branched from 9596fbe (Stage 02-A). The owner asked for the work in chat; the repository had no written 02-B brief, so scope was taken from DESIGN_SYSTEM, STAGE_00_REVIEW and TESTING. Stage 02-C (detailed instrument models) was not started and still requires its own authorization. Stage 02 as a whole is not closed: a real-GPU baseline remains open.

### Delivered
- Orbit, orthographic Top view and First person camera modes with per-mode poses, Reset camera, Focus selection, fullscreen where supported, and keyboard equivalents (see DESIGN_SYSTEM, Stage 02-B interaction).
- Gesture ownership changed to match DESIGN_SYSTEM: right-drag orbits, middle-drag or Shift+right pans, left button selects and drags. The 02-A mapping (left orbit, right pan) was replaced deliberately.
- First person with collision, optional pointer lock, release on Esc, blur, mode change and unmount.
- Placeholder bench (oscilloscope, generator, supply, multimeter, breadboard) with stable object and terminal IDs, picking, hover and selection highlight, drag with bounds and no-overlap rules, drag cancel, and an HTML panel giving keyboard access to all of it.
- Low, Medium and High presets persisted in localStorage; on-device Performance check; lost-context recovery with retry.
- Selection and placement state is separate from camera state; no electrical state exists yet.

### Files changed
New: src/bench/{objects,geometry,store,quality,stats}.ts, src/graphics/{CameraRig,BenchObjects,PerformanceProbe}.tsx, src/components/BenchPanel.tsx, tests/bench.test.ts. Modified: src/graphics/{Viewport,Room}.tsx, src/core/settings.ts, src/locales/index.ts, src/pages/Laboratory.tsx, src/style.css, tests/viewport.spec.ts, docs/DESIGN_SYSTEM.md, docs/ROADMAP.md. No dependency or asset changes; the OrbitControls class now comes from the bundled three package.

### Verification (Node 22.23.5, npm 10.9.9, Chromium 1243 via Playwright, software WebGL)
| Command | Result |
|---|---|
| npm ci | succeeded |
| npm run lint | passed |
| npx tsc --noEmit (also part of build) | passed |
| npm test | 12 Vitest tests passed (9 new: IDs, bounds, overlap, drag cancel, collision, frame statistics) |
| npm run build | succeeded; Viewport chunk 974.29 kB, 261.83 kB gzip (02-A: 950.73 kB). Vite size advisory remains |
| CHROMIUM_PATH=/opt/pw-browsers/chromium npm run test:e2e | 24 passed in 1.1 min, desktop 1366×768 and wide 1920×1080 |

Browser tests cover: orbit, middle and Shift pans, zoom, keys and reset restoring the identical image; left drag leaving the camera unchanged; picking all five objects in top view; drag, edge limit, reset layout and Esc cancel; picking two terminals in 3D; walking until blocked; pointer-lock request, crosshair pick and release on Esc; panel keyboard use and blocked-move message; axe with no violations; geometry count unchanged after repeated open, close, mode and quality changes; quality persisting after reload; context loss and retry; WebGL-unavailable fallback. A dev-server run under React StrictMode showed no errors and no external network requests.

### Headless performance sample (not a baseline)
Software rendering (llvmpipe), 828×399 canvas, 3 s each: Low 20.4 FPS (median 47.9 ms, 109 draw calls); Medium 11.5 FPS (86.0 ms, 226); High 9.0 FPS (109.9 ms, 226). This shows only that the presets order correctly. It says nothing about a real GPU.

### Known limitations and open items
- No real integrated-GPU frame-time or memory baseline yet. Use the Performance check on the target device and record CPU, RAM, OS, driver and browser here.
- Firefox, desktop Edge and Chrome were not run. Pointer lock was exercised only with synthetic input; a Chromium jump on lock start is ignored (movement over 250 px).
- Orbit view limits stop the camera at walls but are simple clamps, not full collision.
- Objects are placeholder boxes, drag works on the bench plane only, and terminals do not yet connect to anything. Wiring, circuit state and detailed models are later stages.
- THREE.Clock deprecation warning comes from the R3F dependency.
- The first remote CI run failed one browser test. The resource test compared geometry counts after camera and shadow changes, but those legitimately upload more of the fixed scene. A fresh viewport returns to the same count (111 on Low), which shows disposal on close. The test now checks that, and that repeating the same changes adds nothing. A second remote run then failed the lost-context test: a render error during context loss reached the error boundary, which showed the unavailable message with no retry. Render errors now end in the same recoverable state as a lost context.
- Independent review by a separate agent was interrupted by a usage limit; the checks above were run by the author only.

### Remote CI
GitHub Actions workflow Verify passed on commit 106db90 (npm ci, lint, unit tests, build, Playwright e2e on ubuntu-latest). Two earlier runs failed on test defects described above and were fixed.

### Next authorized step
Owner review. Stage 02-C requires separate authorization and its complete brief.
