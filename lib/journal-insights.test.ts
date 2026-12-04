import { describe, expect, it } from "vitest";
import { makeEntry } from "./journal";
import { journalInsights } from "./journal-insights";

describe("비밀 상자", () => {
  it("기록을 종류별로 모으고 선택한 감정만 세어 보여 준다", () => {
    const now = new Date("2026-12-04");
    const entries = [
      makeEntry("emotion", "차 한 잔", "calm", "1", now)!,
      makeEntry("memory", "친구와 산책", null, "2", now)!,
      makeEntry("emotion", "빗소리", "calm", "3", now)!,
      makeEntry("dream", "수채화 그리기", null, "4", now)!,
    ];
    const summary = journalInsights(entries);
    expect(summary.counts).toEqual({ emotion: 2, memory: 1, dream: 1 });
    expect(summary.labels).toEqual([{ label: "평온", count: 2 }]);
    expect(summary.examples.map(({ id }) => id)).toEqual(["1", "2", "4"]);
  });
});
