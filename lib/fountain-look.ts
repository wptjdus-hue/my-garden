// 분수 구경 화면의 표정과 꾸밈. 들어갈 때마다 지난번과 다른 조합이 나온다.
export const MOODS = 6; // 0 보통 · 1 활짝 · 2 졸린 · 3 반짝 · 4 윙크 · 5 깜짝
export const ADORNS = 7; // 0 없음 · 1 꽃관 · 2 리본 · 3 나비 · 4 새싹 · 5 반짝이 · 6 들꽃
export const LOOKS = MOODS * ADORNS;

export interface FountainLook { mood: number; adorn: number }

export function lookOf(code: number): FountainLook {
  const value = ((Math.trunc(code) % LOOKS) + LOOKS) % LOOKS;
  return { mood: value % MOODS, adorn: Math.floor(value / MOODS) % ADORNS };
}

// random 은 0 이상 1 미만의 수. 지난번 번호와 겹치지 않는다.
export function nextLook(previous: number, random: number): number {
  return (previous + 1 + Math.floor(random * (LOOKS - 1))) % LOOKS;
}
