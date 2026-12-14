# Architecture

## Separation of concerns
React UI sends typed commands to a simulation controller. The controller builds a validated netlist and passes it to a worker. The engine returns immutable time-stamped results and diagnostics. Both 3D instruments and 2D graphs consume the same results. Camera changes never affect circuit state. Simulation uses physical time independent of requestAnimationFrame; render may interpolate visual state only.

## Proposed file structure (create incrementally)

    electronics/
      AGENTS.md
      README.md
      docs/ (six specification files)
      package.json, package-lock.json, tsconfig.json, vite.config.ts
      index.html, eslint.config.js, vitest.config.ts, playwright.config.ts
      public/
        models/{environment,instruments,components,nanoelectronics,integrated-circuits}/
        textures/ environments/ icons/ images/ fonts/
        ASSET_LICENSES.md
      src/
        main.tsx
        app/{App,router,providers,config}.*
        pages/{HomePage,DashboardPage,LaboratoryPage,SettingsPage,NotFoundPage}.tsx
        components/{layout,dashboard,workspace,ui}/
        engine/
          graphics/{Scene,Renderer,Lighting,Environment,ModelLoader,QualityManager}.*
          camera/{CameraController,OrbitCamera,FirstPersonCamera,TopViewCamera,CameraTransitions}.*
          interaction/{ObjectSelection,DragAndDrop,Raycasting,KnobController,ButtonController,WireController,CollisionDetection}.*
          circuit/{CircuitSolver,Netlist,MNA,DCAnalysis,ACAnalysis,TransientAnalysis,NonlinearSolver,CircuitValidation}.ts
          signal/{WaveformGenerator,Sampling,FFT,RMS,SignalAnalysis,PWM}.ts
          quantum/{TunnelingModel,EnergyLevels,STMModel,NanoTransistorModel}.ts
          digital/{LogicEngine,LogicGates,TruthTable,TimingAnalysis}.ts
          core/{SimulationClock,SimulationManager,NumericalSolver,UnitConverter}.ts
        instruments/{oscilloscope,multimeter,function-generator,power-supply,lcr-meter,shared}/
        electronics/{passive,semiconductor,integrated,sources,connections}/
        laboratories/
          lab01-oscillators/
          lab02-measurements/
          lab03-nanoelectronics/
          lab04-integrated-circuits/
          lab05-transistor-switching/
          shared/
          LaboratoryRegistry.ts
        visualization/{charts,circuits,nano,tables}/
        workers/{circuit,signal,quantum}.worker.ts
        store/ services/ hooks/ types/ utils/ styles/ locales/
      tests/{unit,scientific,integration,e2e,performance,fixtures}/
      scripts/ .github/workflows/

Each laboratory has Laboratory.tsx, Scene.tsx, experiments/, theory.ts, instructions.ts, parameters.ts and validation.ts as needed. Each instrument separates model, controls and display. Avoid empty placeholders solely to match the tree.

## Data contracts
- ComponentInstance: id, modelId, typed parameters in SI, terminal IDs; placement/rotation stored separately.
- Wire: id, terminalA, terminalB; junction/net identities derived by connectivity, not proximity or geometry.
- Netlist: model version, nodes, ground, elements and source definitions. Breadboard holes mapped to real connectivity rules, including split rails when modeled.
- SimulationRequest: requestId, circuitRevision, analysis type, validated parameter snapshot, simulation time interval, tolerances, seed if needed.
- SimulationResult: matching identifiers, status, time/frequency axis, named values with units, convergence diagnostics, model assumptions. Reject outdated results; cancel/restart work on revision changes.
- ExperimentDefinition: stable id, model id, objectives, supported ranges, initial state, instructions, expected measurements, validation and reset policy.

## Solver design
Use modified nodal analysis for supported linear circuits; pivoting and singularity checks. Extend with transient companion models and bounded nonlinear iteration only as required. Keep dedicated NE555/Schmitt state-machine and analytic quantum models separate rather than forcing them into an unverified generic solver. AC small-signal analysis must identify its linearization point and supported components. A preset-only fallback must be labeled as such, never as unrestricted sandbox.

## Performance and state
Use R3F/Drei and WebGL 2, Zustand for UI and session state; avoid React updates per simulation sample. Use typed arrays, bounded history and graph decimation without changing stored measurement samples. Web Workers for heavier computation. Load labs and GLB assets on demand; dispose unused geometry/textures. Use procedural models first and original/licensed GLB where justified. Plotly.js loaded only when needed. Math.js optional for validated numerical primitives. IndexedDB stores versioned local sessions; migrate or safely reject incompatible data.

## Build and hosting
Vite static build to dist; prefer hash routing for reliable static refresh or test SPA fallback explicitly. CI runs npm ci, lint, typecheck, tests, build and browser tests. Cloudflare Pages via GitHub integration, production branch main, build command npm run build, output dist. No API secrets in frontend. Validate current free quotas, dependency licenses and asset sizes before connecting. Deploy only after explicit approval. Roll back to last passing commit if release fails.

## Stage 01 implementation

src/core owns the typed catalog, hash route resolution and Zustand preference store. src/locales holds the interface dictionary and experiment descriptions. An Uzbek dictionary can implement the English message shape. Unavailable translations fall back to English. The three page components share the same layout, navigation, icons and CSS tokens. A versioned localStorage key stores the compact-list preference. Future IndexedDB experiment records have a separate lifetime. The static dashboard illustration represents a dual in-line package. Original raster artwork, system fonts and locally bundled modules allow the production application to run without external runtime requests.
