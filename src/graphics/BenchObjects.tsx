import { useThree, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import {
  BoxGeometry,
  Plane,
  Raycaster,
  Vector2,
  Vector3,
} from "three";
import { surfaceHeight } from "../bench/geometry";
import {
  benchObjects,
  type BenchObject,
  type Terminal,
} from "../bench/objects";
import { useBench, type Target } from "../bench/store";

/** Decorative lines must not catch the pointer. */
const ignore = () => {};
const same = (a: Target | null, b: Target) =>
  a?.object === b.object && a?.terminal === b.terminal;

function pointerHandlers(target: Target) {
  return {
    onPointerOver: (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      if (!document.pointerLockElement) useBench.getState().hover(target);
    },
    onPointerOut: () => {
      const { hovered, hover } = useBench.getState();
      if (same(hovered, target)) hover(null);
    },
  };
}

function Outline({ size, color }: { size: BenchObject["size"]; color: string }) {
  const [w, h, d] = size;
  return (
    <lineSegments position={[0, h / 2, 0]} raycast={ignore}>
      <edgesGeometry
        args={[new BoxGeometry(w + 0.012, h + 0.012, d + 0.012)]}
      />
      <lineBasicMaterial color={color} />
    </lineSegments>
  );
}

function Jack({ object, terminal }: { object: BenchObject; terminal: Terminal }) {
  const target = { object: object.id, terminal: terminal.id };
  const selected = useBench((s) => same(s.selected, target));
  const hovered = useBench((s) => same(s.hovered, target));
  return (
    <group
      position={terminal.at}
      userData={{ pick: target }}
      onPointerDown={(event) => {
        if (event.button !== 0 || document.pointerLockElement) return;
        event.stopPropagation();
        useBench.getState().select(target);
      }}
      {...pointerHandlers(target)}
    >
      <mesh rotation-x={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.011, 0.012, 0.026, 20]} />
        <meshStandardMaterial
          color={terminal.color}
          metalness={0.35}
          roughness={0.4}
        />
      </mesh>
      {/* Larger invisible hit area around the small connector. */}
      <mesh visible={false}>
        <sphereGeometry args={[0.018, 12, 8]} />
      </mesh>
      {(selected || hovered) && (
        <mesh position-z={0.006} raycast={ignore}>
          <torusGeometry args={[0.018, selected ? 0.0035 : 0.0018, 8, 28]} />
          <meshBasicMaterial color={selected ? "#2563eb" : "#06b6d4"} />
        </mesh>
      )}
    </group>
  );
}

function Item({
  object,
  onGrab,
}: {
  object: BenchObject;
  onGrab: (object: BenchObject, event: ThreeEvent<PointerEvent>) => void;
}) {
  const target = { object: object.id };
  const at = useBench((s) => s.positions[object.id]);
  const selected = useBench((s) => s.selected?.object === object.id);
  const hovered = useBench((s) => s.hovered?.object === object.id);
  const [w, h, d] = object.size;
  const screen = object.screen;
  return (
    <group
      position={[at.x, surfaceHeight(object.id, at), at.z]}
      userData={{ pick: target }}
      onPointerDown={(event) => onGrab(object, event)}
      {...pointerHandlers(target)}
    >
      <mesh position-y={h / 2} castShadow receiveShadow>
        <boxGeometry args={object.size} />
        <meshStandardMaterial color={object.color} roughness={0.65} />
      </mesh>
      {screen?.on === "front" && (
        <mesh position={[screen.at[0], screen.at[1], d / 2 + 0.001]}>
          <planeGeometry args={screen.size} />
          <meshStandardMaterial color="#31454f" roughness={0.3} />
        </mesh>
      )}
      {screen?.on === "top" && (
        <mesh
          position={[screen.at[0], h + 0.001, screen.at[1]]}
          rotation-x={-Math.PI / 2}
        >
          <planeGeometry args={screen.size} />
          <meshStandardMaterial color="#9fb0a2" roughness={0.3} />
        </mesh>
      )}
      {object.id === "breadboard" &&
        [-0.03, 0, 0.03].map((z) => (
          <mesh key={z} position={[0, h + 0.001, z]}>
            <boxGeometry args={[w - 0.02, 0.001, z ? 0.012 : 0.004]} />
            <meshStandardMaterial color="#a9aca6" />
          </mesh>
        ))}
      {object.terminals.map((terminal) => (
        <Jack key={terminal.id} object={object} terminal={terminal} />
      ))}
      {(selected || hovered) && (
        <Outline size={object.size} color={selected ? "#2563eb" : "#06b6d4"} />
      )}
    </group>
  );
}

export function BenchObjects() {
  const get = useThree((state) => state.get);
  const grab = useRef<{
    pointer: number;
    start: Vector2;
    plane: Plane;
    offset: Vector2;
    moving: boolean;
  } | null>(null);

  useEffect(() => {
    const ray = new Raycaster();
    const hit = new Vector3();
    const move = (event: PointerEvent) => {
      const state = useBench.getState();
      const current = grab.current;
      if (!current || !state.drag || event.pointerId !== current.pointer) return;
      // Ignore the small jitter of an ordinary click.
      current.moving ||=
        current.start.distanceTo(new Vector2(event.clientX, event.clientY)) > 4;
      if (!current.moving) return;
      const { camera, gl } = get();
      const rect = gl.domElement.getBoundingClientRect();
      ray.setFromCamera(
        new Vector2(
          ((event.clientX - rect.left) / rect.width) * 2 - 1,
          1 - ((event.clientY - rect.top) / rect.height) * 2,
        ),
        camera,
      );
      if (ray.ray.intersectPlane(current.plane, hit))
        state.move(state.drag.id, {
          x: hit.x + current.offset.x,
          z: hit.z + current.offset.y,
        });
    };
    const end = () => {
      grab.current = null;
      useBench.getState().endDrag();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    window.addEventListener("blur", end);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      window.removeEventListener("blur", end);
    };
  }, [get]);

  const onGrab = (object: BenchObject, event: ThreeEvent<PointerEvent>) => {
    if (event.button !== 0 || document.pointerLockElement) return;
    event.stopPropagation();
    const state = useBench.getState();
    state.select({ object: object.id });
    const at = state.positions[object.id];
    grab.current = {
      pointer: event.pointerId,
      start: new Vector2(event.clientX, event.clientY),
      // Drag on the horizontal plane through the grabbed point.
      plane: new Plane(new Vector3(0, 1, 0), -event.point.y),
      offset: new Vector2(at.x - event.point.x, at.z - event.point.z),
      moving: false,
    };
    state.startDrag(object.id);
  };

  return (
    <group>
      {benchObjects.map((object) => (
        <Item key={object.id} object={object} onGrab={onGrab} />
      ))}
    </group>
  );
}
