import { describe, expect, it } from "vitest";
import { ADORNS, LOOKS, lookOf, MOODS, nextLook } from "./fountain-look";

describe("분수 구경 표정", () => {
  it("모든 번호가 서로 다른 표정·꾸밈 조합이다", () => {
    const keys = new Set(Array.from({ length: LOOKS }, (_, code) => { const { mood, adorn } = lookOf(code); return `${mood}-${adorn}`; }));
    expect(keys.size).toBe(MOODS * ADORNS);
  });
  it("다음 번호는 지난번과 항상 다르고 범위를 벗어나지 않는다", () => {
    for (let previous = 0; previous < LOOKS; previous += 1) {
      for (const random of [0, 0.5, 0.999]) {
        const next = nextLook(previous, random);
        expect(next).not.toBe(previous);
        expect(next).toBeGreaterThanOrEqual(0);
        expect(next).toBeLessThan(LOOKS);
      }
    }
  });
  it("이상한 번호도 안전하게 읽는다", () => {
    expect(lookOf(-1).mood).toBeLessThan(MOODS);
    expect(lookOf(1e9).adorn).toBeLessThan(ADORNS);
  });
});
