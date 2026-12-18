/** Summary of frame intervals in milliseconds. */
export function frameStats(intervals: number[]) {
  if (!intervals.length) return null;
  const sorted = [...intervals].sort((a, b) => a - b);
  const at = (q: number) =>
    sorted[Math.max(0, Math.ceil(q * sorted.length) - 1)];
  const mean = sorted.reduce((sum, ms) => sum + ms, 0) / sorted.length;
  return {
    frames: sorted.length,
    fps: 1000 / mean,
    median: at(0.5),
    p95: at(0.95),
    worst: sorted[sorted.length - 1],
  };
}
