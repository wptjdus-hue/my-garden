import type { GardenDecor } from "./garden-decor";
import type { Season, TimeOfDay } from "./garden";

export const VISIT_STYLES = {
  watercolor: { title: "아기자기한 연못 정원", note: "돌다리와 연못 곁, 수채화 같은 작은 정원에서 쉬어 가세요.", season: "spring", time: "morning", painted: true, lush: false },
  dusk: { title: "탁 트인 넓은 정원", note: "넓은 잔디와 분수, 장미 아치 사이를 느긋하게 걸어요.", season: "spring", time: "day", painted: false, lush: false },
  moon: { title: "꽃이 가득한 온실 정원", note: "빽빽한 꽃길 사이로 온실이 숨어 있는 포근한 정원이에요.", season: "summer", time: "day", painted: false, lush: true },
} satisfies Record<string, { title: string; note: string; season: Season; time: TimeOfDay; painted: boolean; lush: boolean }>;

export type VisitStyle = keyof typeof VISIT_STYLES;
export interface PublicGarden { id: string; style: VisitStyle; decor: GardenDecor }

export function gardenStyle(value: string | null): VisitStyle {
  return value && Object.hasOwn(VISIT_STYLES, value) ? value as VisitStyle : "watercolor";
}
