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

function Eyes({ mood, eye }: { mood: number; eye: string }) {
  const arc = (x: number, up: boolean) => (
    <path d={`M${x - 3} ${up ? -52.6 : -53.6}q3 ${up ? -4.4 : 3.6} 6 0`} fill="none" stroke={eye} strokeWidth="1.5" strokeLinecap="round" />
  );
  const dot = (x: number, rx = 1.9, ry = 2.5) => (
    <g>
      <ellipse cx={x} cy="-54" rx={rx} ry={ry} fill={eye} />
      <circle cx={x + 0.5} cy={-54.9} r="0.6" fill="#FFFFFF" />
    </g>
  );
  if (mood === 1) return <g>{arc(-10.5, true)}{arc(10.5, true)}</g>;
  if (mood === 2) return <g>{arc(-10.5, false)}{arc(10.5, false)}</g>;
  if (mood === 3) {
    return (
      <g>
        {[-10.5, 10.5].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="-54" rx="2.7" ry="3.3" fill={eye} />
            <circle cx={x + 0.9} cy="-55.2" r="1" fill="#FFFFFF" />
            <circle cx={x - 0.9} cy="-52.6" r="0.5" fill="#FFFFFF" />
          </g>
        ))}
      </g>
    );
  }
  if (mood === 4) return <g>{dot(-10.5)}{arc(10.5, true)}</g>;
  if (mood === 5) return <g>{dot(-10.5, 2.1, 2.9)}{dot(10.5, 2.1, 2.9)}</g>;
  return <g>{dot(-10.5)}{dot(10.5)}</g>;
}

function Mouth({ mood, animal, eye }: { mood: number; animal: Animal; eye: string }) {
  const nose = <ellipse cx="0" cy="-49.5" rx="2.2" ry="1.6" fill={animal === "fox" ? eye : "#C98B84"} />;
  const line = { fill: "none", stroke: "#A8736B", strokeWidth: 0.8, strokeLinecap: "round" as const };
  if (mood === 1 || mood === 4) return <g>{nose}<path d="M-4.2-46q4.2 6.4 8.4 0Z" fill="#C9707A" stroke="#A8736B" strokeWidth="0.6" strokeLinejoin="round" /></g>;
  if (mood === 5) return <g>{nose}<ellipse cx="0" cy="-45.6" rx="1.7" ry="2.2" fill="#B5646C" /></g>;
  if (mood === 2) return <g>{nose}<path d="M-2.4-46.6q2.4 1.8 4.8 0" {...line} /></g>;
  return <g>{nose}<path d="M0-48v2m0 0q-2.2 2-4.2 0m4.2 0q2.2 2 4.2 0" {...line} /></g>;
}

const SPARK = "M0-4q.8 3.2 4 4-3.2.8-4 4-.8-3.2-4-4 3.2-.8 4-4Z";

function Adorn({ adorn }: { adorn: number }) {
  if (adorn === 1) {
    const colors = ["#F2A5BE", "#FFFFFF", "#F4D878", "#B8A4E2", "#8CAEE8", "#F5B05E", "#F2A5BE"];
    return <g>{[-3, -2, -1, 0, 1, 2, 3].map((t, i) => <Floret key={t} x={t * 8.6} y={r2(-85.4 + t * t * 0.95)} r={4.6} color={colors[i]} />)}</g>;
  }
  if (adorn === 2) {
    return (
      <g transform="translate(24 -83) rotate(18)">
        <path d="M0 0-11-7v14ZM0 0 11-7v14Z" fill="#F28DA6" /><path d="M-11-7v14M11-7v14" stroke="#E0708C" strokeWidth="1" />
        <circle r="3.2" fill="#E0708C" />
      </g>
    );
  }
  if (adorn === 3) {
    return (
      <g transform="translate(-16 -87) rotate(-14)">
        <ellipse cx="-6" cy="-3" rx="6.5" ry="4.5" fill="#8CAEE8" transform="rotate(-24 -6 -3)" /><ellipse cx="6" cy="-3" rx="6.5" ry="4.5" fill="#B8A4E2" transform="rotate(24 6 -3)" />
        <ellipse cx="-4.5" cy="3" rx="4.2" ry="3" fill="#B8A4E2" opacity="0.9" /><ellipse cx="4.5" cy="3" rx="4.2" ry="3" fill="#8CAEE8" opacity="0.9" />
        <path d="M0-5v10M0-5q-2-4-4-5M0-5q2-4 4-5" stroke="#5B4A7A" strokeWidth="1" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (adorn === 4) {
    return (
      <g>
        <path d="M0-88q-1-6 1-9" stroke="#6F8A58" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <ellipse cx="-5" cy="-97.5" rx="6" ry="3" fill="#8FB07A" transform="rotate(-28 -5 -97.5)" />
        <ellipse cx="6" cy="-98" rx="6" ry="3" fill="#A3C189" transform="rotate(28 6 -98)" />
      </g>
    );
  }
  if (adorn === 5) {
    return (
      <g fill="#FFF4C8" stroke="#F2D27A" strokeWidth="0.6" strokeLinejoin="round">
        <path d={SPARK} transform="translate(-44 -84) scale(1.5)" /><path d={SPARK} transform="translate(44 -76) scale(1.2)" />
        <path d={SPARK} transform="translate(30 -97) scale(0.9)" /><path d={SPARK} transform="translate(-30 -97) scale(0.8)" />
      </g>
    );
  }
  if (adorn === 6) return <g><Floret x={-27} y={-78} r={9} color="#FFFFFF" /><circle cx="-27" cy="-78" r="2.3" fill="#F4D878" /></g>;
  return null;
}

export const FACE_VIEW = "-54 -104 108 86"; // 귀까지 들어오는 얼굴 크게 보기

export function FluffyPortrait({ animal, fur: furChoice, bouquet = true, mood = 0, adorn = 0 }: { animal: Animal; fur: string; bouquet?: boolean; mood?: number; adorn?: number }) {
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
      <Eyes mood={mood} eye={eye} />
      <ellipse cx="-23" cy="-47" rx="10.5" ry="6.5" fill="#F59A8C" opacity="0.7" />
      <ellipse cx="23" cy="-47" rx="10.5" ry="6.5" fill="#F59A8C" opacity="0.7" />
      <Mouth mood={mood} animal={animal} eye={eye} />
      <Adorn adorn={adorn} />
      {bouquet && <g transform="translate(-27 17)"><Bouquet /></g>}
      <g filter={`url(#${id}-fuzz)`}>
        <ellipse cx="22" cy="-22" rx="7.5" ry="9.5" fill={animal === "panda" ? dark : fur} transform="rotate(-30 22 -22)" />
        <ellipse cx="-22" cy="-22" rx="7.5" ry="9.5" fill={animal === "panda" ? dark : fur} transform="rotate(30 -22 -22)" />
      </g>
    </g>
  );
}
