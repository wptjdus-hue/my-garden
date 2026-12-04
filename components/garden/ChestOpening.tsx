"use client";
// 비밀 상자를 누르면 보물 상자가 열쇠로 열리는 화면. 몇 초 뒤 저절로 상자 속(기록)으로 넘어가고, 눌러서 건너뛸 수도 있다.
import { useEffect, useRef } from "react";
import { SECRET_COPY as copy } from "@/lib/brand";

export const CHEST_OPENING_MS = 2900;

export function ChestOpening({ onDone }: { onDone: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const done = useRef(onDone);
  useEffect(() => { done.current = onDone; }, [onDone]);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
    const timer = window.setTimeout(() => done.current(), CHEST_OPENING_MS);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <dialog ref={dialog} aria-label={copy.opening} onCancel={(event) => { event.preventDefault(); done.current(); }}
      className="chest-opening fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 p-0">
      <svg viewBox="0 0 300 260" aria-hidden="true" className="absolute left-1/2 top-[44%] h-auto w-[min(86vw,70dvh)] -translate-x-1/2 -translate-y-1/2 overflow-visible">
        <defs>
          <radialGradient id="chest-light"><stop offset="0" stopColor="#FFF4C8" /><stop offset="0.5" stopColor="#FFD98A" stopOpacity="0.6" /><stop offset="1" stopColor="#FFD98A" stopOpacity="0" /></radialGradient>
          <linearGradient id="chest-wood" x2="0" y2="1"><stop offset="0" stopColor="#A06A3C" /><stop offset="1" stopColor="#6E4426" /></linearGradient>
        </defs>
        <ellipse cx="150" cy="222" rx="104" ry="12" fill="#000000" opacity="0.35" />
        <g className="chest-glow">
          <circle cx="150" cy="100" r="130" fill="url(#chest-light)" />
          {[-50, -25, 0, 25, 50].map((angle) => (
            <path key={angle} d="M150 108 140 -40h20Z" fill="#FFF4C8" opacity="0.35" transform={`rotate(${angle} 150 108)`} />
          ))}
          {[[96, 40], [208, 26], [64, 86], [240, 74], [150, 8]].map(([x, y], i) => (
            <path key={i} className="g-twinkle" style={{ animationDelay: `${i * 0.3}s` }} d="M0-7q1.4 5.6 7 7-5.6 1.4-7 7-1.4-5.6-7-7 5.6-1.4 7-7Z" fill="#FFF4C8" transform={`translate(${x} ${y})`} />
          ))}
        </g>
        <rect x="60" y="112" width="180" height="104" rx="10" fill="url(#chest-wood)" />
        {[140, 164, 188].map((y) => <path key={y} d={`M62 ${y}h176`} stroke="#4F2F18" strokeWidth="1.4" opacity="0.35" />)}
        <rect x="60" y="112" width="180" height="104" rx="10" fill="none" stroke="#4F2F18" strokeWidth="3" />
        {[84, 206].map((x) => <rect key={x} x={x} y="112" width="12" height="104" fill="#D9B35A" />)}
        <rect x="60" y="196" width="180" height="20" rx="6" fill="#D9B35A" opacity="0.9" />
        <g className="chest-lid">
          <path d="M60 112Q60 52 150 52T240 112Z" fill="url(#chest-wood)" stroke="#4F2F18" strokeWidth="3" strokeLinejoin="round" />
          {[84, 206].map((x) => <path key={x} d={`M${x} 106V62q4-6 12-8v52Z`} fill="#D9B35A" />)}
          <rect x="60" y="104" width="180" height="12" rx="4" fill="#D9B35A" />
        </g>
        <g transform="translate(150 118)">
          <rect x="-15" y="-4" width="30" height="34" rx="6" fill="#E9C76B" stroke="#8A6A22" strokeWidth="2.4" />
          <circle cy="9" r="4.4" fill="#4F2F18" /><path d="M0 11v9" stroke="#4F2F18" strokeWidth="3.4" strokeLinecap="round" />
        </g>
        <g transform="translate(150 127)">
          <g className="chest-key">
            <circle cx="0" cy="-30" r="12" fill="none" stroke="#F2D27A" strokeWidth="5" />
            <path d="M0-18V8m0-4h8m-8 8h6" stroke="#F2D27A" strokeWidth="5" strokeLinecap="round" fill="none" />
          </g>
        </g>
      </svg>
      <p className="absolute bottom-[max(5.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 whitespace-nowrap font-serif text-lg text-[#FFF4C8]">{copy.opening}</p>
      <button type="button" onClick={() => done.current()}
        className="absolute bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-beige bg-paper/95 px-5 py-2.5 text-sm text-olive-deep shadow-sm">
        {copy.openNow}
      </button>
    </dialog>
  );
}
