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

// ── 안개 낀 숲 ── 흐릿한 큰 나무 덩어리를 겹쳐 붓으로 칠한 듯한 배경을 만든다
export function MistyWoods({ land }: { land: LandColors }) {
  const [hi, mid, deep] = land.canopy;
  const back: [number, number, number][] = [
    [120, 250, 150], [330, 200, 130], [520, 236, 120], [700, 196, 140], [880, 226, 130], [1080, 240, 150],
    [600, 300, 170], [250, 320, 150], [960, 320, 160],
  ];
  const near: [number, number, number][] = [
    [30, 170, 170], [160, 80, 130], [70, 340, 150], [230, 250, 90],
    [1170, 160, 170], [1050, 70, 130], [1140, 340, 150], [980, 250, 90],
  ];
  const bushes: [number, number, number][] = Array.from({ length: 26 }, (_, i) => [i * 48, 384 + ((i * 13) % 11), 30 + ((i * 17) % 22)]);
  return (
    <g style={{ pointerEvents: "none" }}>
      <g filter="url(#woods-far)" opacity="0.7">
        {back.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={mid} />
            <circle cx={r2(x - r * 0.3)} cy={r2(y - r * 0.35)} r={r2(r * 0.6)} fill={hi} opacity="0.85" />
          </g>
        ))}
      </g>
      <g filter="url(#woods-near)">
        {near.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={deep} />
            <circle cx={r2(x + (x < 600 ? r * 0.25 : -r * 0.25))} cy={r2(y - r * 0.2)} r={r2(r * 0.7)} fill={mid} opacity="0.9" />
            <circle cx={r2(x + (x < 600 ? r * 0.4 : -r * 0.4))} cy={r2(y - r * 0.45)} r={r2(r * 0.35)} fill={hi} opacity="0.8" />
          </g>
        ))}
      </g>
      <g filter="url(#woods-bush)">
        {bushes.map(([x, y, r], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill={i % 3 === 0 ? deep : mid} />
            <circle cx={x - 6} cy={y - r * 0.4} r={r2(r * 0.45)} fill={hi} opacity="0.7" />
          </g>
        ))}
      </g>
    </g>
  );
}

// ── 덩굴 아치 ── 분수 뒤에 선 가는 쇠 아치. (0,0) 은 두 기둥 사이 땅, 폭 180, 높이 260
export function Trellis({ land }: { land: LandColors }) {
  const leaves: [number, number, number, number][] = [];
  for (let i = 0; i < 12; i++) {
    for (const side of [-90, 90]) leaves.push([side + ((i * 7) % 11) - 5, -10 - i * 14, 7 + (i % 3) * 2, i % 3]);
  }
  for (let a = 180; a <= 360; a += 9) {
    const rad = (a * Math.PI) / 180;
    leaves.push([r2(90 * Math.cos(rad) + ((a * 3) % 9) - 4), r2(-170 + 90 * Math.sin(rad) + ((a * 5) % 7) - 3), 8 + (a % 3) * 2, (a / 9) % 3 | 0]);
  }
  const greens = [land.canopy[2], land.canopy[1], land.canopy[0]];
  const blooms = ["#F6C9D6", "#FBE3EA", "#E9A3B9"];
  return (
    <g style={{ pointerEvents: "none" }}>
      {/* 아치 안쪽의 짙은 숲 그늘 → 분수가 또렷이 보인다 */}
      <path d="M-84 0 L-84 -170 A84 84 0 0 1 84 -170 L84 0Z" fill="#46604A" opacity="0.55" filter="url(#soft)" />
      <g stroke="#E8E1D0" strokeWidth="3.5" fill="none" opacity="0.9">
        <path d="M-90 0 L-90 -170 A90 90 0 0 1 90 -170 L90 0" />
        <path d="M-80 0 L-80 -170 A80 80 0 0 1 80 -170 L80 0" strokeWidth="1.6" />
      </g>
      <g opacity="0.92">
        {leaves.map(([x, y, r, c], i) => (
          <circle key={i} cx={x} cy={y} r={r} fill={greens[c]} />
        ))}
        {leaves
          .filter((_, i) => i % 3 === 0)
          .map(([x, y, r], i) => (
            <circle key={`b${i}`} cx={x + 2} cy={y - 2} r={r2(r * 0.5)} fill={blooms[i % 3]} />
          ))}
      </g>
    </g>
  );
}

