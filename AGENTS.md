# Agent instructions — ElectroLab 3D

## Before doing any work
Read README.md and every document in docs/ in full. The specification defines scope; PHYSICS_MODELS defines model assumptions; TESTING defines acceptance; ROADMAP defines sequence. If requirements conflict, report the conflict and do not silently change the scientific model. This is a documentation-only repository until the owner explicitly instructs implementation.

## Working rules
- Use React, TypeScript, Vite, Three.js, React Three Fiber, Drei and Zustand. Prefer WebGL 2; no paid API, backend, authentication, tracking, or cloud database. Keep runtime client-side. Use npm with a lockfile and compatible supported dependency versions; document versions and licenses.
- Target desktop/laptop browsers and mouse/keyboard. Build modularly; keep the numerical engine independent of rendering, UI and simulation wall-clock timing.
- Implement one roadmap milestone at a time. Inspect existing files before editing. Avoid unrelated refactors and destructive Git operations. Never commit secrets or personal data. Do not publish or deploy without explicit authorization.
- All measurements must be derived from the chosen physical model. Label theoretical values, simulated measurements and illustrative animations separately. Never fabricate results or silently hide solver failure. Use SI units internally, explicit conversion at UI boundaries, and reproducible tests.
- Use documented component models and reference circuits. Validate assumptions and numerical ranges before implementation. For semiconductor and quantum models, distinguish qualitative visualizations from quantitative calculations. No claim of SPICE/TCAD accuracy without validation.
- Use freely licensed or original procedural assets; record provenance and license. No large binary assets without need.
- Run lint, typecheck, unit/scientific tests, production build and relevant browser tests before marking a milestone complete. Record actual results, known limitations and decisions in ROADMAP.md. Never claim unrun tests passed.
- Public UI defaults to English; prepare a locale dictionary for Uzbek support. Keep labels, theory and help clear at undergraduate level. No localization is required until a roadmap milestone requests it.
- Deploy only to an approved free hosting plan after release acceptance; no automatic purchase or plan upgrade. Keep main releasable and use feature branches for implementation when appropriate.

## Completion report
For every milestone list changed files, model assumptions, tests executed and results, remaining defects, and next milestone. If blocked, stop that dependency, report it, and do not invent output.
