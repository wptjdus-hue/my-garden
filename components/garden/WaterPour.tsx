// 물뿌리개가 기울어 식물에 물을 붓는 그림. (0,0)이 식물 뿌리이고 위쪽이 음수 y. 2초쯤 보이고 사라진다.
const DROPS = [0, 1, 2, 3, 4, 5, 6, 7];

export function WaterPour() {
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
      <ellipse className="water-splash" cx="0" cy="-2" rx="30" ry="6" fill="none" stroke="#BFE8FA" strokeWidth="2" />
    </g>
  );
}
