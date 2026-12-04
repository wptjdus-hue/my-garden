// 정원에 사는 작은 요정. 고를 수 없는 장식이다.
// 둥실 떠오르고(g-bob) 날개를 파닥이며(g-flutter) 정원이 살아 있다는 느낌을 준다.

interface Props {
  x: number;
  y: number; // 발끝 자리
  s?: number;
  dress: string;
  hair: string;
  delay?: number;
  flying?: boolean; // 날고 있으면 더 크게 오르내린다
}

export function Fairy({ x, y, s = 1, dress, hair, delay = 0, flying = false }: Props) {
  const skin = "#F7DCCB";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={{ pointerEvents: "none" }}>
      <g className={flying ? "g-bob-high" : "g-bob"} style={{ animationDelay: `${-delay}s` }}>
        <circle cx="0" cy="-14" r="20" fill="url(#fairy-glow)" />
        {/* 날개 */}
        <g className="g-flutter" style={{ animationDelay: `${-delay * 0.3}s` }}>
          <ellipse cx="-9" cy="-20" rx="8" ry="13" transform="rotate(-28 -9 -20)" fill="#F7EEFF" opacity="0.6" stroke="#FFFFFF" strokeWidth="0.6" />
          <ellipse cx="9" cy="-20" rx="8" ry="13" transform="rotate(28 9 -20)" fill="#F7EEFF" opacity="0.6" stroke="#FFFFFF" strokeWidth="0.6" />
          <ellipse cx="-7" cy="-9" rx="5" ry="7" transform="rotate(30 -7 -9)" fill="#FBE6F0" opacity="0.55" />
          <ellipse cx="7" cy="-9" rx="5" ry="7" transform="rotate(-30 7 -9)" fill="#FBE6F0" opacity="0.55" />
        </g>
        {/* 다리 · 팔 */}
        <g stroke={skin} strokeWidth="1.6" strokeLinecap="round">
          <line x1="-1.5" y1="-4" x2={flying ? -4 : -2} y2={flying ? 2 : 5} />
          <line x1="1.5" y1="-4" x2={flying ? 3 : 2.5} y2={flying ? 4 : 5} />
          <line x1="-3" y1="-15" x2="-8" y2={flying ? -22 : -10} />
          <line x1="3" y1="-15" x2="8" y2={flying ? -22 : -10} />
        </g>
        {/* 옷 · 얼굴 · 머리 */}
        <path d="M-3 -16 L3 -16 L7 -4 Q0 -2 -7 -4Z" fill={dress} />
        <circle cx="0" cy="-20" r="4.2" fill={skin} />
        <path d="M-4.6 -20 Q-4 -26 0 -25.5 Q4 -26 4.6 -20 Q3 -23 0 -23 Q-3 -23 -4.6 -20Z" fill={hair} />
        <circle cx="0" cy="-26.5" r="2" fill={hair} />
      </g>
    </g>
  );
}
