// 정원 데이터의 모양과, 화면 없이 테스트할 수 있는 계산을 모은다.
import type { EmotionKey } from "./emotions";

export interface Plant {
  id: string;
  emotion: EmotionKey;
  note: string; // 그날의 감정 기록
  plantedAt: string; // ISO 날짜
  tendCount: number; // 다시 들여다보고 덧붙인 횟수 (물 주기)
  isPublic: boolean;
}

export interface MemoryTree {
  id: string;
  title: string;
  story: string;
  plantedAt: string;
  isPublic: boolean;
}

export interface Seed {
  id: string;
  dream: string; // 꿈·목표
  plantedAt: string;
  isPublic: boolean;
}

export interface Garden {
  name: string;
  gardener: string;
  soil: number; // 쌓인 경험(기록) 수. 토양이 깊어질수록 정원이 풍성해진다.
  isPublic: boolean;
  plants: Plant[];
  trees: MemoryTree[];
  seeds: Seed[];
}

// ── 성장 ─────────────────────────────────────────────
export type GrowthStage = 0 | 1 | 2 | 3;
export const STAGE_LABELS = ["새싹", "꽃봉오리", "개화", "만개"] as const;

const DAY = 24 * 60 * 60 * 1000;

export function daysSince(iso: string, now: Date): number {
  const diff = now.getTime() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diff / DAY));
}

// 시간과 돌봄으로만 자란다. 시간이 흐르면 값이 줄지 않으므로 시들지 않는다.
export function growthStage(plant: Pick<Plant, "plantedAt" | "tendCount">, now: Date): GrowthStage {
  const score = daysSince(plant.plantedAt, now) + Math.max(0, plant.tendCount) * 2;
  if (score < 1) return 0;
  if (score < 3) return 1;
  if (score < 7) return 2;
  return 3;
}

// ── 계절과 하루의 빛 ──────────────────────────────────
export type Season = "spring" | "summer" | "autumn" | "winter";
export type TimeOfDay = "morning" | "day" | "dusk" | "night";

export const SEASON_LABELS: Record<Season, string> = {
  spring: "봄",
  summer: "여름",
  autumn: "가을",
  winter: "겨울",
};

export const TIME_LABELS: Record<TimeOfDay, string> = {
  morning: "아침",
  day: "한낮",
  dusk: "해질녘",
  night: "밤",
};

export function seasonOf(date: Date): Season {
  const m = date.getMonth() + 1;
  if (m >= 3 && m <= 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "winter";
}

export function timeOfDay(hour: number): TimeOfDay {
  if (hour >= 5 && hour < 10) return "morning";
  if (hour >= 10 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "dusk";
  return "night";
}

// ── 정원 요약 (순위·점수 없이 '얼마나 자랐는지'만) ───────────
export function gardenSummary(garden: Garden) {
  return {
    flowers: garden.plants.length,
    trees: garden.trees.length,
    seeds: garden.seeds.length,
    soil: garden.soil,
    shared: [...garden.plants, ...garden.trees, ...garden.seeds].filter((x) => x.isPublic).length,
  };
}

// 다른 사람에게 보여 줄 정원: 공개를 허락한 것만 남긴다.
export function publicView(garden: Garden): Garden {
  return {
    ...garden,
    plants: garden.plants.filter((p) => p.isPublic),
    trees: garden.trees.filter((t) => t.isPublic),
    seeds: garden.seeds.filter((s) => s.isPublic),
  };
}

export function formatKoreanDate(iso: string): string {
  const d = new Date(iso);
  return `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`;
}
