import { beforeEach, describe, expect, it } from "vitest";
import {
  BENCH_AREA,
  canStand,
  footprint,
  homePositions,
  resolveMove,
  surfaceHeight,
  walkStep,
} from "../src/bench/geometry";
import { benchObjects } from "../src/bench/objects";
import { frameStats } from "../src/bench/stats";
import { useBench } from "../src/bench/store";
import { t } from "../src/locales";

function overlapping(positions = homePositions()) {
  const boxes = benchObjects.map((o) => footprint(o.id, positions[o.id]));
  return boxes.some((a, i) =>
    boxes.some(
      (b, j) =>
        i < j &&
        a.minX < b.maxX &&
        a.maxX > b.minX &&
        a.minZ < b.maxZ &&
        a.maxZ > b.minZ,
    ),
  );
}

describe("bench inventory", () => {
  it("has unique, labelled, owner-prefixed terminal IDs", () => {
    const ids = benchObjects.flatMap((o) => o.terminals.map((x) => x.id));
    expect(new Set(ids).size).toBe(ids.length);
    for (const object of benchObjects) {
      expect(t.bench.objects[object.id]).toBeTruthy();
      for (const terminal of object.terminals) {
        expect(terminal.id.startsWith(object.id + ".")).toBe(true);
        expect(t.bench.terminals[terminal.id]).toBeTruthy();
      }
    }
  });
  it("starts inside the bench area without overlaps", () => {
    for (const object of benchObjects) {
      const box = footprint(object.id, object.home);
      expect(box.minX).toBeGreaterThanOrEqual(BENCH_AREA.minX);
      expect(box.maxX).toBeLessThanOrEqual(BENCH_AREA.maxX);
      expect(box.minZ).toBeGreaterThanOrEqual(BENCH_AREA.minZ);
      expect(box.maxZ).toBeLessThanOrEqual(BENCH_AREA.maxZ);
    }
    expect(overlapping()).toBe(false);
  });
});

describe("placement", () => {
  it("keeps objects on the bench", () => {
    const moved = resolveMove("supply", { x: 9, z: -9 }, homePositions());
    expect(moved).toEqual({ x: 1.26, z: -0.17 });
    expect(surfaceHeight("supply", moved)).toBe(0.9225);
    expect(surfaceHeight("supply", homePositions().supply)).toBe(0.933);
  });
  it("never lets objects overlap, and slides along the free axis", () => {
    const positions = homePositions();
    const moved = resolveMove("generator", { x: -0.42, z: 0 }, positions);
    expect(moved).toEqual({ x: 0, z: 0 });
    expect(overlapping({ ...positions, generator: moved })).toBe(false);
    expect(resolveMove("generator", positions.scope, positions)).not.toEqual(
      positions.scope,
    );
  });
  it("restores the origin when a drag is cancelled", () => {
    const bench = () => useBench.getState();
    bench().reset();
    bench().startDrag("supply");
    expect(bench().move("supply", { x: 0.9, z: 0 })).toBe(true);
    bench().cancelDrag();
    expect(bench().positions.supply).toEqual(homePositions().supply);
    expect(bench().drag).toBeNull();
  });
});

describe("walking", () => {
  beforeEach(() => expect(canStand({ x: -0.45, z: 2.3 })).toBe(true));
  it("stops at the bench, even with a very large step", () => {
    const end = walkStep({ x: -0.45, z: 2.3 }, 0, -10);
    expect(end.z).toBeGreaterThanOrEqual(0.72);
    expect(end.z).toBeLessThan(0.8);
  });
  it("stays inside the room", () => {
    for (const [dx, dz] of [
      [-20, 0],
      [20, 0],
      [0, 20],
    ])
      expect(canStand(walkStep({ x: -2, z: 1.5 }, dx, dz))).toBe(true);
  });
  it("slides along an obstacle", () => {
    const end = walkStep({ x: -0.45, z: 0.75 }, 0.3, -0.3);
    expect(end.x).toBeCloseTo(-0.15, 5);
    expect(end.z).toBeGreaterThanOrEqual(0.72);
  });
});

it("summarises frame intervals", () => {
  expect(frameStats([])).toBeNull();
  const stats = frameStats([...Array(19).fill(10), 110])!;
  expect(stats).toMatchObject({ frames: 20, median: 10, p95: 10, worst: 110 });
  expect(stats.fps).toBeCloseTo(1000 / 15, 6);
});
