// 놀러간 정원에서 "구경하기" 버튼이 보여 주는 것. 분수가 없는 풍경은 그곳에 어울리는 것을 들여다본다.
import type { NeighborId } from "./neighbors";

export type SurfaceKind = "sea" | "lagoon" | "space" | "aurora" | "stream" | "ice";
export interface ViewSpot { label: string; title: string; kind: SurfaceKind }

export const VIEW_SPOTS: Record<NeighborId, ViewSpot> = {
  seaside: { label: "바다 구경하기", title: "바다에 비친 나", kind: "sea" },
  island: { label: "맑은 바다 들여다보기", title: "맑은 바다에 비친 나", kind: "lagoon" },
  lavender: { label: "시냇물 구경하기", title: "시냇물에 비친 나", kind: "stream" },
  snow: { label: "얼음 호수 구경하기", title: "얼음 위에 비친 나", kind: "ice" },
  space: { label: "별 구경하기", title: "별빛에 비친 나", kind: "space" },
  arctic: { label: "오로라 구경하기", title: "오로라 아래의 나", kind: "aurora" },
};

export function viewSpotOf(id?: string | null): ViewSpot | null {
  return id && Object.hasOwn(VIEW_SPOTS, id) ? VIEW_SPOTS[id as NeighborId] : null;
}
