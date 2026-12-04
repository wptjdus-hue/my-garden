import { describe, expect, it } from "vitest";
import { makeEntry, withJournal } from "./journal";
import type { Garden } from "./garden";

const empty: Garden = { name: "정원", gardener: "", soil: 0, isPublic: false, plants: [], trees: [], seeds: [] };
const now = new Date("2026-12-04T03:00:00Z");

describe("마음 심기", () => {
  it("질문에 답하고 감정을 골라야 꽃을 심는다", () => {
    expect(makeEntry("emotion", "    ", "joy", "1", now)).toBeNull();
    expect(makeEntry("emotion", "오늘 햇살", null, "1", now)).toBeNull();
    expect(makeEntry("dream", "가".repeat(801), null, "1", now)).toBeNull();
  });

  it("감정은 꽃, 기억은 나무, 꿈은 씨앗으로 비공개로 심는다", () => {
    const flower = makeEntry("emotion", "햇살", "joy", "1", now)!;
    const tree = makeEntry("memory", "산책\n공원에 갔다.", null, "2", now)!;
    const seed = makeEntry("dream", " 그림 그리기 ", null, "3", now)!;
    const garden = withJournal(empty, [flower, tree, seed]);

    expect(garden.plants).toMatchObject([{ emotion: "joy", note: "햇살", tendCount: 0, isPublic: false }]);
    expect(garden.trees).toMatchObject([{ title: "산책", story: "산책\n공원에 갔다.", isPublic: false }]);
    expect(garden.seeds).toMatchObject([{ dream: "그림 그리기", isPublic: false }]);
    expect(garden.soil).toBe(3);
    expect(empty.plants).toHaveLength(0);
  });
});
