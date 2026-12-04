import type { NeighborId } from "@/lib/neighbors";

// 이웃 정원으로 들어가는 문. 글자 없이 문의 색과 장식만으로 어떤 정원인지 알린다.
interface Props { id: NeighborId; wood: string; accent: string }

function Charm({ id, accent }: { id: NeighborId; accent: string }) {
  if (id === "seaside") {
    return (
      <g>
        <circle cx="60" cy="86" r="17" fill="#CFEAF5" stroke={accent} strokeWidth="5" />
        <path d="M46 92q7-6 14 0t14 0" stroke="#3FA7C9" strokeWidth="2.4" fill="none" />
        <path d="M30 150h60M34 160h52" stroke={accent} strokeWidth="3" opacity="0.6" strokeLinecap="round" />
        <path d="M60 128v-14m0 0 12 8" stroke={accent} strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (id === "lavender") {
    return (
      <g>
        {[-18, -6, 6, 18].map((dx, i) => (
          <g key={dx} transform={`translate(${60 + dx} ${150 - (i % 2) * 8})`}>
            <path d="M0 0v-50" stroke="#6F8A58" strokeWidth="2.4" />
            <ellipse cy="-58" rx="5" ry="18" fill="#7C5CB5" /><ellipse cx="-1" cy="-60" rx="2.4" ry="10" fill={accent} opacity="0.5" />
          </g>
        ))}
        <circle cx="60" cy="72" r="6" fill={accent} />
      </g>
    );
  }
  return (
    <g>
      <circle cx="60" cy="92" r="22" fill="none" stroke={accent} strokeWidth="6" />
      {[0, 60, 120].map((a) => <path key={a} d="M60 74v36" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" transform={`rotate(${a} 60 92)`} />)}
      {[34, 60, 86].map((x) => <circle key={x} cx={x} cy={156} r="3.4" fill={x === 60 ? "#F4A6A0" : "#FFD98A"} />)}
    </g>
  );
}

export function NeighborDoor({ id, wood, accent }: Props) {
  return (
    <svg viewBox="0 0 120 200" className="h-full w-full" aria-hidden="true">
      <path d="M4 200V70Q4 6 60 6t56 64v130Z" fill="#B5AA98" />
      <path d="M12 200V72Q12 16 60 16t48 56v128Z" fill="#9C917F" />
      <path d="M18 200V74Q18 24 60 24t42 50v126Z" fill={wood} />
      <path d="M60 24v176M18 120h84" stroke="#000000" strokeWidth="1.6" opacity="0.14" />
      <path d="M26 60q34-40 68 0" stroke="#FFFFFF" strokeWidth="2.4" fill="none" opacity="0.35" />
      <Charm id={id} accent={accent} />
      <circle cx="90" cy="130" r="4.6" fill="#F3D38A" stroke="#B58F4A" strokeWidth="1" />
    </svg>
  );
}
