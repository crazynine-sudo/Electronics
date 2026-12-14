# Desktop UI and 3D design

## Visual direction
Semi-realistic engineering workbench: readable instruments, neutral materials, restrained lighting and accurate terminal labels. Avoid unnecessary game decoration. Proposed palette (owner has not selected final colors): background #111722, surface #1B2431, border #354457, main text #EDF2F7, secondary #AAB8C8, accent #4CD4AD, warning #F2C66D, error #F07878. Maintain at least 3:1 contrast for essential graphical controls and focus indicators where applicable. Use color plus labels/icons, never color alone. System sans-serif or locally bundled licensed font; monospace for numerical readings. Spacing multiples of 4 px.

## Layout
Top bar: project, active lab, run/pause/reset, camera mode, settings. Left: lab guide and component library. Center: 3D viewport and optional schematic split view. Right: selected component properties and instrument controls. Bottom: collapsible live graphs and measurement table. Preserve viewport at 1366x768 with collapsible panels; target 1920x1080. Dashboard has five module cards with short descriptions and status. No fake readings on real screens before simulation starts.

## Interaction
Orbit mode default: right drag orbit (or configurable), middle drag pan, wheel zoom. Left click selects/interacts; drag selected component when allowed; terminal-to-terminal click for wires. First person: WASD, mouse look after explicit pointer-lock action, Esc exits; collision boundaries. Top view: orthographic overhead, pan/zoom, component selection. R resets camera, F toggles fullscreen when supported, shortcuts ignored while typing. Provide visible camera reset, focus instrument and help. No jump/physics-avatar requirement. Stop input when modal or pointer-lock exits. Avoid conflict between 3D knob rotation and camera.

## Models and graphics
Use meters for geometry, explicitly labeled illustrative scale in nano scenes. Consistent component orientation, identifiable terminal meshes and stable IDs; wires attach to logical terminals, not arbitrary meshes. Use procedural geometry and original/licensed GLB. Prefer PBR materials, restrained shadows, environment lighting; Low/Medium/High quality profiles. Optimize model meshes, textures, draw calls and device pixel ratio. Each model has license/source entry. Exploded views preserve labels and permit reset; atom and field illustrations are not quantitative unless backed by solver data.

## Scientific UI
Show units, reference direction, input/output labels, ranges and invalid states. Scope has CH1/CH2, V/div, time/div, trigger, cursor/measurement controls. Meter has mode dial and correct terminals, overload/errors with text. Charts have time/frequency axes and explicit units; distinguish raw simulation samples from display interpolation. For nanoscale scenes label model assumptions and approximation. Learning guides include objectives, steps, expected qualitative behavior and optional interpretation questions.

## Accessibility
Keyboard navigation and visible focus on HTML controls, readable contrast, tooltips with keyboard access, reduced-motion preference for transitions, alternate 2D controls for wiring and essential experiment actions. Do not rely on audio. Layout is desktop-first, mobile not supported in v1. Test performance and accessibility rather than claiming conformance without evidence.
