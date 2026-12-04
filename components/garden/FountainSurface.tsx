"use client";

import { useEffect, useId, useRef } from "react";
import { AVATARS, type AvatarChoice } from "@/lib/avatar-choices";
import { FOUNTAIN_VIEW_COPY as copy } from "@/lib/brand";
import type { TimeOfDay } from "@/lib/garden";
import { lookOf } from "@/lib/fountain-look";
import type { ViewSpot } from "@/lib/view-spots";
import { SurfaceBackdrop } from "./SurfaceBackdrops";
import { FACE_VIEW, FluffyPortrait } from "./FluffyPortrait";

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

export function FountainSurface({ choice, time, look: lookCode, spot, onClose }: { choice: AvatarChoice; time: TimeOfDay; look: number; spot: ViewSpot; onClose: () => void }) {
  const own = spot.kind === "pond"; // 연못 · 분수 정원은 원래 물 그림을 쓴다
  const dialog = useRef<HTMLDialogElement>(null);
  const wash = useId();
  const vignette = useId();
  const look = AVATARS[choice];
  const { mood, adorn } = lookOf(lookCode);
  const color = COLORS[time];

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="fountain-surface-title" onClose={onClose}
      className="fountain-surface fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-sage-deep p-0">
      <h2 id="fountain-surface-title" className="sr-only">{spot.title}</h2>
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
        {!own ? <SurfaceBackdrop kind={spot.kind} /> : (
          <>
            <rect width="1200" height="760" fill={`url(#${wash})`} />
            <image href="/fountain-water.webp" width="1200" height="760" preserveAspectRatio="xMidYMid slice" />
            <rect width="1200" height="760" fill={`url(#${wash})`} opacity={time === "night" ? 0.34 : 0.16} />
          </>
        )}
        {/* 얼굴은 늘이거나 일그러뜨리지 않고 같은 비율로만 키운다 */}
        {own && <g fill="none" stroke="#F4F4E0" strokeLinecap="round">
          <path className="surface-ring" d="M375 419Q490 397 593 416T846 424" strokeWidth="2.1" />
          <path className="surface-ring" d="M401 366Q505 350 603 367T786 369" strokeWidth="1.4" style={{ animationDelay: "-3.8s" }} />
          {GLINTS.map(({ x, y, width }, index) => (
            <path key={index} d={`M${x} ${y}q${width / 2} -2 ${width} 0`} strokeWidth={index % 4 === 0 ? 2 : 1}
              className="lake-glint" style={{ animationDelay: `${-(index % 13) * 0.54}s`, animationDuration: "7s" }} />
          ))}
        </g>}
        <rect width="1200" height="760" fill={`url(#${vignette})`} />
      </svg>
      <svg viewBox={FACE_VIEW} aria-hidden="true"
        className="absolute left-1/2 top-1/2 h-auto w-[min(98vw,130dvh)] -translate-x-1/2 -translate-y-1/2">
        <FluffyPortrait animal={look.animal} fur={look.fur} mood={mood} adorn={adorn} />
      </svg>
      <button type="button" onClick={() => dialog.current?.close()}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-beige bg-paper/95 px-5 py-2.5 text-sm text-olive-deep shadow-sm">
        {copy.back}
      </button>
    </dialog>
  );
}
