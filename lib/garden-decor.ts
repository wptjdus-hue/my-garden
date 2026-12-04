import type { Point } from "./garden-camera";

export const DECOR_KINDS = ["house", "bench", "lantern"] as const;
export type DecorKind = (typeof DECOR_KINDS)[number];
export type GardenDecor = Partial<Record<DecorKind, Point>>;

// 두 화단의 빈 땅에 놓고, 분수와 다리, 온실의 길은 남긴다.
export const DECOR_PLOTS = [
  { x: 115, y: 333, width: 150, height: 159 },
  { x: 799, y: 401, width: 261, height: 109 },
] as const;

export function decorGround(point: Point) {
  return DECOR_PLOTS.some(({ x, y, width, height }) =>
    point.x >= x && point.x <= x + width && point.y >= y && point.y <= y + height,
  );
}

export function readDecor(raw: string): GardenDecor {
  try {
    const value = JSON.parse(raw);
    const decor: GardenDecor = {};
    for (const kind of DECOR_KINDS) {
      const point = value?.[kind];
      if (typeof point?.x === "number" && typeof point.y === "number" && decorGround(point)) decor[kind] = point;
    }
    return decor;
  } catch {
    return {};
  }
}
