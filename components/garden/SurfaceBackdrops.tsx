import { useId } from "react";
import type { SurfaceKind } from "@/lib/view-spots";

const GLINT = Array.from({ length: 34 }, (_, i) => ({ x: (i * 139 + 24) % 1140, y: 30 + ((i * 47) % 700), w: 16 + ((i * 13) % 50) }));
const DOTS = Array.from({ length: 140 }, (_, i) => ({ x: (i * 197) % 1200, y: (i * 131) % 760, r: i % 9 === 0 ? 2.4 : 1.2 }));

const PALETTE: Record<"sea" | "lagoon" | "stream" | "ice", [string, string, string]> = {
  sea: ["#78C3E6", "#2C7FB0", "#FFFFFF"],
  lagoon: ["#8CF0DC", "#1FB0B8", "#FFFFFF"],
  stream: ["#D8D4F6", "#8F9CE0", "#FFF3FA"],
  ice: ["#E6F4FB", "#9CC8E4", "#FFFFFF"],
};

// 분수 대신 들여다보는 물 · 하늘 · 얼음 바탕. 1200×760 한 장.
export function SurfaceBackdrop({ kind }: { kind: SurfaceKind }) {
  const id = useId();
  if (kind === "space") {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}-sp`} x2="0" y2="1"><stop stopColor="#070925" /><stop offset="0.6" stopColor="#25195C" /><stop offset="1" stopColor="#52368C" /></linearGradient>
          <radialGradient id={`${id}-nb`}><stop stopColor="#FF8FD0" stopOpacity="0.5" /><stop offset="1" stopColor="#FF8FD0" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="1200" height="760" fill={`url(#${id}-sp)`} />
        <ellipse cx="300" cy="220" rx="420" ry="200" fill={`url(#${id}-nb)`} />
        {DOTS.map((d, i) => <circle key={i} className={i % 3 === 0 ? "g-twinkle" : undefined} style={{ animationDelay: `${(i % 9) * 0.4}s` }} cx={d.x} cy={d.y} r={d.r} fill="#FFF8E0" />)}
        <g transform="translate(1000 600)"><circle r="120" fill="#F2A65E" /><ellipse rx="200" ry="34" fill="none" stroke="#FFE2B8" strokeWidth="9" opacity="0.8" transform="rotate(-18)" /></g>
        <path d="M120 120 380 220" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" /><circle cx="120" cy="120" r="6" fill="#FFFFFF" />
      </g>
    );
  }
  if (kind === "aurora") {
    return (
      <g>
        <defs>
          <linearGradient id={`${id}-au`} x2="0" y2="1"><stop stopColor="#06122E" /><stop offset="1" stopColor="#14507A" /></linearGradient>
          <linearGradient id={`${id}-rb`} x2="0" y2="1"><stop stopColor="#7CFFB2" stopOpacity="0" /><stop offset="0.5" stopColor="#7CFFB2" stopOpacity="0.75" /><stop offset="1" stopColor="#7CA8FF" stopOpacity="0" /></linearGradient>
          <filter id={`${id}-bl`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        <rect width="1200" height="760" fill={`url(#${id}-au)`} />
        {DOTS.slice(0, 80).map((d, i) => <circle key={i} className={i % 4 === 0 ? "g-twinkle" : undefined} style={{ animationDelay: `${(i % 8) * 0.5}s` }} cx={d.x} cy={d.y} r={d.r} fill="#FFFFFF" />)}
        <g filter={`url(#${id}-bl)`}>
          <path d="M0 220Q260 60 520 200T1040 160T1200 230V420Q960 300 700 400T240 380T0 450Z" fill={`url(#${id}-rb)`} />
          <path d="M80 130Q340 20 620 120T1140 90V230Q900 200 640 260T80 280Z" fill="#E08BFF" opacity="0.28" />
        </g>
        <path d="M0 640Q300 600 600 650T1200 620V760H0Z" fill="#CFE6F2" opacity="0.85" />
        <path d="M200 700l120-20 90 30 130-24M700 690l80 18 110-26" stroke="#FFFFFF" strokeWidth="3" fill="none" opacity="0.8" strokeLinecap="round" />
      </g>
    );
  }
  if (kind === "sky") {
    return (
      <g>
        <defs><linearGradient id={`${id}-sk`} x2="0" y2="1"><stop stopColor="#6FB6EC" /><stop offset="1" stopColor="#DDF0FA" /></linearGradient></defs>
        <rect width="1200" height="760" fill={`url(#${id}-sk)`} />
        {[[220, 160, 1.6], [820, 110, 1.3], [1000, 420, 1.8], [380, 560, 1.4], [120, 400, 1]].map(([x, y, s]) => (
          <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" opacity="0.92"><ellipse rx="90" ry="26" /><ellipse cx="-44" cy="-16" rx="46" ry="28" /><ellipse cx="30" cy="-22" rx="52" ry="32" /></g>
        ))}
        <g transform="translate(980 150) rotate(18)"><path d="M0-40 26 0 0 40-26 0Z" fill="#F2A65E" /><path d="M0-40 26 0H-26Z" fill="#E8664F" /></g>
      </g>
    );
  }
  if (kind === "glass") {
    return (
      <g>
        <defs><linearGradient id={`${id}-gl`} x2="0" y2="1"><stop stopColor="#BFE3C0" /><stop offset="1" stopColor="#5E9E6C" /></linearGradient></defs>
        <rect width="1200" height="760" fill={`url(#${id}-gl)`} />
        {[[120, 700, -30], [360, 740, 12], [820, 720, -8], [1080, 700, 28]].map(([x, y, a]) => (
          <path key={x} d="M0 0q60-200 20-340q80 120 20 340Z" fill="#3F8A4F" opacity="0.55" transform={`translate(${x} ${y}) rotate(${a}) scale(1.6)`} />
        ))}
        {Array.from({ length: 60 }, (_, i) => <ellipse key={i} cx={(i * 211) % 1200} cy={(i * 97) % 760} rx={3 + (i % 4)} ry={5 + (i % 5)} fill="#FFFFFF" opacity="0.45" />)}
        <path d="M0 250H1200M0 500H1200M300 0V760M600 0V760M900 0V760" stroke="#7B8F77" strokeWidth="8" opacity="0.7" />
      </g>
    );
  }
  const [top, bottom, light] = PALETTE[kind as keyof typeof PALETTE];
  return (
    <g>
      <defs><linearGradient id={`${id}-w`} x2="0" y2="1"><stop stopColor={top} /><stop offset="1" stopColor={bottom} /></linearGradient></defs>
      <rect width="1200" height="760" fill={`url(#${id}-w)`} />
      {kind === "ice" ? (
        <g stroke={light} fill="none" strokeLinecap="round" opacity="0.8">
          <path d="M100 120l180 60 90-40 160 90M700 90l140 80 120-30 160 100M60 520l200-60 110 50 170-70M760 560l150 50 140-60" strokeWidth="3" />
          {DOTS.slice(0, 40).map((d, i) => <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 7) * 0.5}s` }} cx={d.x} cy={d.y} r="3" fill={light} stroke="none" />)}
        </g>
      ) : (
        <g fill="none" stroke={light} strokeLinecap="round">
          {GLINT.map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.w / 2} -3 ${g.w} 0`} strokeWidth={i % 4 === 0 ? 2 : 1} className="lake-glint" style={{ animationDelay: `${-(i % 13) * 0.54}s`, animationDuration: "7s" }} />)}
          {kind === "stream" && Array.from({ length: 16 }, (_, i) => <ellipse key={i} cx={(i * 211) % 1180 + 20} cy={80 + ((i * 97) % 640)} rx="9" ry="4" fill="#B79BE6" stroke="none" opacity="0.8" />)}
          {kind === "lagoon" && Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${(i * 173) % 1100 + 40} ${600 + ((i * 29) % 120)}q14-30 28 0q14-30 28 0`} stroke="#FF9DB0" strokeWidth="5" opacity="0.55" />)}
        </g>
      )}
    </g>
  );
}
