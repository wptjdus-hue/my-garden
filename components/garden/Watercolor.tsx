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
