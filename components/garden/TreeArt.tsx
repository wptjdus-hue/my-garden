// 기억의 나무. (0,0) 이 뿌리. 잎 덩어리를 겹쳐 그려 수채화 같은 결을 낸다.
// 가지 끝에 작은 등불이 달려 있다 — 기억이 머무는 자리.
import type { LandColors } from "@/lib/palette";

// 잎 덩어리 위치 [x, y, 반지름, 색 번호(0 밝음 ~ 2 어두움)]. 고정값이라 매번 같은 모양.
const CANOPY: [number, number, number, 0 | 1 | 2][] = [
  [-46, -150, 38, 2], [44, -146, 40, 2], [0, -120, 42, 2],
  [-60, -190, 36, 1], [58, -196, 38, 1], [-20, -170, 46, 1], [26, -178, 44, 1],
  [-34, -226, 38, 1], [30, -232, 40, 1], [0, -258, 36, 0],
  [-50, -208, 26, 0], [40, -214, 28, 0], [-8, -212, 34, 0], [16, -246, 24, 0],
];

export function TreeArt({ land, night, winter }: { land: LandColors; night: boolean; winter: boolean }) {
  const [c0, c1, c2] = land.canopy;
  const colors = [c0, c1, c2];
  return (
    <g>
      <ellipse cx="6" cy="2" rx="70" ry="12" fill="#3E4227" opacity="0.18" />
      {/* 줄기와 가지 */}
      <path
        d="M-12 0 C -8 -40 -14 -80 -6 -118 C -30 -140 -48 -150 -62 -176 M -6 -118 C 2 -150 -4 -190 0 -230 M 4 -96 C 20 -126 40 -140 56 -170 M-12 0 L 12 0 C 6 -40 10 -70 4 -96"
        stroke="url(#bark)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M-14 2 Q -22 -2 -30 4 M12 2 Q 22 -2 30 5" stroke="#6E5B45" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* 잎 */}
      <g className="g-sway" style={{ animationDuration: "9s" }}>
        {CANOPY.map(([x, y, r, c], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${r / 35}) rotate(${(i * 37) % 90 - 45})`}>
            <path
              d="M-37 3 Q-40-9-28-16 Q-28-31-12-33 Q1-42 12-32 Q27-35 30-23 Q43-15 36-1 Q42 11 27 16 Q26 32 10 30 Q-3 39-15 28 Q-31 31-31 17Z"
              fill={colors[c]}
              opacity={0.63}
            />
            <path d="M-28-11 Q-25-27-11-24 Q0-35 10-24 Q19-27 24-16 Q10-21 3-13 Q-9-19-16-10Z" fill={c0} opacity={night ? 0.22 : 0.48} />
            <path d="M-28 9 Q-18 16-10 10 Q3 21 13 13 Q23 18 31 6 Q28 22 17 24 Q1 32-10 24 Q-24 25-28 9Z" fill={c2} opacity="0.25" />
            {land.blossom && (
              <path
                d={winter
                  ? "M-28-12 Q-24-24-14-23 Q-7-32 1-26 Q10-32 16-23 Q26-23 28-13 Q17-17 10-11 Q0-16-8-9 Q-18-15-28-12Z"
                  : "M-17-14 q-3-5 1-6 q6-2 4 4 q-1 4-5 2 M8-20 q-3-4 1-6 q5 0 4 4 q-2 3-5 2 M17 1 q-3-4 1-5 q4-1 4 3 q-2 3-5 2"}
                fill={land.blossom}
                opacity={winter ? 0.48 : 0.72}
              />
            )}
          </g>
        ))}
        <path d="M46 -168 L46 -150" stroke="#6E5B45" strokeWidth="1" />
        <circle cx="46" cy="-144" r={night ? 16 : 10} fill="url(#lantern-glow)" />
        <rect x="41" y="-150" width="10" height="12" rx="3" fill="#F6E3B4" stroke="#B88E4A" strokeWidth="1" />
      </g>
    </g>
  );
}
