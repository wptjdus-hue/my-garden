import type { GardenDecor } from "./garden-decor";
import type { Season, TimeOfDay } from "./garden";

export const VISIT_STYLES = {
  watercolor: { title: "연못의 수채화 정원", note: "돌다리 너머, 물빛을 보며 쉬어 가세요.", season: "spring", time: "morning", painted: true },
  dusk: { title: "노을빛 숲 정원", note: "장미 아치와 저녁빛 사이를 산책해요.", season: "autumn", time: "dusk", painted: false },
  moon: { title: "달빛 온실 정원", note: "별빛 아래 온실과 오래된 나무를 둘러보세요.", season: "summer", time: "night", painted: false },
} satisfies Record<string, { title: string; note: string; season: Season; time: TimeOfDay; painted: boolean }>;

export type VisitStyle = keyof typeof VISIT_STYLES;
export interface PublicGarden { id: string; style: VisitStyle; decor: GardenDecor }

export function gardenStyle(value: string | null): VisitStyle {
  return value && Object.hasOwn(VISIT_STYLES, value) ? value as VisitStyle : "watercolor";
}
