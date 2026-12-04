// 같은 연못 정원 바탕 위에서 "꽃이 가득한 온실 정원"과 "탁 트인 넓은 정원"을 서로 다르게 보이게 하는 덧그림.
const FRAME = "#7B8F77";

// 온실 정원: 머리 위 유리 천장과 쇠 창살, 매달린 화분, 양쪽 큰 잎사귀, 따뜻하고 촉촉한 빛
export function GlassHouseFrame() {
  const mullions = Array.from({ length: 13 }, (_, i) => i * 100);
  return (
    <g pointerEvents="none" aria-hidden="true">
      <rect width="1200" height="720" fill="#CDEBC4" opacity="0.14" />
      <ellipse cx="600" cy="300" rx="560" ry="260" fill="#FFF1C2" opacity="0.14" />
      <path d="M0 0H1200V150H0Z" fill="url(#glass)" opacity="0.42" />
      <path d="M120 0 260 150M520 0 640 150M900 0 1010 150" stroke="#FFFFFF" strokeWidth="26" opacity="0.14" />
      <g stroke={FRAME} strokeLinecap="round" fill="none">
        {mullions.map((x) => <path key={x} d={`M${x} 0L${Math.round(600 + (x - 600) * 1.12)} 150`} strokeWidth="4" />)}
        <path d="M0 150H1200M0 76Q600 56 1200 76" strokeWidth="9" />
        <path d="M0 0H1200" strokeWidth="14" />
      </g>
      <rect x="0" y="0" width="16" height="720" fill={FRAME} opacity="0.85" /><rect x="1184" y="0" width="16" height="720" fill={FRAME} opacity="0.85" />
      {[170, 470, 760, 1040].map((x, i) => (
        <g key={x} transform={`translate(${x} 152)`}>
          <path d="M0 0v22" stroke="#6B5B4A" strokeWidth="2" />
          <path d="M-18 22h36l-6 22h-24Z" fill="#C98B5A" />
          <path d={`M-12 42q-${8 + i * 2} 30-4 ${52 + i * 6}M0 44q4 42-2 ${60 + i * 5}M12 42q10 34 4 ${46 + i * 4}`} stroke="#5E9A55" strokeWidth="4" fill="none" strokeLinecap="round" />
          {[0, 1, 2, 3].map((k) => <circle key={k} cx={-12 + k * 8} cy={64 + k * 14} r="4" fill={["#F2A5BE", "#F4D878", "#B8A4E2", "#FFFFFF"][(k + i) % 4]} />)}
        </g>
      ))}
      {[[-10, 700, 1], [1210, 700, -1]].map(([x, y, flip]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${flip} 1)`}>
          {[-70, -40, -10, 20, 50].map((a) => <path key={a} d="M0 0q70-60 120-10q-60 4-120 10Z" fill={a % 20 === 0 ? "#3F8A4F" : "#52A060"} transform={`rotate(${a - 40} 0 0) scale(1.5)`} opacity="0.92" />)}
        </g>
      ))}
    </g>
  );
}

// 탁 트인 정원: 하늘이 넓게 보이도록 큰 구름과 연, 잔디 위 소풍 자리
export function OpenLawnExtras({ night }: { night: boolean }) {
  return (
    <g pointerEvents="none" aria-hidden="true">
      {!night && (
        <>
          {[[300, 70, 1.5], [800, 40, 1.2], [1100, 110, 1]].map(([x, y, s]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" opacity="0.9"><ellipse rx="80" ry="22" /><ellipse cx="-40" cy="-14" rx="40" ry="24" /><ellipse cx="26" cy="-20" rx="46" ry="28" /></g>
          ))}
          <g transform="translate(930 150) rotate(18)">
            <path d="M0-34 22 0 0 34-22 0Z" fill="#F2A65E" /><path d="M0-34 22 0H-22Z" fill="#E8664F" /><path d="M0-34V34M-22 0H22" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.8" />
          </g>
          <path d="M916 182q-30 40 10 80t-10 90q-30 40 40 90" stroke="#FFFFFF" strokeWidth="1.6" fill="none" opacity="0.8" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${908 - i * 12} ${190 + i * 28}l-9 5 9 5Z`} fill={["#E8664F", "#F4D878", "#8CAEE8"][i]} />)}
        </>
      )}
      <g transform="translate(735 585)">
        <path d="M-120 20 -90-30H110L140 20Z" fill="#F4E6D4" />
        {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${-100 + i * 40} ${-30}L${-124 + i * 44} 20H${-104 + i * 44}L${-80 + i * 40} -30Z`} fill="#E8665F" opacity="0.8" />)}
        <rect x="-50" y="-52" width="46" height="26" rx="5" fill="#B98B5A" /><path d="M-48-52q25-26 46 0" stroke="#8A6338" strokeWidth="4" fill="none" />
        <ellipse cx="40" cy="-34" rx="9" ry="5" fill="#FFFFFF" /><ellipse cx="62" cy="-31" rx="9" ry="5" fill="#FFFFFF" /><circle cx="40" cy="-38" r="5" fill="#E8664F" />
      </g>
    </g>
  );
}

// 온실 정원: 가운데 온실 문에서 앞으로 이어지는 꽃길
export function GlassPath() {
  return (
    <g pointerEvents="none" aria-hidden="true">
      <path d="M560 480H640L760 700H440Z" fill="#E9DFC8" opacity="0.92" />
      <path d="M560 480H640L760 700H440Z" fill="none" stroke="#CDBF9E" strokeWidth="3" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${548 - i * 24} ${520 + i * 44}h${104 + i * 48}`} stroke="#CDBF9E" strokeWidth="2" opacity="0.7" />)}
      {Array.from({ length: 12 }, (_, i) => {
        const y = 492 + i * 18;
        const spread = 64 + (y - 480) * 0.38;
        const colors = ["#F2A5BE", "#F4D878", "#B8A4E2", "#FFFFFF", "#F5B05E"];
        return (
          <g key={i}>
            <circle cx={600 - spread} cy={y} r={4 + i * 0.35} fill={colors[i % 5]} /><circle cx={600 + spread} cy={y} r={4 + i * 0.35} fill={colors[(i + 2) % 5]} />
            <circle cx={600 - spread - 9} cy={y + 4} r={3.4 + i * 0.3} fill="#6FA85E" /><circle cx={600 + spread + 9} cy={y + 4} r={3.4 + i * 0.3} fill="#6FA85E" />
          </g>
        );
      })}
    </g>
  );
}
