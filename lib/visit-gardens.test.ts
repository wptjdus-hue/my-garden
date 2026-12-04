import { describe, expect, it } from "vitest";
import { gardenStyle, VISIT_STYLES } from "./visit-gardens";

describe("정원 스타일", () => {
  it("세 가지이고, 밤·낮이 아니라 모습이 서로 다르다", () => {
    const looks = Object.values(VISIT_STYLES).map((s) => `${s.painted}-${s.lush}`);
    expect(looks).toHaveLength(3);
    expect(new Set(looks).size).toBe(3);
    for (const style of Object.values(VISIT_STYLES)) expect(["dusk", "night"]).not.toContain(style.time);
  });

  it("모르는 값은 기본 스타일로 되돌린다", () => {
    expect(gardenStyle("moon")).toBe("moon");
    expect(gardenStyle("night")).toBe("watercolor");
    expect(gardenStyle(null)).toBe("watercolor");
  });
});
