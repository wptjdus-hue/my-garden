import { DECOR_KINDS, type DecorKind, type GardenDecor } from "@/lib/garden-decor";
import { Watercolor } from "./Watercolor";

export function DecorArt({ kind }: { kind: DecorKind }) {
  switch (kind) {
    case "house":
      return (
        <>
          <ellipse cx="3" cy="2" rx="56" ry="8" fill="#78816C" opacity="0.3" />
          <path d="M-44 0v-61l38-25 52 25V0Z" fill="#E5D8BD" stroke="#9F937A" strokeWidth="2" />
          <path d="M-52-59 -8-103 54-60 43-54 -8-85 -44-54Z" fill="#A87872" stroke="#856E63" strokeWidth="2" />
          <path d="M-43-62 -7-96 45-61M-35-66l44 1m-34-10 20 1" stroke="#E2B0A0" strokeWidth="2" fill="none" />
          <path d="M23-78v-17h11v25" fill="#A88A78" />
          <path d="M-10 0v-27q0-12 12-12t12 12V0Z" fill="#778C81" />
          <circle cx="9" cy="-15" r="2" fill="#E6C992" />
          <path d="M-35-39h17v18h-17zm57 0h13v17H22z" fill="#F8E4B8" stroke="#A9997C" strokeWidth="2" />
          <path d="M-26-39v18m-9-9h17m10 30-8 6H21L14 0" fill="none" stroke="#A89D8E" strokeWidth="2" />
          <path d="M-45 0q1-15 8-14m76 12q5-12 10-12" stroke="#728D6B" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "bench":
      return (
        <>
          <ellipse rx="41" ry="6" fill="#798674" opacity="0.28" />
          <path d="M-29 1v-27m53 27v-27" stroke="#65776A" strokeWidth="4" strokeLinecap="round" />
          <path d="M-33-29h62v8h-62zm0 11h62v7h-62zm-4 11h68l4 7h-76z" fill="#B29576" stroke="#8A7967" strokeWidth="1.5" />
        </>
      );
    case "lantern":
      return (
        <>
          <ellipse rx="12" ry="4" fill="#78816C" opacity="0.3" />
          <path d="M0 0v-49m0 1q0-7 9-7h8" stroke="#66796B" fill="none" strokeWidth="3" />
          <path d="M11-43h17l-4 15H15z" fill="#F8DDA3" stroke="#7D7865" strokeWidth="2" />
          <path d="M10-43l9-8 10 8Z" fill="#778D7D" />
        </>
      );
  }
}

export function GardenDecorArt({ decor }: { decor: GardenDecor }) {
  return (
    <g aria-hidden="true" pointerEvents="none">
      {DECOR_KINDS.map((kind) => {
        const point = decor[kind];
        return point && <g key={kind} transform={`translate(${point.x} ${point.y})`}><Watercolor><DecorArt kind={kind} /></Watercolor></g>;
      })}
    </g>
  );
}
