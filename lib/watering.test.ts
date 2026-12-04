import { describe, expect, it } from "vitest";
import { canWater, parseWaterings, readWaterings, totalWaterings, waterPlant } from "./watering";

const day1 = new Date(2026, 5, 1, 9);
const day1Late = new Date(2026, 5, 1, 22);
const day2 = new Date(2026, 5, 2, 9);

describe("물 주기", () => {
  it("하루에 한 번만 줄 수 있고 다음 날 다시 줄 수 있다", () => {
    const once = waterPlant({}, "a", day1);
    expect(canWater(once, "a", day1Late)).toBe(false);
    expect(waterPlant(once, "a", day1Late)).toBe(once);
    expect(canWater(once, "b", day1)).toBe(true);
    const twice = waterPlant(once, "a", day2);
    expect(twice.a.count).toBe(2);
    expect(totalWaterings(twice)).toBe(2);
  });
  it("망가진 저장값은 비어 있는 것으로 읽는다", () => {
    expect(parseWaterings("{oops")).toBe("{}");
    expect(parseWaterings(null)).toBe("{}");
    expect(readWaterings('{"a":{"count":2,"day":"2026-06-01"},"b":5}')).toEqual({ a: { count: 2, day: "2026-06-01" } });
  });
});
