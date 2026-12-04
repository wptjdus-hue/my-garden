// 물뿌리개가 기울어 식물에 물을 붓는 그림. (0,0)이 식물 뿌리이고 위쪽이 음수 y. 2초쯤 보이고 사라진다.
const DROPS = [0, 1, 2, 3, 4, 5, 6, 7];

// 물이 닿으면 식물이 활짝 웃는다. faceY 는 식물 한가운데, size 는 얼굴 크기.
function HappyFace({ y, size }: { y: number; size: number }) {
  return (
    <g transform={`translate(0 ${y}) scale(${size})`}>
      <g className="water-smile">
        <circle r="15" fill="#FFF6E8" opacity="0.82" />
        <path d="M-9-3q3.5-5 7 0M2-3q3.5-5 7 0" stroke="#4A3B35" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M-5 3q5 7 10 0Z" fill="#E9798A" stroke="#4A3B35" strokeWidth="1" strokeLinejoin="round" />
        <ellipse cx="-11" cy="3" rx="3.6" ry="2.4" fill="#F59A8C" opacity="0.75" /><ellipse cx="11" cy="3" rx="3.6" ry="2.4" fill="#F59A8C" opacity="0.75" />
      </g>
      {[-14, 0, 14].map((x, i) => (
        <path key={x} className="water-heart" style={{ animationDelay: `${1.1 + i * 0.25}s` }} d={`M${x} -18C${x - 5.5} -24 ${x - 9} -19 ${x} -12 ${x + 9} -19 ${x + 5.5} -24 ${x} -18Z`} fill="#F28DA6" />
      ))}
    </g>
  );
}

export function WaterPour({ faceY = -55, faceSize = 1 }: { faceY?: number; faceSize?: number }) {
  return (
    <g className="water-pour" pointerEvents="none" aria-hidden="true">
      <g className="water-can">
        <path d="M-92-128h38q6 0 6 6v26q0 6-6 6h-38q-6 0-6-6v-26q0-6 6-6Z" fill="#6FA8C9" stroke="#3F7396" strokeWidth="2.4" />
        <path d="M-48-112 -22-96" stroke="#3F7396" strokeWidth="6" strokeLinecap="round" />
        <path d="M-27-102 -17-92h-12Z" fill="#5C93B5" />
        <path d="M-92-122q-22 2-22 22t22 22" stroke="#3F7396" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M-88-124h30" stroke="#BFE3F5" strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </g>
      {DROPS.map((i) => (
        <ellipse key={i} className="water-drop" style={{ animationDelay: `${0.5 + i * 0.13}s` }}
          cx={-20 + (i % 4) * 5} cy="-88" rx="2" ry="3.2" fill="#8FD0F2" />
      ))}
      <HappyFace y={faceY} size={faceSize} />
      <ellipse className="water-splash" cx="0" cy="-2" rx="30" ry="6" fill="none" stroke="#BFE8FA" strokeWidth="2" />
    </g>
  );
}
