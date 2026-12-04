// 정원 장면의 '배경 소품'들. 동화책 회화 느낌(햇살 번짐 · 먼 곳 흐림 · 무성한 꽃 덩어리)을 내는 조각.
// 모두 고를 수 없는 장식이고, 위치는 고정값이라 늘 같은 그림이 나온다.
import type { LandColors } from "@/lib/palette";

const r2 = (n: number) => Math.round(n * 100) / 100;

// ── 뭉게구름 ── (아래쪽은 푸른 그늘, 위쪽은 햇빛)
export function Cumulus({ x, y, s = 1, dim = false }: { x: number; y: number; s?: number; dim?: boolean }) {
  const puffs: [number, number, number][] = [
    [-70, 0, 34], [-36, -18, 42], [6, -34, 52], [52, -16, 40], [86, 2, 30], [20, 6, 46], [-20, 8, 38],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dim ? 0.12 : 1} filter="url(#cloud-soft)">
      <g fill="#D9E5EE">
        {puffs.map(([px, py, r], i) => (
          <circle key={i} cx={px + 4} cy={py + 10} r={r} />
        ))}
      </g>
      <g fill="#FFFFFF">
        {puffs.map(([px, py, r], i) => (
          <circle key={i} cx={px} cy={py} r={r * 0.94} />
        ))}
      </g>
      <g fill="#FFF8E6" opacity="0.8">
        {puffs.slice(1, 4).map(([px, py, r], i) => (
          <circle key={i} cx={px - 6} cy={py - 8} r={r * 0.55} />
        ))}
      </g>
    </g>
  );
}

