import { describe, expect, it } from "vitest";
import { invitationPath, isPublicInvitation, sampleInvitationStyle } from "./garden-invite";

describe("정원 초대장", () => {
  it("공개 정원 식별자만 조회하고 허용된 예시를 연다", () => {
    const id = "5488ff50-7bf8-4250-9bdb-5fb6ff061431";
    expect(isPublicInvitation(id)).toBe(true);
    expect(invitationPath(id)).toBe(`/invite/${id}`);
    expect(isPublicInvitation("sample-watercolor")).toBe(false);
    expect(sampleInvitationStyle("sample-watercolor")).toBe("watercolor");
    expect(sampleInvitationStyle("sample-constructor")).toBeNull();
  });
});
