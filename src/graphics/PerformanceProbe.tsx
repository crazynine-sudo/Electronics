import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import { frameStats } from "../bench/stats";

const DURATION = 3000;

/** Renders continuously while active and reports measured frame intervals. */
export function PerformanceProbe({
  active,
  quality,
  onDone,
}: {
  active: boolean;
  quality: string;
  onDone: (report: string) => void;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const sample = useRef({ start: 0, last: 0, intervals: [] as number[] });
  useEffect(() => {
    sample.current = { start: 0, last: 0, intervals: [] };
    if (active) invalidate();
  }, [active, invalidate]);
  useFrame(({ gl }) => {
    if (!active) return;
    const now = performance.now();
    const data = sample.current;
    if (data.start) data.intervals.push(now - data.last);
    else data.start = now;
    data.last = now;
    const stats = now - data.start >= DURATION && frameStats(data.intervals);
    if (!stats) return invalidate();
    const context = gl.getContext();
    const debug = context.getExtension("WEBGL_debug_renderer_info");
    const memory = (performance as { memory?: { usedJSHeapSize: number } })
      .memory;
    const canvas = gl.domElement;
    onDone(
      [
        `Frames: ${stats.frames} in ${(DURATION / 1000).toFixed(0)} s (${stats.fps.toFixed(1)} FPS average)`,
        `Frame time ms: median ${stats.median.toFixed(1)}, p95 ${stats.p95.toFixed(1)}, worst ${stats.worst.toFixed(1)}`,
        `Draw calls: ${gl.info.render.calls}, triangles: ${gl.info.render.triangles}`,
        `Geometries: ${gl.info.memory.geometries}, textures: ${gl.info.memory.textures}`,
        `JS heap: ${memory ? (memory.usedJSHeapSize / 1048576).toFixed(1) + " MiB" : "not reported"}`,
        `Canvas: ${canvas.width}×${canvas.height}, pixel ratio ${gl.getPixelRatio()}, quality ${quality}`,
        `GPU: ${context.getParameter(debug ? debug.UNMASKED_RENDERER_WEBGL : context.RENDERER)}`,
        `Browser: ${navigator.userAgent}`,
      ].join("\n"),
    );
  });
  return null;
}
