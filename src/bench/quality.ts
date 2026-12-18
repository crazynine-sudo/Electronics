export type Quality = "low" | "medium" | "high";
export const qualities: Quality[] = ["low", "medium", "high"];
export const qualityPresets: Record<
  Quality,
  { dpr: number | [number, number]; shadows: boolean; shadowMap: number }
> = {
  low: { dpr: 1, shadows: false, shadowMap: 512 },
  medium: { dpr: [1, 1.5], shadows: true, shadowMap: 1024 },
  high: { dpr: [1, 2], shadows: true, shadowMap: 2048 },
};
