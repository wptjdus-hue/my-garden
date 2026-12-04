// 정원 가운데 물의 길: 계단 위 분수 → 돌다리 아래 작은 폭포 → 앞쪽의 잔잔한 연못.
// 모두 고를 수 없는 장식이고 위치는 고정값이다. (연못 모양은 lib/layout 의 pondTop 과 같다)
import { pondTop, SCENE } from "@/lib/layout";

const r2 = (n: number) => Math.round(n * 100) / 100;

// 연못 윗선을 따라 그린 모양 (양옆은 둑이라 그림 밖으로 내려간다)
const LAKE_PATH = (() => {
  const pts: string[] = [];
  for (let x = 0; x <= SCENE.width; x += 40) pts.push(`${x} ${r2(pondTop(x))}`);
  return `M${pts.join(" L")} L${SCENE.width} ${SCENE.height + 60} L0 ${SCENE.height + 60}Z`;
})();

// ── 분수 아래 돌계단 ── (0,0) 은 분수 수반 아래 가운데
export function StoneSteps({ night }: { night: boolean }) {
  const face = night ? "#9C978A" : "#D8CFBF";
  const top = night ? "#B5B0A2" : "#EEE7DA";
  const steps = [0, 1, 2, 3, 4];
  return (
    <g>
      {steps.map((i) => {
        const w = 120 + i * 18;
        const y = 2 + i * 12;
        return (
          <g key={i}>
            <rect x={-w} y={y} width={w * 2} height="12" rx="2" fill={face} />
            <rect x={-w} y={y} width={w * 2} height="3.5" rx="1.5" fill={top} />
          </g>
        );
      })}
      {/* 계단 틈의 이끼 */}
      <g fill="#8DAA6A" opacity="0.7">
        {[[-126, 14], [118, 26], [-150, 50], [140, 62], [-60, 38], [70, 50]].map(([x, y], i) => (
          <ellipse key={i} cx={x} cy={y} rx="10" ry="3" />
        ))}
      </g>
    </g>
  );
}

// ── 앞쪽 연못 ── 하늘빛 물 · 둑의 꽃이 비친 그림자 · 반짝이는 물결
export function Lake({ night }: { night: boolean }) {
  const reflections: [number, number, number, string][] = [
    [120, 690, 70, "#F2B8C6"], [290, 660, 60, "#F6CAD4"], [1000, 662, 70, "#F2B8C6"], [1110, 700, 60, "#DCC8EA"],
    [430, 650, 90, "#9DBF84"], [780, 650, 90, "#9DBF84"], [600, 670, 150, "#E7DFCF"],
  ];
  return (
    <g>
      <defs>
        <clipPath id="lake-clip">
          <path d={LAKE_PATH} />
        </clipPath>
      </defs>
      <path d={LAKE_PATH} fill="url(#lake)" />
      <g clipPath="url(#lake-clip)">
        {/* 둑의 꽃·나무·다리가 물에 비친 모습: 세로로 길게 번진 색 */}
        <g filter="url(#reflect)" opacity={night ? 0.25 : 0.55}>
          {reflections.map(([x, y, w, c], i) => (
            <ellipse key={i} cx={x} cy={y} rx={w} ry="46" fill={c} />
          ))}
        </g>
        {/* 둑 바로 아래 그늘 */}
        <path d={LAKE_PATH} fill="none" stroke="#4E6B5E" strokeWidth="10" opacity="0.18" filter="url(#soft)" />
        {/* 반짝이는 물결 */}
        <g stroke="#FFFFFF" strokeLinecap="round" opacity={night ? 0.25 : 0.7}>
          {Array.from({ length: 34 }, (_, i) => {
            const x = 40 + ((i * 337) % 1120);
            const y = 628 + ((i * 53) % 92);
            const w = 10 + (i % 4) * 7;
            return <line key={i} className="g-shimmer" style={{ animationDelay: `${-(i % 6) * 0.8}s` }} x1={x} y1={y} x2={x + w} y2={y} strokeWidth={1.4 + (i % 2)} />;
          })}
        </g>
        {/* 연잎 */}
        <g fill="#7FA866" opacity="0.85">
          {[[250, 700, 16], [290, 712, 11], [930, 694, 15], [960, 712, 10], [1040, 690, 12]].map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y} m${-r} 0 a${r} ${r * 0.4} 0 1 0 ${r * 2} 0 L${x} ${y} Z`} />
          ))}
        </g>
      </g>
    </g>
  );
}

// ── 돌다리와 그 아래 작은 폭포 ── 연못 위를 낮게 건너는 둥근 다리
export function StoneBridge({ night }: { night: boolean }) {
  const water = night ? "#DCE6F5" : "#FFFFFF";
  return (
    <g>
      {/* 다리 아래 그늘진 틈과 폭포 */}
      <path d="M438 634 Q600 566 762 634Z" fill="#4F6A60" opacity="0.55" />
      <g stroke={water} strokeLinecap="round" opacity="0.85">
        {Array.from({ length: 26 }, (_, i) => {
          const x = 452 + i * 12;
          const top = r2(634 - 2 * ((x - 438) / 324) * (1 - (x - 438) / 324) * 68 + 4);
          return <line key={i} className="g-fall" style={{ animationDelay: `${-(i % 5) * 0.17}s` }} x1={x} y1={top} x2={x + (i % 3) - 1} y2="652" strokeWidth={1.6 + (i % 3) * 0.5} />;
        })}
      </g>
      <g fill="#FFFFFF" filter="url(#soft)" opacity={night ? 0.3 : 0.75}>
        <ellipse cx="600" cy="652" rx="170" ry="12" />
        <ellipse cx="540" cy="660" rx="60" ry="8" />
        <ellipse cx="680" cy="660" rx="60" ry="8" />
      </g>
      {/* 다리 몸통 */}
      <path d="M350 616 Q600 518 850 616 L850 634 L762 634 Q600 566 438 634 L350 634Z" fill="url(#stone)" />
      {/* 난간 윗면 */}
      <path d="M346 618 Q600 512 854 618 L854 610 Q600 504 346 610Z" fill={night ? "#B8B2A4" : "#F1EBDF"} />
      {/* 돌 이음매 */}
      <g stroke="#A99D87" strokeWidth="1" opacity="0.55" fill="none">
        <path d="M400 614 L404 632" />
        <path d="M470 590 L474 614" />
        <path d="M540 574 L542 592" />
        <path d="M660 574 L658 592" />
        <path d="M730 590 L726 614" />
        <path d="M800 614 L796 632" />
        <path d="M380 624 Q600 538 820 624" />
      </g>
      {/* 이끼 */}
      <g fill="#8DAA6A" opacity="0.75">
        {[[372, 612, 14], [430, 596, 10], [770, 596, 12], [828, 612, 16], [600, 560, 9], [690, 572, 7]].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.35} />
        ))}
      </g>
    </g>
  );
}
