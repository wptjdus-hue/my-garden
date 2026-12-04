// 식물에게 물 주기. 하루에 한 번, 식물마다. 물을 줄수록 더 자라고 시들지는 않는다.
export type Waterings = Record<string, { count: number; day: string }>;

export const dayKey = (now: Date) =>
  `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

export function parseWaterings(raw: string | null): string {
  if (raw === null) return "{}";
  try {
    const value = JSON.parse(raw) as unknown;
    return value && typeof value === "object" && !Array.isArray(value) ? raw : "{}";
  } catch {
    return "{}";
  }
}

export function readWaterings(raw: string): Waterings {
  try {
    const value = JSON.parse(raw) as Waterings;
    return Object.fromEntries(
      Object.entries(value).filter(([, v]) => v && Number.isInteger(v.count) && v.count > 0 && typeof v.day === "string"),
    );
  } catch {
    return {};
  }
}

export const canWater = (water: Waterings, id: string, now: Date) => water[id]?.day !== dayKey(now);

export function waterPlant(water: Waterings, id: string, now: Date): Waterings {
  if (!canWater(water, id, now)) return water;
  return { ...water, [id]: { count: (water[id]?.count ?? 0) + 1, day: dayKey(now) } };
}

export function totalWaterings(water: Waterings) {
  return Object.values(water).reduce((sum, v) => sum + v.count, 0);
}
