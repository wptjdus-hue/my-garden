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
