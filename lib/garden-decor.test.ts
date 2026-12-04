import { describe, expect, it } from "vitest";
import { decorGround, readDecor } from "./garden-decor";

describe("정원 꾸미기", () => {
  it("화단의 배치만 되살린다", () => {
    const house = { x: 185, y: 430 };
    expect(decorGround(house)).toBe(true);
    expect(decorGround({ x: 435, y: 660 })).toBe(false);
    expect(readDecor(JSON.stringify({ house, bench: { x: 435, y: 660 }, lantern: { x: "900", y: 460 } }))).toEqual({ house });
    expect(readDecor("{")).toEqual({});
  });
});
