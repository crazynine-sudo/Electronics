import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useState, Component, type ReactNode } from "react";
import type { OrbitControls as Orbit } from "three-stdlib";
import { Room } from "./Room";
const fallback = (
  <p role="status">
    WebGL 2 is unavailable. The experiment catalog is available below.
  </p>
);
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? fallback : this.props.children;
  }
}
function available() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}
export default function Viewport() {
  const [supported] = useState(available),
    [lost, setLost] = useState(false);
  const controls = useRef<Orbit>(null);
  if (!supported || lost) return fallback;
  return (
    <Boundary>
      <div className="scene">
        <Canvas
          shadows
          frameloop="demand"
          dpr={[1, 1.5]}
          camera={{
            position: [3.35, 2.28, 3.75],
            fov: 40,
            near: 0.05,
            far: 35,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener(
              "webglcontextlost",
              () => setLost(true),
              { once: true },
            );
            gl.domElement.setAttribute(
              "aria-label",
              "Daylight electronics workbench",
            );
          }}
        >
          <Room />
          <OrbitControls
            ref={controls}
            target={[0, 1, 0]}
            minDistance={1.4}
            maxDistance={6}
            maxPolarAngle={Math.PI * 0.47}
            enableDamping={false}
          />
        </Canvas>
      </div>
      <div className="scene-tools">
        <span>Drag to orbit · Scroll to zoom · Right-drag to pan</span>
        <button
          onClick={() => {
            const orbit = controls.current;
            if (orbit) {
              orbit.object.position.set(3.35, 2.28, 3.75);
              orbit.target.set(0, 1, 0);
              orbit.update();
            }
          }}
        >
          Reset camera
        </button>
      </div>
    </Boundary>
  );
}
