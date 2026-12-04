"use client";

import { useEffect, useId, useRef } from "react";
import { AVATARS, type AvatarChoice } from "@/lib/avatar-choices";
import { FOUNTAIN_VIEW_COPY as copy } from "@/lib/brand";
import type { TimeOfDay } from "@/lib/garden";
import { AvatarFace } from "./AvatarArt";
import { Watercolor } from "./Watercolor";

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

export function FountainSurface({ choice, time, onClose }: { choice: AvatarChoice; time: TimeOfDay; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const wash = useId();
  const refraction = useId();
  const portraitWash = useId();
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
          <filter id={refraction} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.013 0.049" numOctaves="2" seed="9" result="current" />
            <feDisplacementMap in="SourceGraphic" in2="current" scale="10" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <linearGradient id={portraitWash} x2="0" y2="1">
            <stop offset="0" stopColor="white" stopOpacity="0.3" />
            <stop offset="0.26" stopColor="white" stopOpacity="0.84" />
            <stop offset="0.64" stopColor="white" stopOpacity="0.88" />
            <stop offset="1" stopColor="white" stopOpacity="0.27" />
          </linearGradient>
          <mask id={`${portraitWash}-mask`} maskUnits="userSpaceOnUse" x="420" y="235" width="360" height="270">
            <rect x="420" y="235" width="360" height="270" fill={`url(#${portraitWash})`} />
          </mask>
          <radialGradient id={vignette} r="0.72">
            <stop offset="0.46" stopColor="#E9F4DD" stopOpacity="0" />
            <stop offset="1" stopColor="#2A4755" stopOpacity="0.32" />
          </radialGradient>
        </defs>
        <rect width="1200" height="760" fill={`url(#${wash})`} />
        <image href="/fountain-water.webp" width="1200" height="760" preserveAspectRatio="xMidYMid slice" />
        <rect width="1200" height="760" fill={`url(#${wash})`} opacity={time === "night" ? 0.34 : 0.16} />
        <g mask={`url(#${portraitWash}-mask)`} filter={`url(#${refraction})`} className="surface-portrait">
          <g transform="translate(600 387) scale(3.5 2.6) translate(0 67)">
            <Watercolor><AvatarFace animal={look.animal} fur={look.fur} /></Watercolor>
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
