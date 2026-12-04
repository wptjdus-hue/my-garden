import { useId, type ReactNode } from "react";

export function Watercolor({ children }: { children: ReactNode }) {
  const id = useId();

  return (
    <g>
      <defs>
        <filter id={id} x="-12%" y="-12%" width="124%" height="124%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.15" numOctaves="3" seed="7" result="paper" />
          <feDisplacementMap in="SourceGraphic" in2="paper" scale="5" xChannelSelector="R" yChannelSelector="G" result="edge" />
          <feGaussianBlur in="edge" stdDeviation="0.65" result="wash" />
          <feColorMatrix in="wash" type="saturate" values="0.74" result="pigment" />
          <feColorMatrix in="paper" type="matrix" values="0 0 0 0 0.36  0 0 0 0 0.28  0 0 0 0 0.20  0.32 0 0 0 0" result="grain" />
          <feComposite in="grain" in2="pigment" operator="atop" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
}

// 배경 전체에 입히는 수채 종이 질감. 모든 정원 풍경이 같은 그림체로 보이도록 같은 필터를 쓴다.
export function PaperWash({ children }: { children: ReactNode }) {
  const id = useId();
  return (
    <g>
      <defs>
        <filter id={id} filterUnits="userSpaceOnUse" x="0" y="0" width="1200" height="720" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="3" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="9" xChannelSelector="R" yChannelSelector="G" result="edge" />
          <feGaussianBlur in="edge" stdDeviation="0.9" result="wash" />
          <feColorMatrix in="wash" type="saturate" values="0.86" result="pigment" />
          <feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" seed="11" result="fiber" />
          <feColorMatrix in="fiber" type="matrix" values="0 0 0 0 0.42  0 0 0 0 0.33  0 0 0 0 0.24  0.22 0 0 0 0" result="grain" />
          <feComposite in="grain" in2="pigment" operator="atop" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
}
