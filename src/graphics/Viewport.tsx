import { Canvas } from "@react-three/fiber";
import {
  Component,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { qualities, qualityPresets, type Quality } from "../bench/quality";
import { useBench } from "../bench/store";
import { BenchPanel } from "../components/BenchPanel";
import { useSettings } from "../core/settings";
import { t } from "../locales";
import { BenchObjects } from "./BenchObjects";
import { CameraRig, type CameraMode, type RigHandle } from "./CameraRig";
import { PerformanceProbe } from "./PerformanceProbe";
import { Room } from "./Room";

const modes: CameraMode[] = ["orbit", "top", "walk"];
const fallback = <p role="status">{t.bench.unavailable}</p>;

/** A render error ends in the same recoverable state as a lost context. */
class Boundary extends Component<
  { children: ReactNode; onFail: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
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

function SceneLabel() {
  const target = useBench((s) => s.hovered ?? s.selected);
  if (!target) return null;
  return (
    <div className="scene-label" aria-hidden="true">
      {t.bench.objects[target.object]}
      {target.terminal && ` › ${t.bench.terminals[target.terminal]}`}
    </div>
  );
}

function Workbench({ onLost }: { onLost: () => void }) {
  const text = t.bench;
  const [mode, setMode] = useState<CameraMode>("orbit");
  const [locked, setLocked] = useState(false);
  const [notice, setNotice] = useState("");
  const [measuring, setMeasuring] = useState(false);
  const [report, setReport] = useState("");
  const quality = useSettings((s) => s.quality);
  const setQuality = useSettings((s) => s.setQuality);
  const hasSelection = useBench((s) => s.selected !== null);
  const hovering = useBench((s) => s.hovered !== null);
  const dragging = useBench((s) => s.drag !== null);
  const root = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const rig = useRef<RigHandle>(null);
  const preset = qualityPresets[quality];

  useEffect(() => {
    const element = scene.current;
    const release = () => rig.current?.releaseAll();
    const keyUp = (event: globalThis.KeyboardEvent) =>
      rig.current?.release(event.code);
    const lockChange = () => {
      release();
      setLocked(document.pointerLockElement === element);
    };
    window.addEventListener("keyup", keyUp);
    window.addEventListener("blur", release);
    document.addEventListener("pointerlockchange", lockChange);
    return () => {
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", release);
      document.removeEventListener("pointerlockchange", lockChange);
      if (document.pointerLockElement === element) document.exitPointerLock();
      useBench.getState().reset();
    };
  }, []);

  function changeMode(next: CameraMode) {
    if (document.pointerLockElement) document.exitPointerLock();
    useBench.getState().hover(null);
    setNotice("");
    setMode(next);
  }

  function toggleFullscreen() {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : root.current?.requestFullscreen();
    request?.catch(() => setNotice(text.fullscreenFailed));
  }

  async function mouseLook() {
    setNotice("");
    scene.current?.focus();
    try {
      await scene.current?.requestPointerLock();
    } catch {
      setNotice(text.mouseLookFailed);
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    if ((event.target as Element).closest("input, select, textarea")) return;
    const { code, repeat } = event;
    if (code === "Escape") {
      const bench = useBench.getState();
      if (bench.drag) bench.cancelDrag();
      else if (document.pointerLockElement) document.exitPointerLock();
      else if (mode === "walk") changeMode("orbit");
      else bench.select(null);
    } else if (code === "KeyR") {
      if (!repeat) rig.current?.reset();
    } else if (code === "KeyF") {
      if (!repeat) toggleFullscreen();
    } else if (
      event.target !== scene.current ||
      !rig.current?.press(code, event.shiftKey)
    ) {
      return;
    }
    event.preventDefault();
  }

  return (
    <div className="bench" ref={root} onKeyDown={onKeyDown}>
      <div className="bench-bar">
        <div role="group" aria-label={text.cameraMode} className="chips">
          {modes.map((item) => (
            <button
              key={item}
              className="toggle"
              aria-pressed={mode === item}
              onClick={() => changeMode(item)}
            >
              {text.modes[item]}
            </button>
          ))}
        </div>
        <div className="chips">
          <button className="toggle" onClick={() => rig.current?.reset()}>
            {text.reset}
          </button>
          <button
            className="toggle"
            disabled={!hasSelection}
            onClick={() => rig.current?.focus()}
          >
            {text.focus}
          </button>
          {mode === "walk" && (
            <button className="toggle" onClick={mouseLook}>
              {text.mouseLook}
            </button>
          )}
          {document.fullscreenEnabled && (
            <button className="toggle" onClick={toggleFullscreen}>
              {text.fullscreen}
            </button>
          )}
          <label>
            {text.quality}{" "}
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value as Quality)}
            >
              {qualities.map((item) => (
                <option key={item} value={item}>
                  {text.qualities[item]}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className="bench-main">
        <div
          ref={scene}
          className="scene"
          role="application"
          tabIndex={0}
          aria-label={text.scene}
          aria-describedby="bench-hint"
          data-mode={mode}
          style={{
            cursor: dragging ? "grabbing" : hovering ? "pointer" : "default",
          }}
          onPointerDownCapture={() =>
            scene.current?.focus({ preventScroll: true })
          }
          // Stops the browser's middle-button autoscroll and context menu.
          onMouseDown={(e) => e.button === 1 && e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          onBlur={() => rig.current?.releaseAll()}
        >
          <Canvas
            shadows={preset.shadows ? "percentage" : false}
            frameloop="demand"
            dpr={preset.dpr}
            onPointerMissed={(event) => {
              if (
                event.type === "click" &&
                event.button === 0 &&
                !document.pointerLockElement
              )
                useBench.getState().select(null);
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener("webglcontextlost", onLost, {
                once: true,
              });
            }}
          >
            <CameraRig ref={rig} mode={mode} lockElement={scene} />
            <Room shadows={preset.shadows} shadowMap={preset.shadowMap} />
            <BenchObjects />
            <PerformanceProbe
              active={measuring}
              quality={quality}
              onDone={(result) => {
                setReport(result);
                setMeasuring(false);
              }}
            />
          </Canvas>
          <SceneLabel />
          {locked && <div className="crosshair" aria-hidden="true" />}
        </div>
        <BenchPanel />
      </div>
      <p id="bench-hint" className="bench-note">
        {text.hints[mode]}
      </p>
      <p role="status" className="bench-note">
        {locked ? text.mouseLookActive : notice}
      </p>
      <div className="bench-more">
        <details>
          <summary>{text.help}</summary>
          <dl>
            {text.helpRows.map(([key, action]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{action}</dd>
              </div>
            ))}
          </dl>
          <p>{text.helpNote}</p>
        </details>
        <details>
          <summary>{text.perf}</summary>
          <p>{text.perfNote}</p>
          <button
            disabled={measuring}
            onClick={() => {
              setReport("");
              setMeasuring(true);
            }}
          >
            {measuring ? text.perfRunning : text.perfRun}
          </button>
          {report && <pre data-testid="performance">{report}</pre>}
        </details>
      </div>
    </div>
  );
}

export default function Viewport() {
  const [supported] = useState(available);
  const [lost, setLost] = useState(false);
  if (!supported) return fallback;
  if (lost)
    return (
      <div className="bench-note">
        <p role="status">{t.bench.lost}</p>
        <button onClick={() => setLost(false)}>{t.bench.retry}</button>
      </div>
    );
  return (
    <Boundary onFail={() => setLost(true)}>
      <Workbench onLost={() => setLost(true)} />
    </Boundary>
  );
}
