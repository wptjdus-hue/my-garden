import { describe, expect, it } from "vitest";
import { hostReply } from "./garden-host";
import { neighborInvitation } from "./garden-invite";
import { NEIGHBORS, NEIGHBOR_IDS, neighborOf } from "./neighbors";

describe("이웃 정원", () => {
  it("여섯 곳은 풍경 · 주민 · 말투가 모두 서로 다르다", () => {
    expect(NEIGHBOR_IDS).toHaveLength(6);
    const hosts = Object.values(NEIGHBORS).map(({ host }) => host);
    expect(new Set(hosts.map((h) => h.animal)).size).toBe(6);
    expect(new Set(hosts.map((h) => h.hello)).size).toBe(6);
    expect(new Set(hosts.map((h) => h.fallback)).size).toBe(6);
  });

  it("말 속 낱말로 알맞은 이야기를 하고, 못 알아들으면 자기 말투로 되묻는다", () => {
    const { seaside, lavender, snow } = NEIGHBORS;
    expect(hostReply(seaside.host, "등대 구경하고 싶어")).toBe(seaside.host.choices[1].response);
    expect(hostReply(lavender.host, "요즘 잠이 안 와")).toBe(lavender.host.choices[2].response);
    expect(hostReply(snow.host, "코코아 마시고 싶어요")).toBe(snow.host.choices[0].response);
    expect(hostReply(snow.host, "ㅁㄴㅇㄹ")).toBe(snow.host.fallback);
  });

  it("초대장 주소와 이름으로 찾되 모르는 값은 열지 않는다", () => {
    expect(neighborOf("seaside")?.id).toBe("seaside");
    expect(neighborOf("constructor")).toBeNull();
    expect(neighborInvitation("sample-snow")?.id).toBe("snow");
    expect(neighborInvitation("sample-desert")).toBeNull();
    expect(neighborInvitation("snow")).toBeNull();
  });
});
