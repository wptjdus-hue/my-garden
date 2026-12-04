import { useId } from "react";
import type { Animal } from "@/lib/garden-host";
import { Ears } from "./AvatarArt";

// 분수 물 위에서 크게 보여 주는 포슬포슬한 캐릭터. 윤곽선 없이 털 질감과 큰 볼터치로 그린다.
// 좌표는 정원의 작은 캐릭터와 같다((0,0) 이 발, 위쪽이 음수 y).

const r2 = (n: number) => Math.round(n * 100) / 100;

function mix(hex: string, to: string, amount: number) {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return "#" + [0, 1, 2].map((i) => Math.round(p(hex, i) + (p(to, i) - p(hex, i)) * amount).toString(16).padStart(2, "0")).join("");
}

// 같은 결과가 나오도록 고정된 순서로 만드는 무작위 수
function seeded(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

interface Spot { cx: number; cy: number; rx: number; ry: number }
const HEAD: Spot = { cx: 0, cy: -60, rx: 35, ry: 29 };
const BODY: Spot = { cx: 0, cy: -26, rx: 30, ry: 28 };

function furStrokes(spot: Spot, count: number, seed: number, fur: string) {
  const rand = seeded(seed);
  const light = mix(fur, "#FFFFFF", 0.55);
  const dark = mix(fur, "#7A5A48", 0.28);
  const strokes: { d: string; color: string }[] = [];
  while (strokes.length < count) {
    const x = (rand() * 2 - 1) * spot.rx;
    const y = (rand() * 2 - 1) * spot.ry;
    if ((x / spot.rx) ** 2 + (y / spot.ry) ** 2 > 0.86) continue;
    const angle = (rand() - 0.5) * 1.2 + (x > 0 ? 0.5 : -0.5) + 1.2;
    const len = 3 + rand() * 4;
    const dx = Math.cos(angle) * len;
    const dy = Math.sin(angle) * len;
    strokes.push({ d: `M${r2(spot.cx + x)} ${r2(spot.cy + y)}q${r2(dx * 0.5 + 0.8)} ${r2(dy * 0.5)} ${r2(dx)} ${r2(dy)}`, color: rand() > 0.45 ? light : dark });
  }
  return strokes;
}

function Floret({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <g>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={r2(x + Math.cos((a * Math.PI) / 180) * r * 0.55)} cy={r2(y + Math.sin((a * Math.PI) / 180) * r * 0.55)} rx={r2(r * 0.52)} ry={r2(r * 0.44)} fill={color} />
      ))}
      <circle cx={x} cy={y} r={r2(r * 0.26)} fill="#FFFFFF" opacity="0.7" />
    </g>
  );
}

const HYDRANGEAS = [
  { x: 24, y: -50, r: 10.5, color: "#F2A5BE", seed: 3 },
  { x: 38, y: -41, r: 9.5, color: "#8CAEE8", seed: 5 },
  { x: 14, y: -38, r: 9, color: "#F5B05E", seed: 7 },
  { x: 29, y: -29, r: 9.2, color: "#F4D878", seed: 11 },
  { x: 41, y: -27, r: 7.5, color: "#B8A4E2", seed: 13 },
];

function Bouquet() {
  return (
    <g aria-hidden="true">
      <path d="M12-14q5-16 14-30M22-12q3-14 8-30" stroke="#6F8A58" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {[[8, -24, -30], [44, -33, 28], [26, -14, 80], [6, -12, 160], [42, -17, 110]].map(([x, y, a], i) => (
        <ellipse key={i} cx={x} cy={y} rx="10" ry="4" fill={i % 2 ? "#8FB07A" : "#A3C189"} transform={`rotate(${a} ${x} ${y})`} />
      ))}
      {HYDRANGEAS.map(({ x, y, r, color, seed }) => {
        const rand = seeded(seed);
        return (
          <g key={seed}>
            <circle cx={x} cy={y} r={r} fill={color} />
            {Array.from({ length: 9 }, (_, i) => {
              const a = rand() * Math.PI * 2;
              const d = Math.sqrt(rand()) * r * 0.78;
              return <Floret key={i} x={r2(x + Math.cos(a) * d)} y={r2(y + Math.sin(a) * d)} r={r2(r * 0.34)} color={i % 2 ? mix(color, "#FFFFFF", 0.32) : color} />;
            })}
          </g>
        );
      })}
    </g>
  );
}

