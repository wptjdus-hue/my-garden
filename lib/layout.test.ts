import { describe, expect, it } from "vitest";
import { ARCH_SPOTS, depthScale, flowerMassSpots, insidePond, lushSpots, onPath, placeItems, PLANT_SLOTS, SCENE } from "./layout";
import { dim, landFor, LANDS } from "./palette";
import { EMOTION_KEYS, EMOTIONS } from "./emotions";

const item = (id: string, day: number) => ({
  id,
  plantedAt: `2026-11-${String(day).padStart(2, "0")}T00:00:00Z`,
});

describe("placeItems", () => {
  it("자리가 충분하면 모두 다른 자리에 선다", () => {
    const placed = placeItems([item("a", 1), item("b", 2), item("c", 3)], PLANT_SLOTS);
    const keys = new Set(placed.map((p) => `${p.x},${p.y}`));
    expect(keys.size).toBe(3);
  });

  it("같은 입력이면 늘 같은 자리 (순서가 바뀌어도)", () => {
    const a = placeItems([item("a", 1), item("b", 2)], PLANT_SLOTS);
    const b = placeItems([item("b", 2), item("a", 1)], PLANT_SLOTS);
    expect(a).toEqual(b);
  });

  it("자리가 모자라도 겹치지 않게 비켜 선다", () => {
    const many = Array.from({ length: PLANT_SLOTS.length + 3 }, (_, i) => item(`x${i}`, (i % 28) + 1));
    const placed = placeItems(many, PLANT_SLOTS);
    expect(placed).toHaveLength(many.length);
    expect(new Set(placed.map((p) => `${p.x},${p.y}`)).size).toBe(many.length);
  });

  it("앞(아래)에 있는 것을 나중에 그린다", () => {
    const placed = placeItems(Array.from({ length: 10 }, (_, i) => item(`p${i}`, i + 1)), PLANT_SLOTS);
    for (let i = 1; i < placed.length; i++) expect(placed[i].y).toBeGreaterThanOrEqual(placed[i - 1].y);
  });

  it("모든 자리가 그림 안에 있다", () => {
    for (const s of PLANT_SLOTS) {
      expect(s.x).toBeGreaterThan(0);
      expect(s.x).toBeLessThan(SCENE.width);
      expect(s.y).toBeGreaterThan(SCENE.horizon);
      expect(s.y).toBeLessThan(SCENE.height);
    }
  });

  it("멀수록 작다", () => {
    expect(depthScale(400)).toBeLessThan(depthScale(700));
  });
});

describe("palette", () => {
  it("dim 은 색을 어둡게 한다", () => {
    expect(dim("#ffffff", 0.5)).toBe("#808080");
    expect(dim("#204060", 1)).toBe("#204060");
  });

  it("밤에는 땅이 어두워지고, 낮에는 그대로", () => {
    expect(landFor("spring", "day")).toEqual(LANDS.spring);
    expect(landFor("spring", "night").meadow).not.toBe(LANDS.spring.meadow);
  });
});

describe("emotions", () => {
  it("여덟 감정 모두 식물과 색을 가진다", () => {
    expect(EMOTION_KEYS).toHaveLength(8);
    for (const k of EMOTION_KEYS) {
      expect(EMOTIONS[k].plant).toBeTruthy();
      expect(EMOTIONS[k].petal).toMatch(/^#[0-9A-F]{6}$/i);
    }
  });

  it("감정에 좋고 나쁨 값이 없다", () => {
    for (const k of EMOTION_KEYS) {
      const fields = Object.keys(EMOTIONS[k]);
      expect(fields).not.toContain("score");
      expect(fields).not.toContain("positive");
    }
  });
});

describe("lushSpots", () => {
  it("연못·오솔길 위에는 꽃을 두지 않는다", () => {
    const spots = lushSpots();
    expect(spots.length).toBeGreaterThan(50);
    for (const s of spots) {
      expect(insidePond(s.x, s.y)).toBe(false);
      expect(onPath(s.x, s.y)).toBe(false);
    }
  });

  it("같은 입력이면 같은 자리", () => {
    expect(lushSpots()).toEqual(lushSpots());
  });
});

describe("flowerMassSpots", () => {
  it("오솔길 위·연못(분수) 안에는 꽃 덩어리를 두지 않는다", () => {
    const spots = flowerMassSpots();
    expect(spots.length).toBeGreaterThan(30);
    for (const s of spots) {
      expect(onPath(s.x, s.y)).toBe(false);
      expect(insidePond(s.x, s.y)).toBe(false);
    }
  });

  it("장미 아치는 오솔길을 가로지른다 (가운데가 길 위)", () => {
    for (const a of ARCH_SPOTS) expect(onPath(a.x, a.y)).toBe(true);
  });
});
