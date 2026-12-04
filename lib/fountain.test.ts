import { describe, expect, it } from "vitest";
import { fountainReply, reflectionEntries } from "./fountain";
import { makeEntry } from "./journal";

const now = new Date("2026-12-04T11:00:00Z");
const memory = makeEntry("memory", "바닷가의 노을을 봤다.", null, "memory", now)!;
const emotion = makeEntry("emotion", "아침 차를 마시니 평온했다.", "calm", "emotion", now)!;
const dream = makeEntry("dream", "수채화로 정원을 그리고 싶다.", null, "dream", new Date("2026-11-01T00:00:00Z"))!;

describe("분수에 비친 마음", () => {
  it("선택한 시기와 항목에 있는 실제 기록을 보여 준다", () => {
    const recent = reflectionEntries([dream, emotion, memory], "week", now);
    expect(fountainReply(recent, "어떤 기억을 남겼지?").records).toEqual([memory]);
    expect(fountainReply(recent, "평온한 날이 있었나요?").records).toEqual([emotion]);
    expect(fountainReply(recent, "수채화").records).toEqual([]);
    expect(fountainReply(reflectionEntries([dream], "all", now), "수채화").records).toEqual([dream]);
  });
});
