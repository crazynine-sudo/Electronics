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
