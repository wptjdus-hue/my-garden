// 꿈의 씨앗을 품는 유리 온실. (0,0) 은 온실 바닥 가운데.
// 씨앗 화분은 children 으로 받아 유리 안쪽에 그린다(살 위에 창살이 겹쳐 '안'처럼 보이게).
import type { ReactNode } from "react";

const FRAME = "#F7F1E3";

export function Greenhouse({ night, winter, children }: { night: boolean; winter: boolean; children?: ReactNode }) {
  // 몸통: 폭 240, 벽 높이 100, 둥근 지붕 꼭대기 -178
  const body = "M-120 0 L-120 -100 C -120 -150 -60 -178 0 -178 C 60 -178 120 -150 120 -100 L120 0Z";
  return (
    <g>
      <ellipse cx="0" cy="4" rx="150" ry="14" fill="#3E4227" opacity="0.16" />
      {/* 유리와 안쪽 풀 */}
      <path d={body} fill="url(#glass)" />
      {night && <path d={body} fill="url(#greenhouse-light)" />}
      <g opacity="0.75">
        <ellipse cx="-78" cy="-22" rx="34" ry="26" fill="#8FAB72" />
        <ellipse cx="-50" cy="-40" rx="22" ry="30" fill="#7C9A63" />
        <ellipse cx="80" cy="-26" rx="30" ry="34" fill="#93AE77" />
        <ellipse cx="58" cy="-60" rx="18" ry="22" fill="#A6BD88" />
        <path d="M70 -70 q -8 -30 6 -56 M84 -64 q 10 -26 0 -50" stroke="#6F8A58" strokeWidth="2.5" fill="none" />
        <circle cx="-62" cy="-56" r="4" fill="#EDB3B5" />
        <circle cx="74" cy="-90" r="3.5" fill="#F2CFCF" />
      </g>
      {/* 선반 */}
      <rect x="-104" y="-30" width="208" height="5" rx="2" fill="#B89870" />
      {children}
      {/* 창살 */}
      <g stroke={FRAME} strokeWidth="3" fill="none" strokeLinejoin="round">
        <path d={body} strokeWidth="4.5" />
        <path d="M-120 -100 L120 -100" />
        {[-80, -40, 40, 80].map((x) => (
          <path key={x} d={`M${x} 0 L${x} -100`} />
        ))}
        <path d="M-80 -100 C -78 -140 -48 -166 -40 -170 M80 -100 C 78 -140 48 -166 40 -170 M-40 -100 L-40 -170 M40 -100 L40 -170 M0 -100 L0 -178" />
        <path d="M-120 -50 L-40 -50 M40 -50 L120 -50" strokeWidth="2" />
        {/* 문 */}
        <path d="M-24 0 L-24 -66 Q 0 -92 24 -66 L24 0" strokeWidth="3.5" />
        <path d="M0 -84 L0 0" strokeWidth="2" />
      </g>
      <circle cx="-6" cy="-34" r="2" fill="#C9A35C" />
      <circle cx="6" cy="-34" r="2" fill="#C9A35C" />
      {/* 꼭대기 장식 */}
      <path d="M0 -178 L0 -196" stroke={FRAME} strokeWidth="3" />
      <circle cx="0" cy="-199" r="4.5" fill={FRAME} />
      {/* 유리 반사광 */}
      <path d="M-104 -112 C -100 -140 -70 -160 -44 -166" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M-100 -88 L-86 -20" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
      {winter && <path d="M-118 -106 C -112 -150 -60 -182 0 -182 C 60 -182 112 -150 118 -106 C 90 -128 60 -170 0 -172 C -60 -170 -90 -128 -118 -106Z" fill="#FFFFFF" opacity="0.92" />}
    </g>
  );
}

// 온실 선반 위 씨앗 화분 하나. 꿈이 자라는 중이라는 뜻으로 작은 빛이 맺혀 있다.
export function SeedPot({ glow }: { glow: boolean }) {
  return (
    <g>
      <path d="M-9 -16 L9 -16 L6.5 0 L-6.5 0Z" fill="#C98F6A" />
      <rect x="-10.5" y="-19" width="21" height="4" rx="1.5" fill="#B57A57" />
      <path d="M0 -19 Q -1 -25 0 -30" stroke="#6F8A58" strokeWidth="1.5" fill="none" />
      <path d="M0 -27 q -6 -2 -7 -6 q 5 0 7 4Z M0 -28 q 6 -3 7 -7 q -5 0 -7 5Z" fill="#8FAB72" />
      <circle cx="0" cy="-34" r={glow ? 7 : 4.5} fill="url(#seed-glow)" />
    </g>
  );
}
