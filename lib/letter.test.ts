import { describe, expect, it } from "vitest";
import { makeCustomEmotion } from "./emotions";
import { entrySnippet, josa, letterOf } from "./letter";
import { makeEntry } from "./journal";

const now = new Date("2026-12-05T03:00:00Z");
const then = new Date("2026-11-20T03:00:00Z");

describe("기록을 편지로 읽기", () => {
  it("받침에 따라 을/를을 고른다", () => {
    expect(josa("기쁨", "을", "를")).toBe("을");
    expect(josa("설렘", "을", "를")).toBe("을");
    expect(josa("평온", "을", "를")).toBe("을");
    expect(josa("그리워", "을", "를")).toBe("를");
  });

  it("감정은 그날의 나가 지금의 나에게 보내는 줄글이 된다", () => {
    const entry = makeEntry("emotion", "비 오는 창가에서 차를 마셨다.", "calm", "1", then)!;
    const letter = letterOf(entry, now);
    expect(letter.greeting).toBe("2026년 12월 5일의 나에게,");
    expect(letter.paragraphs[0]).toContain("평온을 느끼고");
    expect(letter.paragraphs[1]).toBe("비 오는 창가에서 차를 마셨다.");
    expect(letter.paragraphs[2]).toContain("라벤더");
    expect(letter.closing).toBe("— 2026년 11월 20일의 내가");
  });

  it("이름 붙인 감정도 읽히고, 기억과 꿈은 나무와 씨앗 이야기가 된다", () => {
    const named = makeEntry("emotion", "말랑한 하루", makeCustomEmotion("말랑함", 5), "2", then)!;
    expect(letterOf(named, now).paragraphs[0]).toContain("말랑함을 느끼고");
    expect(letterOf(makeEntry("memory", "바닷가", null, "3", then)!, now).paragraphs[2]).toContain("나무");
    expect(letterOf(makeEntry("dream", "온실", null, "4", then)!, now).paragraphs[2]).toContain("씨앗");
  });

  it("긴 글은 줄여서 목록에 보여 준다", () => {
    const entry = makeEntry("dream", "가".repeat(60), null, "5", then)!;
    expect(entrySnippet(entry, 10)).toBe(`${"가".repeat(10)}…`);
  });
});
