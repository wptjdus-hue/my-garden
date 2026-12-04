import { describe, expect, it } from "vitest";
import { AVATARS, avatarChoice } from "./avatar-choices";

describe("아바타 선택", () => {
  it("준비된 동물만 읽고 그 외의 값은 기본 토끼로 되돌린다", () => {
    expect(Object.keys(AVATARS)).toHaveLength(6);
    expect(avatarChoice("cat")).toBe("cat");
    expect(avatarChoice("fox")).toBe("fox");
    expect(avatarChoice("constructor")).toBe("rabbit");
    expect(avatarChoice(null)).toBe("rabbit");
  });
});
