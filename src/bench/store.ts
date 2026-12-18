/**
 * Selection and placement of bench objects. Camera state lives in the viewport
 * and electrical state does not exist yet; neither belongs here.
 */
import { create } from "zustand";
import { homePositions, resolveMove, type Point, type Positions } from "./geometry";
import type { ObjectId, TerminalId } from "./objects";

export interface Target {
  object: ObjectId;
  terminal?: TerminalId;
}

interface BenchState {
  selected: Target | null;
  hovered: Target | null;
  positions: Positions;
  drag: { id: ObjectId; origin: Point } | null;
  select: (target: Target | null) => void;
  hover: (target: Target | null) => void;
  /** Returns false when the object could not move at all. */
  move: (id: ObjectId, to: Point) => boolean;
  startDrag: (id: ObjectId) => void;
  endDrag: () => void;
  cancelDrag: () => void;
  resetLayout: () => void;
  reset: () => void;
}

const initial = () => ({
  selected: null,
  hovered: null,
  drag: null,
  positions: homePositions(),
});

export const useBench = create<BenchState>((set, get) => ({
  ...initial(),
  select: (selected) => set({ selected }),
  hover: (hovered) => set({ hovered }),
  move: (id, to) => {
    const { positions } = get();
    const next = resolveMove(id, to, positions);
    const moved = next.x !== positions[id].x || next.z !== positions[id].z;
    if (moved) set({ positions: { ...positions, [id]: next } });
    return moved;
  },
  startDrag: (id) => set({ drag: { id, origin: get().positions[id] } }),
  endDrag: () => set({ drag: null }),
  cancelDrag: () => {
    const { drag, positions } = get();
    if (drag)
      set({ drag: null, positions: { ...positions, [drag.id]: drag.origin } });
  },
  resetLayout: () => set({ drag: null, positions: homePositions() }),
  reset: () => set(initial()),
}));
