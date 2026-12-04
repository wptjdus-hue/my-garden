// 정원 그림(가로 1200 × 세로 720) 위에서 식물·나무가 설 자리.
// 연못과 오솔길, 온실을 피해 손으로 고른 자리다. 순서는 '골고루 퍼져 보이는' 순서.
export const SCENE = { width: 1200, height: 720, horizon: 380 } as const;

export interface Slot {
  x: number;
  y: number;
}

export const PLANT_SLOTS: Slot[] = [
  { x: 200, y: 610 }, { x: 900, y: 500 }, { x: 380, y: 460 }, { x: 980, y: 590 },
  { x: 130, y: 520 }, { x: 840, y: 450 }, { x: 300, y: 560 }, { x: 1100, y: 480 },
  { x: 300, y: 410 }, { x: 880, y: 600 }, { x: 200, y: 460 }, { x: 1080, y: 600 },
  { x: 780, y: 430 }, { x: 420, y: 520 }, { x: 1060, y: 650 }, { x: 820, y: 500 },
  { x: 60, y: 470 }, { x: 960, y: 520 }, { x: 400, y: 410 }, { x: 60, y: 690 },
  { x: 1170, y: 620 }, { x: 240, y: 520 }, { x: 1140, y: 680 }, { x: 1050, y: 520 },
  { x: 340, y: 500 }, { x: 90, y: 580 }, { x: 1160, y: 440 },
];

export const TREE_SLOTS: Slot[] = [
  { x: 150, y: 440 },
  { x: 1130, y: 560 },
  { x: 860, y: 405 },
  { x: 40, y: 610 },
];

// 멀수록(위쪽일수록) 작게 그려 깊이감을 준다.
export function depthScale(y: number): number {
  const t = (y - SCENE.horizon) / (SCENE.height - SCENE.horizon);
  return Math.min(1.6, Math.max(0.65, 0.72 + t * 0.85));
}

export interface Placed<T> extends Slot {
  item: T;
  scale: number;
}

// 오래된 것부터 자리를 준다. 자리가 모자라면 살짝 비켜서 한 바퀴 더 돈다.
// 같은 입력이면 늘 같은 자리 → 정원이 열 때마다 뒤바뀌지 않는다.
export function placeItems<T extends { plantedAt: string; id: string }>(
  items: T[],
  slots: Slot[],
): Placed<T>[] {
  if (slots.length === 0) return [];
  const sorted = [...items].sort(
    (a, b) => a.plantedAt.localeCompare(b.plantedAt) || a.id.localeCompare(b.id),
  );
  const placed = sorted.map((item, i) => {
    const slot = slots[i % slots.length];
    const round = Math.floor(i / slots.length);
    const x = slot.x + round * 22;
    const y = slot.y + round * 12;
    return { item, x, y, scale: depthScale(y) };
  });
  // 가까운 것이 앞에 오도록 위에서 아래 순서로 그린다.
  return placed.sort((a, b) => a.y - b.y);
}

// ── 정원의 뼈대: 앞쪽 연못 · 가운데 돌다리와 계단 위 분수 · 오른쪽 뒤 온실 ──
// 꽃과 나무는 이 자리들을 피해서 선다.

// 연못 윗선: 가운데가 가장 높고 양옆으로 내려가 둑이 생긴다
export function pondTop(x: number): number {
  return 612 + 0.0004 * (x - 600) ** 2;
}

export function insidePond(x: number, y: number): boolean {
  return y > pondTop(x) - 8;
}

export const FOUNTAIN = { x: 600, y: 505 } as const;
export const TRELLIS = { x: 600, y: 470 } as const;
export const GREENHOUSE = { x: 1060, y: 412 } as const;

// 분수·계단·돌다리가 차지하는 가운데
export function inCenter(x: number, y: number): boolean {
  return (x > 440 && x < 760 && y > 380 && y < 620) || (x > 350 && x < 850 && y > 528 && y < 640);
}

function nearGreenhouse(x: number, y: number): boolean {
  return x > 975 && x < 1145 && y < 425;
}

// 꽃·나무를 심을 수 있는 땅
export function isOpenGround(x: number, y: number): boolean {
  return y >= 392 && y <= SCENE.height && !insidePond(x, y) && !inCenter(x, y) && !nearGreenhouse(x, y);
}

// ── 무성한 정원(첫 화면 문 너머)용 들꽃 자리 ── 격자에 살짝 흔들어 뿌린다. 같은 입력이면 늘 같은 자리.
export function lushSpots(cols = 16, rows = 7): Slot[] {
  const spots: Slot[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = Math.round(20 + c * (1160 / (cols - 1)) + (((r * 7 + c * 13) % 9) - 4) * 6);
      const y = Math.round(410 + r * (300 / (rows - 1)) + (((r * 5 + c * 11) % 7) - 3) * 4);
      if (isOpenGround(x, y)) spots.push({ x, y });
    }
  }
  return spots;
}

export interface MassSpot extends Slot {
  v: number; // 꽃 색 묶음
}

// 수국·꽃 덩어리: 연못 둑, 분수 양옆, 뒤쪽 울타리를 따라
export function flowerMassSpots(): MassSpot[] {
  const raw: Slot[] = [];
  for (let x = 20; x <= 1180; x += 46) {
    raw.push({ x, y: Math.round(Math.min(704, pondTop(x) - 14)) });
  }
  raw.push({ x: 425, y: 470 }, { x: 775, y: 470 }, { x: 410, y: 515 }, { x: 790, y: 515 }, { x: 452, y: 420 }, { x: 748, y: 420 });
  for (let x = 30; x < 1200; x += 70) raw.push({ x, y: 398 + ((x * 7) % 9) });
  return raw.filter((s) => isOpenGround(s.x, s.y)).map((s, v) => ({ ...s, v }));
}

// 활동(기록·물 주기)이 쌓인 만큼만 꽃 무더기를 보여 준다. 처음엔 비어 있고 흩어진 순서로 채워진다.
export const FULL_SOIL = 24;
export function bloomedSpots<T extends { v: number }>(spots: T[], soil: number): T[] {
  const count = Math.min(spots.length, Math.ceil((spots.length * Math.max(0, soil)) / FULL_SOIL));
  const order = [...spots].sort((a, b) => ((a.v * 37) % 101) - ((b.v * 37) % 101) || a.v - b.v);
  return order.slice(0, count);
}
