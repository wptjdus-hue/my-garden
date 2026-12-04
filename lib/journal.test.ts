import { describe, expect, it } from "vitest";
import { makeEntry, withJournal } from "./journal";
import { emotionOf, isEmotionId, makeCustomEmotion } from "./emotions";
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

describe("이름 붙인 새 감정", () => {
  it("이름과 무작위 숫자로 새 식물 감정을 만들고, 같은 id 는 늘 같은 식물이 된다", () => {
    const id = makeCustomEmotion("  말랑함 ", 1234)!;
    expect(id).toBe("custom:1234:말랑함");
    expect(isEmotionId(id)).toBe(true);
    expect(emotionOf(id)).toEqual(emotionOf(id));
    expect(emotionOf(id).label).toBe("말랑함");
    expect(emotionOf(id).bloom).toBeDefined();
    expect(emotionOf("custom:1:다름").petal).not.toBe(emotionOf("custom:2:다름").petal);
  });

  it("이미 이름이 있는 감정이나 빈 이름·잘못된 값은 새 감정으로 만들지 않는다", () => {
    expect(makeCustomEmotion("기쁨", 1)).toBeNull();
    expect(makeCustomEmotion("   ", 1)).toBeNull();
    expect(makeCustomEmotion("가나다", -1)).toBeNull();
    expect(isEmotionId("custom:x:이름")).toBe(false);
    expect(isEmotionId("nope")).toBe(false);
  });

  it("감정 꽃으로 심으면 정원에 새 식물이 생긴다", () => {
    const id = makeCustomEmotion("울적한 설렘", 77)!;
    const entry = makeEntry("emotion", "비 오는 날 기대됨", id, "9", now)!;
    expect(withJournal(empty, [entry]).plants[0].emotion).toBe(id);
  });
});