// ── 멀리 선 사이프러스 (안개에 묻혀 푸르스름) ──
export function Cypress({ x, y, h, color }: { x: number; y: number; h: number; color: string }) {
  const w = h * 0.13;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0 C ${-w * 1.2} ${-h * 0.2} ${-w} ${-h * 0.7} 0 ${-h} C ${w} ${-h * 0.7} ${w * 1.2} ${-h * 0.2} 0 0Z`} fill={color} />
      <path d={`M${-w * 0.2} ${-h * 0.15} C ${-w * 0.8} ${-h * 0.4} ${-w * 0.6} ${-h * 0.75} 0 ${-h * 0.95}`} stroke="#FFFBE8" strokeOpacity="0.25" strokeWidth={w * 0.35} fill="none" />
    </g>
  );
}

// ── 대리석 분수 ── (0,0) 은 아래 수반 한가운데
export function FountainArt({ night }: { night: boolean }) {
  const water = night ? "#DCE6F5" : "#FFFFFF";
  const curtains = [-42, -30, -16, 16, 30, 42];
  const lower = [-76, -64, -50, 50, 64, 76];
  return (
    <g>
      <ellipse cx="0" cy="14" rx="190" ry="56" fill="#3E4A2F" opacity="0.16" />
      {/* 수반 */}
      <path d="M-172 0 A172 50 0 0 0 172 0 L172 18 A172 50 0 0 1 -172 18Z" fill="#D9D0BF" />
      <ellipse rx="172" ry="50" fill="url(#marble-top)" stroke="#CDC3AF" strokeWidth="2" />
      <ellipse cy="-1" rx="154" ry="42" fill="url(#pond)" />
      <ellipse cx="-40" cy="-12" rx="70" ry="10" fill="#FFFFFF" opacity={night ? 0.1 : 0.35} filter="url(#soft)" />
      {[
        [-34, 6, 0], [42, -8, 1.3], [0, 10, 2.4],
      ].map(([x, y, d], i) => (
        <ellipse key={i} className="g-ripple" style={{ animationDelay: `${d}s` }} cx={x} cy={y} rx="26" ry="7" fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
      ))}
      {/* 기둥과 아래 접시 */}
      <path d="M-24 -2 L24 -2 L15 -60 L-15 -60Z" fill="url(#marble)" />
      <path d="M-80 -62 Q 0 -26 80 -62Z" fill="#DDD4C3" />
      <ellipse cy="-62" rx="80" ry="16" fill="url(#marble-top)" stroke="#CDC3AF" strokeWidth="1.5" />
      <ellipse cy="-63" rx="69" ry="11" fill="#BFE0DF" />
      {/* 가운데 기둥과 위 접시 */}
      <path d="M-10 -66 L10 -66 L6 -112 L-6 -112Z" fill="url(#marble)" />
      <path d="M-46 -113 Q 0 -90 46 -113Z" fill="#DDD4C3" />
      <ellipse cy="-113" rx="46" ry="9.5" fill="url(#marble-top)" stroke="#CDC3AF" strokeWidth="1.2" />
      <ellipse cy="-114" rx="38" ry="6" fill="#C8E6E4" />
      {/* 꼭대기 장식 */}
      <path d="M-5 -116 L5 -116 L3.5 -140 L-3.5 -140Z" fill="url(#marble)" />
      <ellipse cy="-142" rx="9" ry="4" fill="#EFE8DB" />
      <path d="M-6 -144 Q 0 -164 6 -144Z" fill="#F4EEE3" />
      {/* 흐르는 물 */}
      <g stroke={water} strokeLinecap="round" fill="none" opacity="0.8">
        <path className="g-fall" d="M0 -160 Q -22 -176 -38 -116" strokeWidth="2" />
        <path className="g-fall" d="M0 -160 Q 22 -176 38 -116" strokeWidth="2" />
        <path className="g-fall" d="M0 -166 L0 -150" strokeWidth="2.4" />
        {curtains.map((x) => (
          <path key={x} className="g-fall" style={{ animationDelay: `${-Math.abs(x) / 60}s` }} d={`M${x} -112 Q ${r2(x * 1.12)} -92 ${r2(x * 1.16)} -66`} strokeWidth="1.8" />
        ))}
        {lower.map((x) => (
          <path key={x} className="g-fall" style={{ animationDelay: `${-Math.abs(x) / 80}s` }} d={`M${x} -60 Q ${r2(x * 1.18)} -30 ${r2(x * 1.26)} 2`} strokeWidth="2" />
        ))}
      </g>
      {/* 물보라 */}
      <g fill="#FFFFFF" opacity="0.5" filter="url(#soft)">
        <ellipse cy="-66" rx="60" ry="8" />
        <ellipse cy="0" rx="110" ry="12" />
      </g>
    </g>
  );
}

// ── 장미 아치 ── (0,0) 은 두 기둥 사이 땅. 폭 150, 높이 약 190
export function RoseArch({ land }: { land: LandColors }) {
  const greens = [land.canopy[2], land.canopy[1], land.canopy[0]];
  const leaves: [number, number, number, number][] = [];
  const roses: [number, number, number, number][] = [];
  // 기둥을 타고 오르는 잎
  for (let i = 0; i < 11; i++) {
    const y = -8 - i * 12;
    for (const side of [-71, 71]) {
      leaves.push([side + ((i * 7) % 9) - 4, y, 9 + (i % 3) * 2, i % 3]);
      if (i % 3 === 1) roses.push([side + ((i * 5) % 11) - 5, y - 4, 4 + (i % 2), i % 4]);
    }
  }
  // 아치 위
  for (let a = 180; a <= 360; a += 11) {
    const rad = (a * Math.PI) / 180;
    const x = r2(71 * Math.cos(rad));
    const y = r2(-132 + 62 * Math.sin(rad));
    leaves.push([x, y, 12 + (a % 3) * 2, (a / 11) % 3 | 0]);
    roses.push([r2(x + ((a * 3) % 9) - 4), r2(y - 5), 4.5 + (a % 2), (a / 11) % 4 | 0]);
  }
  const roseColors = ["#F2B8BC", "#FBD3C2", "#FFF4EE", "#EE9EA8"];
  return (
    <g>
      <ellipse cx="0" cy="4" rx="96" ry="12" fill="#3E4A2F" opacity="0.15" />
      <g fill="#F6F2E9" stroke="#D8CFBE" strokeWidth="1.2">
        <rect x="-75" y="-132" width="8" height="134" rx="2" />
        <rect x="67" y="-132" width="8" height="134" rx="2" />
      </g>
      <path d="M-71 -132 A71 62 0 0 1 71 -132" stroke="#F6F2E9" strokeWidth="7" fill="none" />
      {leaves.map(([x, y, r, c], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={greens[c]} />
      ))}
      {leaves
        .filter((_, i) => i % 2 === 0)
        .map(([x, y, r], i) => (
          <circle key={`h${i}`} cx={x - r * 0.3} cy={y - r * 0.35} r={r * 0.45} fill="#F3F6C8" opacity="0.35" />
        ))}
      {roses.map(([x, y, r, c], i) => (
        <g key={`r${i}`}>
          <circle cx={x} cy={y} r={r} fill={roseColors[c]} />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.45} fill="#FFFFFF" opacity="0.55" />
        </g>
      ))}
    </g>
  );
}

// ── 꽃 덩어리 ── 초록 둔덕 위에 작은 꽃이 소복이. v 는 색 묶음 번호
const MASS_COLORS = [
  ["#F4B6B8", "#F7CDB4", "#FFF3EC", "#EE9EA8"],
  ["#B9A7DC", "#9DB5E3", "#E8E1F5", "#C7B4E8"],
  ["#F5C26B", "#EF9A7A", "#FFF1C7", "#F7B98E"],
  ["#FFFFFF", "#F6D3D8", "#F9E7C8", "#FBE1E6"],
];

export function FlowerMass({ v, land }: { v: number; land: LandColors }) {
  const colors = MASS_COLORS[v % MASS_COLORS.length];
  return (
    <g>
      <ellipse cx="0" cy="2" rx="34" ry="7" fill="#3E4A2F" opacity="0.14" />
      <circle cx="-18" cy="-10" r="15" fill={land.canopy[2]} />
      <circle cx="18" cy="-10" r="15" fill={land.canopy[2]} />
      <circle cx="0" cy="-18" r="17" fill={land.canopy[1]} />
      <circle cx="-8" cy="-26" r="10" fill={land.canopy[0]} />
      {Array.from({ length: 26 }, (_, i) => {
        const x = ((i * 37) % 44) - 22;
        const y = -(4 + ((i * 23) % 30));
        return <circle key={i} cx={x} cy={y} r={2.2 + (i % 3) * 0.7} fill={colors[i % 4]} />;
      })}
      <circle cx="-10" cy="-28" r="7" fill="#FFFDF0" opacity="0.25" />
    </g>
  );
}

// ── 앞쪽에 드리운 나뭇가지 (화면 위 양쪽 모서리) ── 살짝 흐려서 카메라 앞에 있는 느낌
export function FrameBranches({ land, width }: { land: LandColors; width: number }) {
  const cluster = (pts: [number, number, number][], key: string) =>
    pts.map(([x, y, r], i) => (
      <g key={`${key}${i}`}>
        <circle cx={x} cy={y} r={r} fill={land.canopy[i % 2 === 0 ? 2 : 1]} />
        <circle cx={x - r * 0.25} cy={y + r * 0.3} r={r * 0.6} fill={land.canopy[0]} opacity="0.7" />
        <circle cx={x - r * 0.3} cy={y + r * 0.45} r={r * 0.25} fill="#F4F7C6" opacity="0.5" />
      </g>
    ));
  const left: [number, number, number][] = [
    [-10, -10, 70], [70, -20, 56], [140, 10, 40], [40, 50, 44], [-20, 80, 46], [190, 30, 26], [110, 60, 28], [230, 44, 18],
  ];
  const right: [number, number, number][] = [
    [width + 10, -6, 76], [width - 80, -16, 52], [width - 150, 14, 34], [width - 40, 62, 46], [width + 6, 110, 40], [width - 200, 26, 22], [width - 110, 56, 26],
  ];
  const blossoms = (pts: [number, number, number][], key: string) =>
    pts.flatMap(([x, y, r], i) =>
      [0, 1, 2].map((j) => (
        <circle key={`${key}${i}-${j}`} cx={r2(x + ((j * 29 + i * 13) % (r + 1)) - r / 2)} cy={r2(y + r * 0.4 + ((j * 17) % 20) - 10)} r={2.6 + (j % 2)} fill={land.blossom ?? "#FBEFD8"} opacity="0.9" />
      )),
    );
  return (
    <g filter="url(#frame-blur)" style={{ pointerEvents: "none" }}>
      <path d="M-20 30 C 60 20 140 40 250 46" stroke="#5E4C3A" strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d={`M${width + 20} 40 C ${width - 60} 30 ${width - 140} 34 ${width - 220} 30`} stroke="#5E4C3A" strokeWidth="7" fill="none" strokeLinecap="round" />
      {cluster(left, "l")}
      {cluster(right, "r")}
      {blossoms(left, "lb")}
      {blossoms(right, "rb")}
    </g>
  );
}

// ── 카메라 바로 앞 흐릿한 꽃 (아래 양쪽) ──
export function ForegroundBokeh({ width, height }: { width: number; height: number }) {
  const dots: [number, number, number, string][] = [
    [30, height - 20, 46, "#F2B8BC"], [100, height + 6, 40, "#FFF1C7"], [-10, height - 70, 36, "#9DB5E3"],
    [width - 40, height - 24, 50, "#F7CDB4"], [width - 120, height + 4, 38, "#EE9EA8"], [width + 6, height - 80, 34, "#FFFFFF"],
  ];
  return (
    <g filter="url(#bokeh)" opacity="0.75" style={{ pointerEvents: "none" }}>
      {dots.map(([x, y, r, c], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={c} />
      ))}
    </g>
  );
}
