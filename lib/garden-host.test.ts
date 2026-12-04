import { describe, expect, it } from "vitest";
import { GARDEN_HOSTS, hostReply } from "./garden-host";

describe("정원 주민", () => {
  it("연우는 차를 권하고 이야기 요청에 이야기를 들려준다", () => {
    const host = GARDEN_HOSTS.watercolor;
    expect(hostReply(host, "차 한 잔 마실래")).toContain("재밌는 이야기");
    expect(hostReply(host, "이야기 해 줘")).toContain("참새");
  });

  it("노을은 정원을 소개하고 보름은 연못을 보며 질문한다", () => {
    expect(hostReply(GARDEN_HOSTS.dusk, "정원 소개해 줘")).toContain("장미 아치");
    expect(hostReply(GARDEN_HOSTS.moon, "같이 연못을 봐요")).toContain("무슨 색");
    expect(hostReply(GARDEN_HOSTS.moon, "온실은 어디예요?")).toContain("온실이 환해요");
  });
});
