// 1단계(로그인 전)에서 정원 화면을 보여 주기 위한 예시 정원.
// 3단계부터는 Supabase 에 저장된 내 정원으로 바뀐다.
import type { Garden } from "./garden";
import { EMOTION_KEYS } from "./emotions";
import { PLANT_SLOTS, TREE_SLOTS } from "./layout";

export const SAMPLE_GARDEN: Garden = {
  name: "고요한 아침의 정원",
  gardener: "정원사",
  soil: 23,
  isPublic: false,
  plants: [
    { id: "p1", emotion: "calm", note: "비 그친 오후, 창문을 열고 차를 마셨다. 아무것도 하지 않아도 괜찮았다.", plantedAt: "2026-11-02T09:00:00+09:00", tendCount: 3, isPublic: true },
    { id: "p2", emotion: "joy", note: "오랜 친구에게서 뜻밖의 편지가 왔다.", plantedAt: "2026-11-05T19:30:00+09:00", tendCount: 1, isPublic: true },
    { id: "p3", emotion: "sadness", note: "좋아하던 동네 책방이 문을 닫았다. 마지막으로 한 권을 샀다.", plantedAt: "2026-11-09T21:10:00+09:00", tendCount: 2, isPublic: false },
    { id: "p4", emotion: "gratitude", note: "아픈 나 대신 장을 봐 준 동생에게.", plantedAt: "2026-11-12T08:20:00+09:00", tendCount: 0, isPublic: false },
    { id: "p5", emotion: "anxiety", note: "발표 전날 밤. 잠이 오지 않아 산책을 했다.", plantedAt: "2026-11-15T23:40:00+09:00", tendCount: 1, isPublic: false },
    { id: "p6", emotion: "flutter", note: "새로운 수업 첫날. 낯선 얼굴들 사이에서 조금 들떴다.", plantedAt: "2026-11-18T10:00:00+09:00", tendCount: 0, isPublic: true },
    { id: "p7", emotion: "longing", note: "할머니 댁 귤밭 냄새가 갑자기 생각났다.", plantedAt: "2026-11-21T17:45:00+09:00", tendCount: 1, isPublic: false },
    { id: "p8", emotion: "anger", note: "부당한 말을 듣고 아무 말도 못 했다. 집에 와서 한참 걸었다.", plantedAt: "2026-11-24T20:00:00+09:00", tendCount: 0, isPublic: false },
    { id: "p9", emotion: "calm", note: "첫눈 예보. 담요를 꺼냈다.", plantedAt: "2026-11-27T07:30:00+09:00", tendCount: 0, isPublic: false },
    { id: "p10", emotion: "joy", note: "만든 서비스가 처음으로 세상에 나갔다.", plantedAt: "2026-11-30T15:00:00+09:00", tendCount: 0, isPublic: true },
    { id: "p11", emotion: "flutter", note: "새 정원을 짓기 시작했다.", plantedAt: "2026-12-02T11:00:00+09:00", tendCount: 0, isPublic: false },
    { id: "p12", emotion: "gratitude", note: "오늘의 햇살.", plantedAt: "2026-12-03T09:00:00+09:00", tendCount: 0, isPublic: false },
  ],
  trees: [
    { id: "t1", title: "처음 바다를 본 날", story: "여섯 살, 아버지 어깨 위에서 본 겨울 바다. 파도 소리가 너무 커서 웃었다.", plantedAt: "2026-10-01T10:00:00+09:00", isPublic: true },
    { id: "t2", title: "졸업식 날의 목련", story: "모두가 사진을 찍는 동안, 나는 교문 옆 목련을 오래 봤다.", plantedAt: "2026-10-20T10:00:00+09:00", isPublic: false },
  ],
  seeds: [
    { id: "s1", dream: "작은 온실이 있는 집", plantedAt: "2026-11-01T10:00:00+09:00", isPublic: false },
    { id: "s2", dream: "한 해에 책 스무 권 읽기", plantedAt: "2026-11-10T10:00:00+09:00", isPublic: true },
    { id: "s3", dream: "제주 올레길 끝까지 걷기", plantedAt: "2026-11-25T10:00:00+09:00", isPublic: false },
  ],
};

// 서버가 그릴 때와 브라우저가 그릴 때 같은 그림이 나오도록, 시각을 알기 전에 쓰는 기준 시각.
export const SAMPLE_NOW = "2026-12-03T10:00:00+09:00";

// 첫 화면 문 너머로 보이는 무성한 정원: 모든 자리에 다 자란 꽃과 나무.
const day = (i: number) => `2026-01-${String(i + 1).padStart(2, "0")}T00:00:00+09:00`;
export const LUSH_GARDEN: Garden = {
  ...SAMPLE_GARDEN,
  plants: PLANT_SLOTS.map((_, i) => ({
    id: `lush-p${i}`,
    emotion: EMOTION_KEYS[i % EMOTION_KEYS.length],
    note: "",
    plantedAt: day(i),
    tendCount: 9,
    isPublic: false,
  })),
  trees: TREE_SLOTS.map((_, i) => ({ id: `lush-t${i}`, title: "", story: "", plantedAt: day(i), isPublic: false })),
};
