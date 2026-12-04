// 정원 그림(가로 1200 × 세로 720) 위에서 식물·나무가 설 자리.
// 연못과 오솔길, 온실을 피해 손으로 고른 자리다. 순서는 '골고루 퍼져 보이는' 순서.
export const SCENE = { width: 1200, height: 720, horizon: 380 } as const;

export interface Slot {
  x: number;
  y: number;
}

export const PLANT_SLOTS: Slot[] = [
  { x: 200, y: 640 }, { x: 880, y: 470 }, { x: 450, y: 462 }, { x: 960, y: 570 },
  { x: 140, y: 545 }, { x: 595, y: 560 }, { x: 320, y: 665 }, { x: 1090, y: 470 },
  { x: 300, y: 410 }, { x: 800, y: 660 }, { x: 190, y: 462 }, { x: 1070, y: 590 },
  { x: 660, y: 412 }, { x: 440, y: 640 }, { x: 930, y: 680 }, { x: 560, y: 470 },
  { x: 90, y: 470 }, { x: 840, y: 560 }, { x: 390, y: 402 }, { x: 1060, y: 690 },
  { x: 80, y: 660 }, { x: 990, y: 480 }, { x: 300, y: 468 }, { x: 1160, y: 650 },
  { x: 720, y: 430 }, { x: 520, y: 690 }, { x: 470, y: 418 },
];

export const TREE_SLOTS: Slot[] = [
  { x: 150, y: 430 },
  { x: 1130, y: 560 },
  { x: 600, y: 392 },
  { x: 40, y: 600 },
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

// ── 무성한 정원(첫 화면 문 너머)용 들꽃 자리 ──
// 연못과 오솔길, 온실을 피해 격자에 살짝 흔들어 뿌린다. 같은 입력이면 늘 같은 자리.
export function insidePond(x: number, y: number): boolean {
  return ((x - 378) / 190) ** 2 + ((y - 540) / 70) ** 2 < 1;
}

export function onPath(x: number, y: number): boolean {
  const left = 540 + (720 - y) * (372 / 328);
  const right = 720 + (720 - y) * (228 / 328);
  return x > left - 14 && x < right + 14;
}

export function lushSpots(cols = 16, rows = 7): Slot[] {
  const spots: Slot[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = Math.round(20 + c * (1160 / (cols - 1)) + (((r * 7 + c * 13) % 9) - 4) * 6);
      const y = Math.round(410 + r * (300 / (rows - 1)) + (((r * 5 + c * 11) % 7) - 3) * 4);
      if (insidePond(x, y) || onPath(x, y)) continue;
      if (x > 800 && x < 1060 && y < 420) continue; // 온실 앞
      spots.push({ x, y });
    }
  }
  return spots;
}

// ── 정원의 뼈대: 장미 아치 · 꽃 덩어리 자리 (모든 정원에 늘 있는 장식) ──
export const FOUNTAIN = { x: 378, y: 540 } as const;

// 오솔길을 가로지르는 장미 아치 두 개 (가까운 것 · 먼 것)
export const ARCH_SPOTS: Slot[] = [
  { x: 790, y: 560 },
  { x: 896, y: 446 },
];

export interface MassSpot extends Slot {
  v: number; // 꽃 색 묶음
}

// 오솔길 양쪽 가장자리, 분수 둘레, 뒤쪽 울타리를 따라 꽃 덩어리를 둔다.
export function flowerMassSpots(): MassSpot[] {
  const spots: MassSpot[] = [];
  let v = 0;
  for (let y = 412; y <= 712; y += 34) {
    const left = 540 + (720 - y) * (372 / 328);
    const right = 720 + (720 - y) * (228 / 328);
    spots.push({ x: Math.round(left - 26), y, v: v++ }, { x: Math.round(right + 26), y: y + 10, v: v++ });
  }
  for (let a = 0; a < 360; a += 30) {
    const rad = (a * Math.PI) / 180;
    const x = Math.round(FOUNTAIN.x + 205 * Math.cos(rad));
    const y = Math.round(FOUNTAIN.y + 70 * Math.sin(rad));
    if (!onPath(x, y)) spots.push({ x, y, v: v++ });
  }
  for (let x = 20; x < 1200; x += 64) {
    const y = 394 + ((x * 7) % 9);
    if (x > 812 && x < 1048) continue; // 온실 앞은 비운다
    if (!onPath(x, y)) spots.push({ x, y, v: v++ });
  }
  return spots;
}
