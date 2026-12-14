# ElectroLab 3D — From Circuit to Atom

Desktop-first, browser-based virtual electronics and signal processing laboratory for undergraduate students. Repository name: electronics.

**Stage 01** provides the desktop dashboard, five laboratory outlines, searchable catalog and local display preferences. Each experiment lists its planned delivery stage.

## Five laboratories
1. Relaxation oscillators: NE555, op-amp oscillator, RC charging.
2. Electrical measurements: voltage, current, resistance, power, AC and measurement errors.
3. Nanoelectronics: FinFET, GAAFET, tunneling and STM.
4. Integrated circuits: chip explorer, CMOS inverter, logic gates, digital circuit design, fabrication.
5. Transistor switching: BJT, MOSFET, switching comparison, PWM, nano-transistor comparison.

23 planned experiments and educational demonstrations. Three camera modes: orbit, first person and top view. Three learning modes: explore, guided experiment and sandbox (within supported components).

## Documentation
- [AGENTS.md](AGENTS.md): agent operating instructions.
- [PROJECT_SPEC](docs/PROJECT_SPEC.md): functional scope and requirements.
- [ARCHITECTURE](docs/ARCHITECTURE.md): software structure and interfaces.
- [PHYSICS_MODELS](docs/PHYSICS_MODELS.md): physics, model assumptions and reference targets.
- [DESIGN_SYSTEM](docs/DESIGN_SYSTEM.md): desktop UI and 3D behavior.
- [TESTING](docs/TESTING.md): verification and release criteria.
- [ROADMAP](docs/ROADMAP.md): incremental development and deployment plan.

## Proposed stack
React + TypeScript + Vite; Three.js/R3F/Drei; Zustand; Web Workers; Math.js where needed; Plotly.js; IndexedDB; Vitest; Playwright; GitHub and Cloudflare Pages. No paid services required within applicable free quotas. Original software and associated documentation use the MIT license. Record licenses for third-party assets separately.

## Local development
Use Node 24 and npm. Run the following commands from the project root.

```sh
npm ci
npm run dev
```

For verification, run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Install the test browser with `npx playwright install chromium`, then run `npm run test:e2e`. To use an installed Chromium executable, set `CHROMIUM_PATH` to its absolute path. Playwright starts the static production preview on port 4173 and captures screenshots in test-results. Use `npm run preview` to inspect dist locally.

The application uses hash routes, including `#/labs/measurements` and `#/settings`. The original Stage 00 review and approval are recorded in [the review](docs/STAGE_00_REVIEW.md) and [the roadmap](docs/ROADMAP.md).
