# Roadmap

Status: documentation baseline prepared; implementation not started. All items below are pending until explicitly authorized and verified. Work in vertical slices rather than creating an empty full-scale tree. Each milestone requires actual test evidence, a short change summary and known limitations.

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
