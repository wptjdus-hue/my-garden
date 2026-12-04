import type { GardenDecor } from "./garden-decor";
import type { Season, TimeOfDay } from "./garden";

export const VISIT_STYLES = {
  watercolor: { title: "아기자기한 연못 정원", note: "돌다리와 연못 곁 작은 정원", season: "spring", time: "day", painted: true, lush: false, open: false },
  dusk: { title: "탁 트인 넓은 정원", note: "잔디와 분수, 장미 아치", season: "summer", time: "dusk", painted: false, lush: false, open: true },
  moon: { title: "꽃이 가득한 온실 정원", note: "꽃길 사이에 숨은 온실", season: "spring", time: "morning", painted: false, lush: true, open: false },
} satisfies Record<string, { title: string; note: string; season: Season; time: TimeOfDay; painted: boolean; lush: boolean; open: boolean }>;

export type VisitStyle = keyof typeof VISIT_STYLES;
export interface PublicGarden { id: string; style: VisitStyle; decor: GardenDecor }

export function gardenStyle(value: string | null): VisitStyle {
  return value && Object.hasOwn(VISIT_STYLES, value) ? value as VisitStyle : "watercolor";
}
