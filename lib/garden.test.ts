import { describe, expect, it } from "vitest";
import { daysSince, gardenSummary, growthStage, publicView, seasonOf, timeOfDay } from "./garden";
import { SAMPLE_GARDEN } from "./sample-garden";

const at = (iso: string) => new Date(iso);

describe("growthStage", () => {
  const planted = "2026-12-01T00:00:00Z";

  it("심은 날은 새싹", () => {
    expect(growthStage({ plantedAt: planted, tendCount: 0 }, at("2026-12-01T12:00:00Z"))).toBe(0);
  });

  it("시간이 지나면 만개까지 자란다", () => {
    expect(growthStage({ plantedAt: planted, tendCount: 0 }, at("2026-12-02T01:00:00Z"))).toBe(1);
    expect(growthStage({ plantedAt: planted, tendCount: 0 }, at("2026-12-05T01:00:00Z"))).toBe(2);
    expect(growthStage({ plantedAt: planted, tendCount: 0 }, at("2026-12-09T01:00:00Z"))).toBe(3);
  });

  it("돌볼수록 빨리 자란다", () => {
    expect(growthStage({ plantedAt: planted, tendCount: 2 }, at("2026-12-01T12:00:00Z"))).toBe(2);
  });

  it("오래 찾지 않아도 시들지 않는다 (몇 년이 지나도 만개)", () => {
    expect(growthStage({ plantedAt: planted, tendCount: 0 }, at("2031-01-01T00:00:00Z"))).toBe(3);
  });

  it("시계가 심은 날보다 앞서도 음수가 되지 않는다", () => {
    expect(daysSince(planted, at("2026-11-01T00:00:00Z"))).toBe(0);
  });
});

describe("seasonOf / timeOfDay", () => {
  it("월로 계절을 고른다", () => {
    expect(seasonOf(new Date(2026, 2, 1))).toBe("spring");
    expect(seasonOf(new Date(2026, 6, 1))).toBe("summer");
    expect(seasonOf(new Date(2026, 9, 1))).toBe("autumn");
    expect(seasonOf(new Date(2026, 11, 3))).toBe("winter");
    expect(seasonOf(new Date(2026, 1, 28))).toBe("winter");
  });

  it("시로 하루의 빛을 고른다", () => {
    expect(timeOfDay(6)).toBe("morning");
    expect(timeOfDay(13)).toBe("day");
    expect(timeOfDay(18)).toBe("dusk");
    expect(timeOfDay(23)).toBe("night");
    expect(timeOfDay(3)).toBe("night");
  });
});

describe("공개 범위", () => {
  it("publicView 는 공개를 허락한 것만 남긴다", () => {
    const v = publicView(SAMPLE_GARDEN);
    expect(v.plants.every((p) => p.isPublic)).toBe(true);
    expect(v.trees.every((t) => t.isPublic)).toBe(true);
    expect(v.seeds.every((s) => s.isPublic)).toBe(true);
    expect(v.plants.length).toBeLessThan(SAMPLE_GARDEN.plants.length);
  });

  it("요약에는 순위·점수가 없다", () => {
    const s = gardenSummary(SAMPLE_GARDEN);
    expect(Object.keys(s).sort()).toEqual(["flowers", "seeds", "shared", "soil", "trees"]);
    expect(s.flowers).toBe(12);
  });
});
