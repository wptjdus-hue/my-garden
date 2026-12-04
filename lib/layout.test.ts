import { describe, expect, it } from "vitest";
import { bloomedSpots, depthScale, FULL_SOIL, flowerMassSpots, isOpenGround, lushSpots, placeItems, PLANT_SLOTS, SCENE, TREE_SLOTS } from "./layout";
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
    expect(EMOTION_KEYS).toHaveLength(14);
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

describe("정원 뼈대 피하기", () => {
  it("식물·나무 자리는 모두 심을 수 있는 땅 (연못·돌다리·분수·온실 밖)", () => {
    for (const s of [...PLANT_SLOTS, ...TREE_SLOTS]) expect(isOpenGround(s.x, s.y), `${s.x},${s.y}`).toBe(true);
  });

  it("들꽃·꽃 덩어리도 연못·가운데를 피한다", () => {
    const all = [...lushSpots(), ...flowerMassSpots()];
    expect(all.length).toBeGreaterThan(40);
    for (const s of all) expect(isOpenGround(s.x, s.y), `${s.x},${s.y}`).toBe(true);
  });

  it("같은 입력이면 같은 자리", () => {
    expect(lushSpots()).toEqual(lushSpots());
    expect(flowerMassSpots()).toEqual(flowerMassSpots());
  });
});

describe("bloomedSpots", () => {
  const spots = Array.from({ length: 40 }, (_, v) => ({ v }));
  it("활동이 없으면 비어 있고 쌓일수록 늘며 가득 차면 전부 보인다", () => {
    expect(bloomedSpots(spots, 0)).toHaveLength(0);
    expect(bloomedSpots(spots, 1).length).toBeGreaterThan(0);
    expect(bloomedSpots(spots, 6).length).toBeGreaterThan(bloomedSpots(spots, 1).length);
    expect(bloomedSpots(spots, FULL_SOIL)).toHaveLength(40);
    const few = bloomedSpots(spots, 3).map((s) => s.v);
    expect(bloomedSpots(spots, 9).map((s) => s.v)).toEqual(expect.arrayContaining(few));
  });
});
