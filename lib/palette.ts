// 계절·하루의 빛에 따라 정원 그림의 색을 고른다. 색 값은 그림 전용이라 여기 둔다.
// (화면 UI 색 토큰은 app/globals.css 한 곳에 있다)
import type { Season, TimeOfDay } from "./garden";

export interface SkyColors {
  top: string;
  bottom: string;
  glow: string; // 해·달 주변 빛
  light: number; // 햇살 줄기 세기 0~1
  stars: boolean;
}

export interface LandColors {
  hillFar: string;
  hillMid: string;
  meadow: string;
  meadowDeep: string;
  canopy: [string, string, string]; // 나무 잎 밝음 → 어두움
  blossom: string | null; // 나무에 맺히는 꽃·열매·눈
  particle: string; // 날리는 꽃잎·잎·눈
}

export const SKIES: Record<TimeOfDay, SkyColors> = {
  morning: { top: "#B9D5EA", bottom: "#FBF0DA", glow: "#FFEDBE", light: 0.95, stars: false },
  day: { top: "#9FC6E7", bottom: "#F6F1DE", glow: "#FFF6D6", light: 0.85, stars: false },
  dusk: { top: "#C9A7B8", bottom: "#F2CDA8", glow: "#FFC98E", light: 0.8, stars: false },
  night: { top: "#232B45", bottom: "#4C5170", glow: "#E8E4D0", light: 0.15, stars: true },
};

export const LANDS: Record<Season, LandColors> = {
  spring: {
    hillFar: "#B7CDBA",
    hillMid: "#9DBE84",
    meadow: "#BCD27E",
    meadowDeep: "#7FA35A",
    canopy: ["#CADC88", "#8DB062", "#5F8648"],
    blossom: "#F2CFCF",
    particle: "#F4D4D2",
  },
  summer: {
    hillFar: "#A9C4AE",
    hillMid: "#86AE70",
    meadow: "#A6C76E",
    meadowDeep: "#6E9650",
    canopy: ["#B6D374", "#77A04F", "#4E7A3E"],
    blossom: null,
    particle: "#FFF6D6",
  },
  autumn: {
    hillFar: "#CFC3A2",
    hillMid: "#B5A774",
    meadow: "#BDB585",
    meadowDeep: "#9A925F",
    canopy: ["#E0B867", "#C98E4E", "#9C6B3F"],
    blossom: null,
    particle: "#DDA15E",
  },
  winter: {
    hillFar: "#D2D8CE",
    hillMid: "#B6C2AE",
    meadow: "#C9D2BD",
    meadowDeep: "#A7B49B",
    canopy: ["#A9B5A0", "#8A9883", "#6E7C68"],
    blossom: "#FBFBF6",
    particle: "#FFFFFF",
  },
};

// 밤에는 땅 색을 어둡게 눌러 준다. "#rrggbb" 에 0~1 비율을 곱한다.
export function dim(hex: string, ratio: number): string {
  const n = parseInt(hex.slice(1), 16);
  const ch = (shift: number) => Math.round(((n >> shift) & 255) * ratio);
  const to2 = (v: number) => v.toString(16).padStart(2, "0");
  return `#${to2(ch(16))}${to2(ch(8))}${to2(ch(0))}`;
}

export function landFor(season: Season, time: TimeOfDay): LandColors {
  const base = LANDS[season];
  const r = time === "night" ? 0.55 : time === "dusk" ? 0.9 : 1;
  if (r === 1) return base;
  return {
    ...base,
    hillFar: dim(base.hillFar, r),
    hillMid: dim(base.hillMid, r),
    meadow: dim(base.meadow, r),
    meadowDeep: dim(base.meadowDeep, r),
    canopy: base.canopy.map((c) => dim(c, r)) as [string, string, string],
  };
}
