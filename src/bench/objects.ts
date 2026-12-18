/**
 * Placeholder bench inventory. Object and terminal IDs are stable: later stages
 * replace the visuals and attach wires to these logical terminals.
 * Units are metres. `at` is relative to the centre of the object's footprint,
 * with y measured from the surface the object stands on.
 */
export type ObjectId =
  "scope" | "generator" | "supply" | "multimeter" | "breadboard";

export type TerminalId =
  | "scope.ch1"
  | "scope.ch2"
  | "scope.ground"
  | "generator.output"
  | "generator.ground"
  | "supply.positive"
  | "supply.negative"
  | "multimeter.com"
  | "multimeter.voltage"
  | "multimeter.current";

export interface Terminal {
  id: TerminalId;
  at: [number, number, number];
  color: string;
}

export interface BenchObject {
  id: ObjectId;
  /** width (x), height (y), depth (z) */
  size: [number, number, number];
  home: { x: number; z: number };
  color: string;
  /** Blank display area on the front face, or on top for flat devices. */
  screen?: { at: [number, number]; size: [number, number]; on: "front" | "top" };
  terminals: Terminal[];
}

const RED = "#c62828";
const BLACK = "#20262c";
const METAL = "#8b979f";

export const benchObjects: BenchObject[] = [
  {
    id: "scope",
    size: [0.36, 0.2, 0.16],
    home: { x: -0.42, z: -0.1 },
    color: "#d9dee3",
    screen: { at: [-0.055, 0.115], size: [0.2, 0.13], on: "front" },
    terminals: [
      { id: "scope.ch1", at: [0.075, 0.045, 0.093], color: METAL },
      { id: "scope.ch2", at: [0.12, 0.045, 0.093], color: METAL },
      { id: "scope.ground", at: [0.162, 0.045, 0.093], color: BLACK },
    ],
  },
  {
    id: "generator",
    size: [0.28, 0.12, 0.18],
    home: { x: 0, z: -0.12 },
    color: "#cfd8df",
    screen: { at: [-0.045, 0.075], size: [0.13, 0.055], on: "front" },
    terminals: [
      { id: "generator.output", at: [0.065, 0.035, 0.103], color: METAL },
      { id: "generator.ground", at: [0.11, 0.035, 0.103], color: BLACK },
    ],
  },
  {
    id: "supply",
    size: [0.24, 0.15, 0.2],
    home: { x: 0.4, z: -0.1 },
    color: "#dfe3e6",
    screen: { at: [0, 0.108], size: [0.17, 0.05], on: "front" },
    terminals: [
      { id: "supply.positive", at: [-0.04, 0.038, 0.113], color: RED },
      { id: "supply.negative", at: [0.04, 0.038, 0.113], color: BLACK },
    ],
  },
  {
    id: "multimeter",
    size: [0.14, 0.055, 0.2],
    home: { x: 0.42, z: 0.24 },
    color: "#e0a526",
    screen: { at: [0, -0.045], size: [0.095, 0.065], on: "top" },
    terminals: [
      { id: "multimeter.current", at: [-0.042, 0.027, 0.113], color: RED },
      { id: "multimeter.com", at: [0, 0.027, 0.113], color: BLACK },
      { id: "multimeter.voltage", at: [0.042, 0.027, 0.113], color: RED },
    ],
  },
  {
    id: "breadboard",
    size: [0.3, 0.018, 0.1],
    home: { x: -0.1, z: 0.2 },
    color: "#f2f0e8",
    terminals: [],
  },
];

export const benchObject = (id: ObjectId) =>
  benchObjects.find((object) => object.id === id)!;