// ── 수국 ── 작은 꽃잎이 모인 둥근 꽃송이 서너 개. v 는 색 묶음 번호
const HYDRANGEA = [
  ["#F6C9D6", "#E9A3B9", "#FBE3EA"],
  ["#C7D3EE", "#9FB2DE", "#E6ECF8"],
  ["#DCCBEA", "#BBA2D6", "#F1E8F7"],
  ["#FBF3EE", "#EBD9D4", "#FFFFFF"],
];
const HEADS: [number, number, number][] = [[-22, -24, 18], [20, -26, 17], [0, -40, 19], [-8, -14, 14], [26, -12, 13]];
const FLORETS: [number, number][] = [[0, 0], [-8, -4], [7, -5], [-5, 7], [6, 6], [-10, 4], [10, 1], [1, -10]];

export function Hydrangea({ v, land }: { v: number; land: LandColors }) {
  const [base, deep, light] = HYDRANGEA[v % HYDRANGEA.length];
  return (
    <g>
      <ellipse cx="0" cy="2" rx="44" ry="8" fill="#3E4A2F" opacity="0.14" />
      {[[-30, -6], [30, -6], [-14, -2], [14, -2], [0, -8]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="16" ry="9" fill={land.canopy[i % 2 === 0 ? 2 : 1]} transform={`rotate(${x / 2} ${x} ${y})`} />
      ))}
      {HEADS.slice(0, 3 + (v % 3)).map(([hx, hy, hr], h) => (
        <g key={h}>
          <circle cx={hx} cy={hy} r={hr} fill={deep} opacity="0.85" />
          {FLORETS.map(([fx, fy], i) => (
            <circle key={i} cx={r2(hx + fx * (hr / 14))} cy={r2(hy + fy * (hr / 14))} r={r2(hr * 0.36)} fill={i % 3 === 0 ? light : base} />
          ))}
          <circle cx={r2(hx - hr * 0.35)} cy={r2(hy - hr * 0.4)} r={r2(hr * 0.4)} fill="#FFFFFF" opacity="0.35" />
        </g>
      ))}
    </g>
  );
}

// ── 카메라 앞 큰 잎 ── 연못가에 늘어진 넓은 잎 (오른쪽 아래 모서리)
export function BigLeaves({ land, x, y, flip = false }: { land: LandColors; x: number; y: number; flip?: boolean }) {
  const leaves: [number, number, number, number][] = [
    [0, 0, -30, 70], [-60, 10, -60, 60], [-30, -40, -10, 64], [40, -30, 20, 58], [-100, 30, -80, 50], [10, -70, 5, 50],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`} filter="url(#frame-blur)" style={{ pointerEvents: "none" }}>
      {leaves.map(([lx, ly, rot, len], i) => (
        <g key={i} transform={`translate(${lx} ${ly}) rotate(${rot})`}>
          <path d={`M0 0 C ${-len * 0.45} ${-len * 0.4} ${-len * 0.3} ${-len} 0 ${-len * 1.1} C ${len * 0.3} ${-len} ${len * 0.45} ${-len * 0.4} 0 0Z`} fill={land.canopy[i % 2 === 0 ? 1 : 2]} />
          <path d={`M0 0 L0 ${-len * 1.05}`} stroke={land.canopy[0]} strokeWidth="1.6" opacity="0.8" />
          <path d={`M0 0 C ${-len * 0.3} ${-len * 0.4} ${-len * 0.2} ${-len * 0.9} 0 ${-len * 1.05}Z`} fill="#F4F7C6" opacity="0.18" />
        </g>
      ))}
    </g>
  );
}
