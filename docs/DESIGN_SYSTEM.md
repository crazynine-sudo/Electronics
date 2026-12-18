# Desktop UI and 3D design

## Visual direction
Semi-realistic engineering workbench: readable instruments, neutral materials, restrained lighting and accurate terminal labels. Avoid unnecessary game decoration. Approved light palette uses #F4F7FC background, #FFFFFF surfaces, #2563EB primary, #06B6D4 cyan, #10B981 emerald, #F59E0B amber, #8B5CF6 violet, #172033 primary text, #52647A secondary text, #D6E0EC borders and #DC2626 errors. Use deeper accent shades for text on tinted surfaces. Maintain at least 3:1 contrast for essential graphical controls and focus indicators where applicable. Use color plus labels/icons, never color alone. System sans-serif or locally bundled licensed font; monospace for numerical readings. Spacing multiples of 4 px.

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

## Stage 02-A viewport

Each lab offers an on-demand daylight room with a meter-scale workbench. Drag to orbit, right-drag to pan, scroll to zoom and use Reset camera to restore the initial view. Close viewport releases the scene. WebGL 2 availability is checked on opening. Camera and rendering state belong to the graphics module. Stage 02-B interaction is described below.

## Stage 02-B interaction

Camera modes are Orbit, Top view (orthographic) and First person. Each keeps its own pose when you switch; Reset camera restores all three. Gesture ownership: the left button selects and drags objects, the right button orbits (pans in top view), the middle button or Shift+right pans, the wheel zooms. The camera is disabled while an object is dragged. Esc cancels a drag and restores the object's start position; it then leaves pointer lock, then first person, then clears the selection. Keyboard on the focused view: arrows orbit, pan in top view or look in first person, Shift+arrows pan in orbit, + and − zoom, W A S D walk, R resets the camera, F toggles fullscreen. Shortcuts are ignored while typing in a field and when Ctrl, Alt or Meta is held.

First person walks on bounded floor space with circular collision against the bench, stool, rear cabinets and walls. Mouse look is optional and starts only from the Start mouse look button. Esc, focus loss, mode change and closing the viewport release it. A pick under the crosshair selects the object.

Bench objects (placeholder boxes until Stage 02-C) have stable object IDs and terminal IDs such as `supply.positive`, listed in `src/bench/objects.ts`. They can be dragged on the bench top or moved in 5 cm steps from the Bench objects panel, which also selects every object and terminal by keyboard. Objects stay on the bench and cannot overlap. Selection and placement live in a Zustand store; camera state lives in the viewport; neither affects electrical state. Instrument screens are blank and no reading is shown.

Graphics quality presets (Low, Medium, High) change pixel ratio, shadows and shadow-map size, and persist locally. The Performance check measures frame intervals on the user's own device. Closing the viewport removes the canvas and resets selection and layout.
