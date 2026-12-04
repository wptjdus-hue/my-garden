import { describe, expect, it } from "vitest";
import { NEIGHBOR_IDS } from "./neighbors";
import { viewSpotOf, VIEW_SPOTS } from "./view-spots";

describe("구경하기", () => {
  it("이웃 정원마다 분수가 아닌 자기 풍경에 맞는 구경거리가 있다", () => {
    expect(new Set(NEIGHBOR_IDS.map((id) => VIEW_SPOTS[id].label)).size).toBe(NEIGHBOR_IDS.length);
    for (const id of NEIGHBOR_IDS) expect(VIEW_SPOTS[id].label).not.toContain("분수");
  });
  it("모르는 이름은 열지 않는다", () => {
    expect(viewSpotOf("space")?.kind).toBe("space");
    expect(viewSpotOf("constructor")).toBeNull();
    expect(viewSpotOf(undefined)).toBeNull();
  });
});

import { gardenViewSpot } from "./view-spots";
import { walkLayout } from "./garden-avatar";

describe("내 정원 스타일별 구경거리와 땅", () => {
  it("연못 · 탁 트인 · 온실 정원은 서로 다른 구경거리를 갖고 분수는 연못 곁에만 둔다", () => {
    const labels = [{ painted: true }, { open: true }, { lush: true }].map((style) => gardenViewSpot(style).label);
    expect(new Set(labels).size).toBe(3);
    expect(labels.every((label) => !label.includes("분수"))).toBe(true);
  });
  it("연못이 없는 정원은 땅이 이어져 있고 연못 정원만 다리를 건넌다", () => {
    expect(walkLayout(undefined, false, true)).toBe("open");
    expect(walkLayout(undefined, true, false)).toBe("bridge");
    expect(walkLayout("space")).toBe("stones");
  });
});
