/** Pure placement and movement rules, independent of rendering. */
import { benchObject, benchObjects, type ObjectId } from "./objects";

export interface Point {
  x: number;
  z: number;
}
export type Positions = Record<ObjectId, Point>;
export interface Box {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

/** Movable area. The rear limit keeps objects out from under the shelf. */
export const BENCH_AREA: Box = {
  minX: -1.38,
  maxX: 1.38,
  minZ: -0.27,
  maxZ: 0.5,
};
const GAP = 0.005;
const MAT: Box = { minX: -0.875, maxX: 0.875, minZ: -0.305, maxZ: 0.305 };

export const homePositions = (): Positions =>
  Object.fromEntries(
    benchObjects.map((object) => [object.id, { ...object.home }]),
  ) as Positions;

export function footprint(id: ObjectId, at: Point): Box {
  const [width, , depth] = benchObject(id).size;
  return {
    minX: at.x - width / 2,
    maxX: at.x + width / 2,
    minZ: at.z - depth / 2,
    maxZ: at.z + depth / 2,
  };
}

const intersects = (a: Box, b: Box, gap = 0) =>
  a.minX < b.maxX + gap &&
  a.maxX > b.minX - gap &&
  a.minZ < b.maxZ + gap &&
  a.maxZ > b.minZ - gap;

/** Height of the surface below an object: the bench mat or the bare top. */
export const surfaceHeight = (id: ObjectId, at: Point) =>
  intersects(footprint(id, at), MAT) ? 0.933 : 0.9225;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
const round = (value: number) => Math.round(value * 1e4) / 1e4;

export function clampToBench(id: ObjectId, at: Point): Point {
  const [width, , depth] = benchObject(id).size;
  return {
    x: round(
      clamp(at.x, BENCH_AREA.minX + width / 2, BENCH_AREA.maxX - width / 2),
    ),
    z: round(
      clamp(at.z, BENCH_AREA.minZ + depth / 2, BENCH_AREA.maxZ - depth / 2),
    ),
  };
}

function free(id: ObjectId, at: Point, positions: Positions) {
  const own = footprint(id, at);
  return benchObjects.every(
    (other) =>
      other.id === id ||
      !intersects(own, footprint(other.id, positions[other.id]), GAP),
  );
}

/**
 * Where an object ends up when asked to move to `target`. Objects stay on the
 * bench and never overlap; a blocked move slides along the free axis.
 */
export function resolveMove(
  id: ObjectId,
  target: Point,
  positions: Positions,
): Point {
  const from = positions[id];
  const to = clampToBench(id, target);
  const options = [to, { x: to.x, z: from.z }, { x: from.x, z: to.z }];
  return options.find((option) => free(id, option, positions)) ?? from;
}

/* First-person walking. */
export const WALK = { eye: 1.6, radius: 0.2, speed: 1.2 };
export const ROOM: Box = { minX: -3.49, maxX: 3.5, minZ: -2.74, maxZ: 3.5 };
export const OBSTACLES: Box[] = [
  { minX: -1.43, maxX: 1.43, minZ: -0.58, maxZ: 0.52 }, // bench and shelf
  { minX: 0.06, maxX: 0.62, minZ: 0.75, maxZ: 1.31 }, // stool
  { minX: -2.62, maxX: 2.67, minZ: -2.74, maxZ: -1.84 }, // rear cabinets
];

export function canStand({ x, z }: Point) {
  const r = WALK.radius;
  const body = { minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r };
  return (
    body.minX >= ROOM.minX &&
    body.maxX <= ROOM.maxX &&
    body.minZ >= ROOM.minZ &&
    body.maxZ <= ROOM.maxZ &&
    OBSTACLES.every((obstacle) => !intersects(body, obstacle))
  );
}

/** Moves in short sub-steps so large deltas cannot pass through obstacles. */
export function walkStep(from: Point, dx: number, dz: number): Point {
  const steps = Math.max(
    1,
    Math.ceil(Math.max(Math.abs(dx), Math.abs(dz)) / 0.04),
  );
  let at = from;
  for (let i = 0; i < steps; i++) {
    const alongX = { x: at.x + dx / steps, z: at.z };
    if (canStand(alongX)) at = alongX;
    const alongZ = { x: at.x, z: at.z + dz / steps };
    if (canStand(alongZ)) at = alongZ;
  }
  return at;
}
