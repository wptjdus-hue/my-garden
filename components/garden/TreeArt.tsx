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
          <circle key={i} cx={x} cy={y} r={r} fill={colors[c]} opacity={winter ? 0.88 : 0.96} />
        ))}
        {/* 빛 받는 쪽 하이라이트 */}
        <circle cx="-24" cy="-238" r="30" fill="#FFF6DA" opacity={night ? 0.04 : 0.18} />
        {land.blossom &&
          CANOPY.filter((_, i) => i % 2 === 0 || winter).map(([x, y, r], i) => (
            <g key={i} fill={land.blossom!} opacity={winter ? 0.95 : 0.9}>
              {winter ? (
                <ellipse cx={x} cy={y - r * 0.7} rx={r * 0.7} ry={r * 0.22} />
              ) : (
                <>
                  <circle cx={x - r * 0.4} cy={y - r * 0.2} r="3.2" />
                  <circle cx={x + r * 0.3} cy={y + r * 0.1} r="2.6" />
                  <circle cx={x} cy={y - r * 0.55} r="2.2" />
                </>
              )}
            </g>
          ))}
        {/* 기억의 등불 */}
        <path d="M46 -168 L46 -150" stroke="#6E5B45" strokeWidth="1" />
        <circle cx="46" cy="-144" r={night ? 16 : 10} fill="url(#lantern-glow)" />
        <rect x="41" y="-150" width="10" height="12" rx="3" fill="#F6E3B4" stroke="#B88E4A" strokeWidth="1" />
      </g>
    </g>
  );
}
