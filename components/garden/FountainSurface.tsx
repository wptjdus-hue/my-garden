"use client";

import { useEffect, useId, useRef } from "react";
import { AVATARS, type AvatarChoice } from "@/lib/avatar-choices";
import { FOUNTAIN_VIEW_COPY as copy } from "@/lib/brand";
import type { TimeOfDay } from "@/lib/garden";
import { AvatarArt } from "./AvatarArt";

const GLINTS = Array.from({ length: 36 }, (_, index) => ({
  x: (index * 139 + 24) % 1140,
  y: 36 + ((index * 47) % 680),
  width: 14 + ((index * 13) % 54),
}));

const COLORS: Record<TimeOfDay, [string, string]> = {
  morning: ["#C0D6C9", "#71999B"],
  day: ["#C5DAD0", "#79A4AA"],
  dusk: ["#D5BEB5", "#777E97"],
  night: ["#7F929F", "#364B66"],
};

// 품에 안은 수국 꽃다발 (참고 그림처럼 둥글게 모인 분홍·파랑·주황·노랑 꽃)
const BALLS = [
  { x: 22, y: -44, r: 8.5, c: "#F2A9C0" },
  { x: 33, y: -37, r: 7.5, c: "#8FB0E6" },
  { x: 14, y: -34, r: 7, c: "#F4B260" },
  { x: 27, y: -27, r: 7.2, c: "#F2D675" },
  { x: 36, y: -24, r: 6, c: "#B7A3E0" },
];

function Bouquet() {
  return (
    <g aria-hidden="true" stroke="#7A6355" strokeWidth="0.5">
      <path d="M12-16q4-14 12-26M20-14q2-12 6-24" stroke="#6F8A58" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      {[[10, -26, -30], [38, -30, 30], [24, -16, 80], [8, -14, 160]].map(([x, y, a], i) => (
        <ellipse key={i} cx={x} cy={y} rx="9" ry="3.6" fill="#8FB07A" transform={`rotate(${a} ${x} ${y})`} />
      ))}
      {BALLS.map(({ x, y, r, c }, i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={c} />
          {[[0, 0], [-3.4, -2.2], [3.2, -2.8], [-2.6, 3], [3.4, 2.6]].map(([dx, dy], j) => (
            <circle key={j} cx={x + dx * r / 7} cy={y + dy * r / 7} r={r / 4.2} fill="#FFFFFF" opacity="0.38" stroke="none" />
          ))}
        </g>
      ))}
    </g>
  );
}

export function FountainSurface({ choice, time, onClose }: { choice: AvatarChoice; time: TimeOfDay; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const wash = useId();
  const vignette = useId();
  const look = AVATARS[choice];
  const color = COLORS[time];

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="fountain-surface-title" onClose={onClose}
      className="fountain-surface fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-sage-deep p-0">
      <h2 id="fountain-surface-title" className="sr-only">{copy.title}</h2>
      <svg viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id={wash} x2="0" y2="1">
            <stop stopColor={color[0]} />
            <stop offset="1" stopColor={color[1]} />
          </linearGradient>
          <radialGradient id={vignette} r="0.72">
            <stop offset="0.46" stopColor="#E9F4DD" stopOpacity="0" />
            <stop offset="1" stopColor="#2A4755" stopOpacity="0.32" />
          </radialGradient>
        </defs>
        <rect width="1200" height="760" fill={`url(#${wash})`} />
        <image href="/fountain-water.webp" width="1200" height="760" preserveAspectRatio="xMidYMid slice" />
        <rect width="1200" height="760" fill={`url(#${wash})`} opacity={time === "night" ? 0.34 : 0.16} />
        {/* 얼굴은 늘이거나 일그러뜨리지 않고 같은 비율로만 키운다 */}
        <g className="surface-portrait">
          <ellipse cx="600" cy="420" rx="250" ry="270" fill="#FFFFFF" opacity="0.2" />
          <g transform="translate(600 650) scale(4.4)">
            <AvatarArt at={{ x: 0, y: 0 }} animal={look.animal} fur={look.fur} coat={look.coat} />
            <Bouquet />
          </g>
        </g>
        <g fill="none" stroke="#F4F4E0" strokeLinecap="round">
          <path className="surface-ring" d="M375 419Q490 397 593 416T846 424" strokeWidth="2.1" />
          <path className="surface-ring" d="M401 366Q505 350 603 367T786 369" strokeWidth="1.4" style={{ animationDelay: "-3.8s" }} />
          {GLINTS.map(({ x, y, width }, index) => (
            <path key={index} d={`M${x} ${y}q${width / 2} -2 ${width} 0`} strokeWidth={index % 4 === 0 ? 2 : 1}
              className="lake-glint" style={{ animationDelay: `${-(index % 13) * 0.54}s`, animationDuration: "7s" }} />
          ))}
        </g>
        <rect width="1200" height="760" fill={`url(#${vignette})`} />
      </svg>
      <button type="button" onClick={() => dialog.current?.close()}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-beige bg-paper/95 px-5 py-2.5 text-sm text-olive-deep shadow-sm">
        {copy.back}
      </button>
    </dialog>
  );
}