export function FluffyPortrait({ animal, fur: furChoice, bouquet = true }: { animal: Animal; fur: string; bouquet?: boolean }) {
  const id = useId();
  // 토끼는 참고 그림처럼 눈처럼 하얀 털로 보여 준다.
  const fur = animal === "rabbit" ? mix(furChoice, "#FFFFFF", 0.6) : furChoice;
  const belly = mix(fur, "#FFF6E8", 0.7);
  const dark = animal === "panda" ? "#4A3B35" : fur;
  const eye = "#3F312C";
  const headStrokes = furStrokes(HEAD, 120, 21, fur);
  const bodyStrokes = furStrokes(BODY, 110, 8, fur);
  return (
    <g>
      <defs>
        <filter id={`${id}-fuzz`} x="-12%" y="-12%" width="124%" height="124%">
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed="4" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <radialGradient id={`${id}-shade`} cx="0.38" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.45" />
          <stop offset="0.55" stopColor="#FFFFFF" stopOpacity="0" />
          <stop offset="1" stopColor="#8A6A58" stopOpacity="0.22" />
        </radialGradient>
        <clipPath id={`${id}-head`}><ellipse {...HEAD} /></clipPath>
        <clipPath id={`${id}-body`}><ellipse {...BODY} /></clipPath>
      </defs>
      <ellipse cy="2" rx="34" ry="6" fill="#36483F" opacity="0.22" />
      <g filter={`url(#${id}-fuzz)`}>
        {animal === "rabbit" ? (
          <>
            <ellipse cx="-41" cy="-46" rx="10.5" ry="23" fill={fur} transform="rotate(10 -41 -46)" />
            <ellipse cx="-42" cy="-42" rx="5" ry="14" fill="#F6C9C0" opacity="0.8" transform="rotate(10 -42 -42)" />
            <ellipse cx="41" cy="-46" rx="10.5" ry="23" fill={fur} transform="rotate(-10 41 -46)" />
            <ellipse cx="42" cy="-42" rx="5" ry="14" fill="#F6C9C0" opacity="0.8" transform="rotate(-10 42 -42)" />
          </>
        ) : (
          <g stroke="none"><Ears animal={animal} fur={fur} /></g>
        )}
        <ellipse {...BODY} fill={fur} />
        <ellipse cx="0" cy="-21" rx="18" ry="18" fill={belly} opacity="0.8" />
        <ellipse cx="0" cy="-33" rx="33" ry="11" fill={mix(fur, "#6B4B3A", 0.25)} opacity="0.55" />
        <ellipse cx="-31" cy="-24" rx="9" ry="13" fill={dark} transform="rotate(14 -31 -24)" />
        <ellipse cx="-12" cy="-3" rx="11" ry="6" fill={dark} />
        <ellipse cx="13" cy="-3" rx="11" ry="6" fill={dark} />
      </g>
      <ellipse {...HEAD} fill={fur} />
      <g clipPath={`url(#${id}-body)`} fill="none" strokeLinecap="round" strokeWidth="0.9" opacity="0.4">
        {bodyStrokes.map((s, i) => <path key={i} d={s.d} stroke={s.color} />)}
      </g>
      <g clipPath={`url(#${id}-head)`} fill="none" strokeLinecap="round" strokeWidth="0.9" opacity="0.45">
        {headStrokes.map((s, i) => <path key={i} d={s.d} stroke={s.color} />)}
      </g>
      <ellipse {...HEAD} fill={`url(#${id}-shade)`} />
      <ellipse {...BODY} fill={`url(#${id}-shade)`} opacity="0.7" />
      {animal === "panda" && (
        <>
          <ellipse cx="-14" cy="-60" rx="7.5" ry="9.5" fill={dark} transform="rotate(18 -14 -60)" />
          <ellipse cx="14" cy="-60" rx="7.5" ry="9.5" fill={dark} transform="rotate(-18 14 -60)" />
        </>
      )}
      {animal === "fox" && <path d="M-35-54q12 5 20 5 15 8 15 8t15-8q8 0 20-5-5 24-35 28-30-4-35-28Z" fill="#FFF3E4" opacity="0.95" />}
      <ellipse cx="-10.5" cy="-54" rx="1.9" ry="2.5" fill={eye} />
      <ellipse cx="10.5" cy="-54" rx="1.9" ry="2.5" fill={eye} />
      <circle cx="-10" cy="-54.9" r="0.6" fill="#FFFFFF" />
      <circle cx="11" cy="-54.9" r="0.6" fill="#FFFFFF" />
      <ellipse cx="-23" cy="-47" rx="10.5" ry="6.5" fill="#F59A8C" opacity="0.7" />
      <ellipse cx="23" cy="-47" rx="10.5" ry="6.5" fill="#F59A8C" opacity="0.7" />
      <ellipse cx="0" cy="-49.5" rx="2.2" ry="1.6" fill={animal === "fox" ? eye : "#C98B84"} />
      <path d="M0-48v2m0 0q-2.2 2-4.2 0m4.2 0q2.2 2 4.2 0" fill="none" stroke="#A8736B" strokeWidth="0.8" strokeLinecap="round" />
      {bouquet && <g transform="translate(-27 17)"><Bouquet /></g>}
      <g filter={`url(#${id}-fuzz)`}>
        <ellipse cx="22" cy="-22" rx="7.5" ry="9.5" fill={animal === "panda" ? dark : fur} transform="rotate(-30 22 -22)" />
        <ellipse cx="-22" cy="-22" rx="7.5" ry="9.5" fill={animal === "panda" ? dark : fur} transform="rotate(30 -22 -22)" />
      </g>
    </g>
  );
}
