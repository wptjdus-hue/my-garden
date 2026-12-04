import { describe, expect, it } from "vitest";
import { avatarStart, stepAvatar, walkingRoute, walkToward } from "./garden-avatar";

describe("정원 아바타", () => {
  it("수채화 정원의 돌다리를 건너고 연못에는 발을 들이지 않는다", () => {
    let avatar = avatarStart(true);
    for (let i = 0; i < 8; i++) avatar = stepAvatar(avatar, { x: -1, y: 0 }, true);
    expect(avatar.x).toBeGreaterThanOrEqual(783);
    avatar = stepAvatar(stepAvatar(avatar, { x: 0, y: -1 }, true), { x: 0, y: -1 }, true);
    for (let i = 0; i < 29; i++) avatar = stepAvatar(avatar, { x: -1, y: 0 }, true);
    expect(avatar.x).toBeLessThan(320);
    expect(avatar.facing).toBe("left");
  });

  it("달빛 정원에서도 다리 구간을 따라 갈 수 있다", () => {
    let avatar = avatarStart(false);
    for (let i = 0; i < 4; i++) avatar = stepAvatar(avatar, { x: 0, y: 1 }, false);
    for (let i = 0; i < 35; i++) avatar = stepAvatar(avatar, { x: -1, y: 0 }, false);
    expect(avatar.x).toBeLessThan(322);
  });
  it("반대편 화단을 누르면 다리의 양 끝을 거쳐 이동한다", () => {
    const start = avatarStart(true);
    const route = walkingRoute(start, { x: 211, y: 493 }, true);
    expect(route).toEqual([{ x: 783, y: 430 }, { x: 320, y: 430 }, { x: 211, y: 493 }]);
    let current = start;
    for (const stop of route) {
      while (current.x !== stop.x || current.y !== stop.y) {
        current = walkToward(current, stop, 10);
        if (current.x > 320 && current.x < 783) expect(current.y).toBe(430);
      }
    }
    expect(current).toEqual({ x: 211, y: 493, facing: "left" });
    expect(walkingRoute(start, { x: 510, y: 680 }, true)).toEqual([]);
  });
});
