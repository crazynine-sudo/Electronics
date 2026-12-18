import { useFrame, useThree } from "@react-three/fiber";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type Ref,
  type RefObject,
} from "react";
import {
  MOUSE,
  Mesh,
  OrthographicCamera,
  PerspectiveCamera,
  Raycaster,
  Spherical,
  Vector2,
  Vector3,
  type Object3D,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { surfaceHeight, walkStep, WALK } from "../bench/geometry";
import { benchObject } from "../bench/objects";
import { useBench, type Target } from "../bench/store";

export type CameraMode = "orbit" | "top" | "walk";

export interface RigHandle {
  reset: () => void;
  focus: () => void;
  /** Returns true when the key was used by the camera. */
  press: (code: string, shift: boolean) => boolean;
  release: (code: string) => void;
  releaseAll: () => void;
}

const HOME = {
  orbit: { position: [0.95, 1.85, 1.75], target: [0, 1, 0] },
  top: { x: 0, z: 0.05, factor: 1 },
  walk: { x: -0.45, z: 2.3, yaw: 0, pitch: -0.25 },
} as const;
const TOP_Y = 0.93;
const MAX_PITCH = 1.35;
const WALK_KEYS = [
  "KeyW",
  "KeyA",
  "KeyS",
  "KeyD",
  "ArrowUp",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
];
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
/** Pixels per metre that fit the bench into an orthographic view. */
const topZoom = (width: number, height: number) =>
  Math.min(width / 3.2, height / 1.3);

export function CameraRig({
  ref,
  mode,
  lockElement,
}: {
  ref: Ref<RigHandle>;
  mode: CameraMode;
  lockElement: RefObject<HTMLDivElement | null>;
}) {
  const set = useThree((state) => state.set);
  const get = useThree((state) => state.get);
  const gl = useThree((state) => state.gl);
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);
  // Created on first use inside effects and handlers, never during render.
  const cameraRef = useRef<{
    perspective: PerspectiveCamera;
    ortho: OrthographicCamera;
  }>(null);
  const getCameras = useCallback(
    () =>
      (cameraRef.current ??= {
        perspective: new PerspectiveCamera(40, 1, 0.05, 35),
        ortho: new OrthographicCamera(-1, 1, 1, -1, 0.1, 20),
      }),
    [],
  );
  const controls = useRef<OrbitControls>(null);
  const held = useRef(new Set<string>());
  const orbitPose = useRef({
    position: new Vector3(...HOME.orbit.position),
    target: new Vector3(...HOME.orbit.target),
  });
  const topPose = useRef<{ x: number; z: number; factor: number }>({
    ...HOME.top,
  });
  const walkPose = useRef<{
    x: number;
    z: number;
    yaw: number;
    pitch: number;
  }>({ ...HOME.walk });
  const viewSize = useRef(size);

  const applyWalk = useCallback(() => {
    const camera = getCameras().perspective;
    const pose = walkPose.current;
    camera.position.set(pose.x, WALK.eye, pose.z);
    camera.rotation.set(pose.pitch, pose.yaw, 0, "YXZ");
    camera.updateMatrixWorld();
    invalidate();
  }, [getCameras, invalidate]);

  /** Puts the active camera into the stored pose for the current mode. */
  const applyPose = useCallback(() => {
    if (mode === "walk") return applyWalk();
    const orbit = controls.current;
    if (!orbit) return;
    const cameras = getCameras();
    if (mode === "orbit") {
      cameras.perspective.position.copy(orbitPose.current.position);
      orbit.target.copy(orbitPose.current.target);
    } else {
      const { x, z, factor } = topPose.current;
      const { width, height } = viewSize.current;
      cameras.ortho.position.set(x, 5, z);
      cameras.ortho.zoom = topZoom(width, height) * factor;
      cameras.ortho.updateProjectionMatrix();
      orbit.target.set(x, TOP_Y, z);
    }
    orbit.update();
    invalidate();
  }, [mode, getCameras, applyWalk, invalidate]);

  useLayoutEffect(() => {
    const cameras = getCameras();
    const savedOrbit = orbitPose.current;
    const camera = mode === "top" ? cameras.ortho : cameras.perspective;
    set({ camera });
    held.current.clear();
    if (mode === "walk") {
      applyWalk();
      return;
    }
    // The up vector must be set before the controls read it.
    camera.up.set(0, mode === "top" ? 0 : 1, mode === "top" ? -1 : 0);
    const orbit = new OrbitControls(camera, gl.domElement);
    controls.current = orbit;
    orbit.enableDamping = false;
    orbit.screenSpacePanning = true;
    // Left button stays free for selection and dragging objects.
    orbit.mouseButtons = {
      LEFT: null,
      MIDDLE: MOUSE.PAN,
      RIGHT: mode === "top" ? MOUSE.PAN : MOUSE.ROTATE,
    };
    if (mode === "top") {
      const base = topZoom(viewSize.current.width, viewSize.current.height);
      orbit.enableRotate = false;
      orbit.minZoom = base * 0.6;
      orbit.maxZoom = base * 5;
    } else {
      orbit.minDistance = 0.6;
      orbit.maxDistance = 6;
      orbit.maxPolarAngle = Math.PI * 0.47;
    }
    const constrain = () => {
      const { target } = orbit;
      const limited = target
        .clone()
        .set(
          clamp(target.x, -1.8, 1.8),
          clamp(target.y, mode === "top" ? TOP_Y : 0.6, 1.8),
          clamp(target.z, -1, 1.2),
        );
      const shift = limited.clone().sub(target);
      target.copy(limited);
      camera.position.add(shift);
      if (mode === "orbit") {
        // Stay inside the rear and left walls.
        camera.position.x = Math.max(camera.position.x, -3.4);
        camera.position.z = Math.max(camera.position.z, -2.55);
        camera.lookAt(target);
      }
      invalidate();
    };
    orbit.addEventListener("change", constrain);
    applyPose();
    const unsubscribe = useBench.subscribe((state) => {
      orbit.enabled = !state.drag;
    });
    return () => {
      if (mode === "orbit") {
        savedOrbit.position.copy(camera.position);
        savedOrbit.target.copy(orbit.target);
      } else {
        const { width, height } = viewSize.current;
        topPose.current = {
          x: orbit.target.x,
          z: orbit.target.z,
          factor: cameras.ortho.zoom / topZoom(width, height),
        };
      }
      unsubscribe();
      orbit.removeEventListener("change", constrain);
      orbit.dispose();
      controls.current = null;
    };
  }, [mode, getCameras, set, gl, applyPose, applyWalk, invalidate]);

  // Keep the framing when the canvas is resized, for example in fullscreen.
  useLayoutEffect(() => {
    const previous = viewSize.current;
    viewSize.current = size;
    const { perspective, ortho } = getCameras();
    perspective.aspect = size.width / size.height;
    perspective.updateProjectionMatrix();
    const factor = ortho.zoom / topZoom(previous.width, previous.height);
    Object.assign(ortho, {
      left: -size.width / 2,
      right: size.width / 2,
      top: size.height / 2,
      bottom: -size.height / 2,
    });
    if (get().camera === ortho) {
      const base = topZoom(size.width, size.height);
      ortho.zoom = base * factor;
      if (controls.current) {
        controls.current.minZoom = base * 0.6;
        controls.current.maxZoom = base * 5;
      }
    }
    ortho.updateProjectionMatrix();
    invalidate();
  }, [size, getCameras, get, invalidate]);

  const walkBy = useCallback(
    (seconds: number) => {
      const keys = held.current;
      const axis = (plus: string, minus: string) =>
        Number(keys.has(plus)) - Number(keys.has(minus));
      const forward = axis("KeyW", "KeyS");
      const side = axis("KeyD", "KeyA");
      const pose = walkPose.current;
      pose.yaw += axis("ArrowLeft", "ArrowRight") * seconds * 1.5;
      pose.pitch = clamp(
        pose.pitch + axis("ArrowUp", "ArrowDown") * seconds,
        -MAX_PITCH,
        MAX_PITCH,
      );
      if (forward || side) {
        const distance = (WALK.speed * seconds) / Math.hypot(forward, side);
        const sin = Math.sin(pose.yaw);
        const cos = Math.cos(pose.yaw);
        Object.assign(
          pose,
          walkStep(
            pose,
            (-sin * forward + cos * side) * distance,
            (-cos * forward - sin * side) * distance,
          ),
        );
      }
      applyWalk();
    },
    [applyWalk],
  );

  useFrame((_, delta) => {
    if (mode === "walk" && held.current.size) walkBy(Math.min(delta, 0.05));
  });

  // Mouse look and centre-of-view picking while the pointer is locked.
  useEffect(() => {
    if (mode !== "walk") return;
    const element = lockElement.current;
    const locked = () => element && document.pointerLockElement === element;
    const look = (event: MouseEvent) => {
      if (!locked()) return;
      // Chromium can report one huge jump when the lock starts; ignore it.
      if (Math.abs(event.movementX) > 250 || Math.abs(event.movementY) > 250)
        return;
      const pose = walkPose.current;
      pose.yaw -= event.movementX * 0.0022;
      pose.pitch = clamp(
        pose.pitch - event.movementY * 0.0022,
        -MAX_PITCH,
        MAX_PITCH,
      );
      applyWalk();
    };
    const pick = (event: MouseEvent) => {
      if (!locked() || event.button !== 0) return;
      const ray = new Raycaster();
      ray.setFromCamera(new Vector2(0, 0), getCameras().perspective);
      const hit = ray
        .intersectObjects(get().scene.children, true)
        .find((item) => item.object instanceof Mesh);
      let node: Object3D | null = hit?.object ?? null;
      while (node && !node.userData.pick) node = node.parent;
      useBench
        .getState()
        .select((node?.userData.pick as Target | undefined) ?? null);
    };
    document.addEventListener("mousemove", look);
    document.addEventListener("mousedown", pick);
    return () => {
      document.removeEventListener("mousemove", look);
      document.removeEventListener("mousedown", pick);
    };
  }, [mode, lockElement, applyWalk, getCameras, get]);

  useImperativeHandle(ref, () => {
    const orbitBy = (code: string, shift: boolean) => {
      const orbit = controls.current;
      if (!orbit) return false;
      const camera = orbit.object as PerspectiveCamera | OrthographicCamera;
      const x = Number(code === "ArrowRight") - Number(code === "ArrowLeft");
      const y = Number(code === "ArrowUp") - Number(code === "ArrowDown");
      const zoomIn = code === "Equal" || code === "NumpadAdd";
      const zoomOut = code === "Minus" || code === "NumpadSubtract";
      if (!x && !y && !zoomIn && !zoomOut) return false;
      if (zoomIn || zoomOut) {
        const factor = zoomIn ? 1.15 : 1 / 1.15;
        if (mode === "top") {
          camera.zoom = clamp(
            camera.zoom * factor,
            orbit.minZoom,
            orbit.maxZoom,
          );
          camera.updateProjectionMatrix();
        } else {
          const offset = camera.position.clone().sub(orbit.target);
          offset.setLength(
            clamp(
              offset.length() / factor,
              orbit.minDistance,
              orbit.maxDistance,
            ),
          );
          camera.position.copy(orbit.target).add(offset);
        }
      } else if (mode === "top" || shift) {
        camera.updateMatrixWorld();
        const step = new Vector3()
          .setFromMatrixColumn(camera.matrixWorld, 0)
          .multiplyScalar(x * 0.1)
          .addScaledVector(
            new Vector3().setFromMatrixColumn(camera.matrixWorld, 1),
            y * 0.1,
          );
        camera.position.add(step);
        orbit.target.add(step);
      } else {
        const offset = camera.position.clone().sub(orbit.target);
        const sphere = new Spherical().setFromVector3(offset);
        sphere.theta += x * 0.12;
        sphere.phi = clamp(sphere.phi - y * 0.08, 0.05, orbit.maxPolarAngle);
        camera.position
          .copy(orbit.target)
          .add(offset.setFromSpherical(sphere));
      }
      orbit.update();
      // update() only reports larger movements; always redraw after a key.
      orbit.dispatchEvent({ type: "change" });
      return true;
    };
    return {
      reset: () => {
        orbitPose.current.position.set(...HOME.orbit.position);
        orbitPose.current.target.set(...HOME.orbit.target);
        topPose.current = { ...HOME.top };
        walkPose.current = { ...HOME.walk };
        held.current.clear();
        applyPose();
      },
      focus: () => {
        const { selected, positions } = useBench.getState();
        if (!selected) return;
        const at = positions[selected.object];
        const height = benchObject(selected.object).size[1];
        const centre = new Vector3(
          at.x,
          surfaceHeight(selected.object, at) + height / 2,
          at.z,
        );
        if (mode === "orbit") {
          orbitPose.current.target.copy(centre);
          orbitPose.current.position
            .copy(centre)
            .add(new Vector3(0.22, 0.34, 0.66));
        } else if (mode === "top") {
          topPose.current = { x: at.x, z: at.z, factor: 3 };
        } else {
          const pose = walkPose.current;
          const dx = centre.x - pose.x;
          const dz = centre.z - pose.z;
          pose.yaw = Math.atan2(-dx, -dz);
          pose.pitch = clamp(
            Math.atan2(centre.y - WALK.eye, Math.hypot(dx, dz)),
            -MAX_PITCH,
            MAX_PITCH,
          );
        }
        applyPose();
      },
      press: (code, shift) => {
        if (mode !== "walk") return orbitBy(code, shift);
        if (!WALK_KEYS.includes(code)) return false;
        if (!held.current.has(code)) {
          held.current.add(code);
          walkBy(1 / 30); // a short tap still moves
        }
        return true;
      },
      release: (code) => {
        held.current.delete(code);
      },
      releaseAll: () => held.current.clear(),
    };
  }, [mode, applyPose, walkBy]);

  return null;
}
