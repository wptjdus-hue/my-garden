// 다른 정원 놀러가기에서 만나는 색다른 풍경 세 곳(바닷가 · 라벤더 들판 · 눈 내린 숲).
// 모두 1200×720 한 장의 그림이고, 걷는 자리(양쪽 둑 y 380~535, 가운데 다리 y 410~450)는
// 연못 정원과 같게 맞춰 두었다. 서로 다른 무늬가 되도록 숫자는 모두 고정값을 쓴다.
import { useId, type ReactNode } from "react";

const W = 1200;
const H = 720;
const r1 = (n: number) => Math.round(n * 10) / 10;

function Bridge({ deck, edge, post, rail }: { deck: string; edge: string; post: string; rail?: string }) {
  return (
    <g>
      {[340, 420, 500, 580, 660, 740].map((x) => <rect key={x} x={x} y={448} width="10" height="70" fill={post} opacity="0.85" />)}
      <rect x="315" y="404" width="475" height="48" rx="6" fill={deck} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${330 + i * 30} 406v44`} stroke={edge} strokeWidth="1.6" opacity="0.55" />)}
      <path d="M315 408h475" stroke={edge} strokeWidth="3" opacity="0.6" />
      {rail && <path d="M320 404q240-18 465 0" stroke={rail} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.9" />}
    </g>
  );
}

// ───────────── 바닷가 언덕 ─────────────
export function SeasideScenery() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#7DBFEF" /><stop offset="1" stopColor="#E3F3FB" /></linearGradient>
        <linearGradient id={`${id}-sea`} x2="0" y2="1"><stop offset="0" stopColor="#7FC6DE" /><stop offset="1" stopColor="#2F86B4" /></linearGradient>
        <linearGradient id={`${id}-cove`} x2="0" y2="1"><stop offset="0" stopColor="#62C2CF" /><stop offset="1" stopColor="#2A7FA8" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle cx="210" cy="120" r="46" fill="#FFF6C9" opacity="0.9" />
      <circle cx="210" cy="120" r="80" fill="#FFF6C9" opacity="0.25" />
      {[[620, 90, 1], [930, 140, 0.8], [90, 230, 0.7]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" opacity="0.92">
          <ellipse rx="70" ry="22" /><ellipse cx="-34" cy="-12" rx="38" ry="22" /><ellipse cx="22" cy="-18" rx="42" ry="26" />
        </g>
      ))}
      <rect y="262" width={W} height="170" fill={`url(#${id}-sea)`} />
      {Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${(i * 173) % 1100 + 40} ${280 + ((i * 37) % 110)}q22-6 44 0`} stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" />)}
      <g transform="translate(560 300)">
        <path d="M-34 8h74q-8 16-30 16h-18q-20 0-26-16Z" fill="#B65B4A" />
        <path d="M2-62v66l30-6q-4-34-30-60Z" fill="#FFFFFF" /><path d="M-4-52v54l-26-4q4-28 26-50Z" fill="#F6E9C8" />
      </g>
      <path d="M840 400q60-90 150-96 70-2 210 96Z" fill="#6FA365" />
      <path d="M840 400q60-60 150-64 80 4 210 64Z" fill="#8DBA73" opacity="0.8" />
      <g transform="translate(1010 300)">
        <path d="M-17 0 -11-92h22l6 92Z" fill="#FFFFFF" /><path d="M-15-26h30l-2 14h-26ZM-12-66h24l-1 14h-22Z" fill="#D9503F" />
        <rect x="-14" y="-110" width="28" height="18" rx="3" fill="#FFE9A3" /><path d="M-18-110 0-126 18-110Z" fill="#D9503F" />
        <path d="M-120-100 -20-100M20-100l110-14" stroke="#FFF3B0" strokeWidth="3" opacity="0.35" />
      </g>
      <path d="M0 330q90-30 200-10 80 14 150 70H0Z" fill="#7FB070" opacity="0.9" />
      <rect y="440" width={W} height={H - 440} fill={`url(#${id}-cove)`} />
      {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${(i * 211) % 1180} ${560 + ((i * 53) % 150)}q18-8 36 0t36 0`} stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />)}
      <path d="M0 380Q120 360 330 392V540Q170 566 0 540Z" fill="#7DB168" />
      <path d="M0 380Q120 360 330 392V404Q170 380 0 392Z" fill="#9AC981" />
      <path d="M0 520Q170 548 330 528V540Q170 566 0 540Z" fill="#E9D8A6" />
      <path d="M783 392Q960 360 1200 380V540Q1000 566 783 534Z" fill="#7DB168" />
      <path d="M783 392Q960 360 1200 380V392Q980 376 783 404Z" fill="#9AC981" />
      <path d="M783 522Q1000 556 1200 530V540Q1000 566 783 534Z" fill="#E9D8A6" />
      <Bridge deck="#B98B5A" edge="#7C5A38" post="#6B4A2E" rail="#E9D8A6" />
      {[[46, 560], [150, 586], [1090, 566], [1160, 600]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="46" ry="22" fill="#7F8C97" />)}
      {[[70, 440], [250, 462], [880, 450], [1120, 470]].map(([x, y]) => (
        <g key={x} stroke="#C7D77C" strokeWidth="2.4" strokeLinecap="round" fill="none">
          <path d={`M${x} ${y}q-6-24-16-30M${x} ${y}q2-28 0-38M${x} ${y}q8-22 18-28`} />
        </g>
      ))}
      {[[150, 200], [250, 150], [800, 190]].map(([x, y]) => <path key={x} d={`M${x} ${y}q12-14 24 0q12-14 24 0`} stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />)}
    </g>
  );
}

// ───────────── 라벤더 들판 ─────────────
function LavenderRow({ x0, x1, y, size, tone }: { x0: number; x1: number; y: number; size: number; tone: string }) {
  const count = Math.floor((x1 - x0) / (size * 1.5));
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const x = x0 + i * size * 1.5 + ((i * 7) % 5);
        return (
          <g key={i}>
            <path d={`M${r1(x)} ${y}v${-size * 0.7}`} stroke="#6F8A58" strokeWidth={r1(size * 0.1)} />
            <ellipse cx={r1(x)} cy={r1(y - size * 1.1)} rx={r1(size * 0.28)} ry={r1(size * 0.8)} fill={tone} />
            <ellipse cx={r1(x - size * 0.14)} cy={r1(y - size * 0.9)} rx={r1(size * 0.2)} ry={r1(size * 0.6)} fill="#FFFFFF" opacity="0.18" />
          </g>
        );
      })}
    </g>
  );
}

export function LavenderScenery() {
  const id = useId();
  const tones = ["#8E6FC4", "#A98BDB", "#7C5CB5", "#B79BE6"];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#B8A5E6" /><stop offset="0.55" stopColor="#F2C4D4" /><stop offset="1" stopColor="#FBD9B8" /></linearGradient>
        <linearGradient id={`${id}-stream`} x2="0" y2="1"><stop offset="0" stopColor="#C9C8F2" /><stop offset="1" stopColor="#8E9BDC" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle cx="300" cy="330" r="140" fill="#FFF0C9" opacity="0.35" />
      <circle cx="300" cy="330" r="62" fill="#FFF3CF" />
      {[[700, 120, 1], [980, 180, 0.8], [140, 150, 0.7]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" opacity="0.55"><ellipse rx="90" ry="16" /><ellipse cx="30" cy="-10" rx="50" ry="14" /></g>
      ))}
      <path d="M0 360Q200 290 420 350T820 330T1200 350V400H0Z" fill="#B7A3D8" />
      <path d="M0 385Q260 330 520 378T1200 372V420H0Z" fill="#9E8FCB" />
      <g transform="translate(880 300)">
        <path d="M-16 80 -10-10h20l6 90Z" fill="#F6E7DA" /><path d="M-14-10h28l-14-22Z" fill="#B86B5E" />
        <g stroke="#E8D6C6" strokeWidth="6" strokeLinecap="round"><path d="M0-14-46-60M0-14 46-60M0-14-46 32M0-14 46 32" /></g>
        <g fill="#FFFFFF" opacity="0.5"><path d="M0-14-46-60l12 22ZM0-14 46 32l-12-22Z" /></g>
      </g>
      <rect y="396" width={W} height={H - 396} fill="#8CB06E" />
      <rect y="396" width={W} height="10" fill="#A9C788" />
      <rect y="440" width={W} height={H - 440} fill={`url(#${id}-stream)`} opacity="0.95" />
      <path d="M0 440H1200" stroke="#FFFFFF" strokeWidth="2" opacity="0.4" />
      {Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${(i * 233) % 1150} ${470 + ((i * 61) % 220)}q26-8 52 0`} stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />)}
      <path d="M0 384Q120 372 330 396V540Q170 556 0 536Z" fill="#8CB06E" />
      <path d="M783 396Q960 372 1200 384V536Q1000 560 783 534Z" fill="#8CB06E" />
      {[388, 414, 440, 466, 492, 518].map((y, i) => <LavenderRow key={`l${y}`} x0={6 + (i % 2) * 8} x1={326} y={y} size={r1(8 + i * 2.2)} tone={tones[i % 4]} />)}
      {[390, 416, 442, 468, 494, 520].map((y, i) => <LavenderRow key={`r${y}`} x0={792 + (i % 2) * 8} x1={1196} y={y} size={r1(8 + i * 2.2)} tone={tones[(i + 1) % 4]} />)}
      <Bridge deck="#C8A27A" edge="#8A6648" post="#7B5B40" rail="#C9B3EA" />
      {[[60, 640, 1.5], [200, 690, 1.2], [1050, 650, 1.6], [1150, 700, 1.3]].map(([x, y, s]) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d="M0 0v-90" stroke="#6F8A58" strokeWidth="5" />
          <ellipse cy="-110" rx="12" ry="44" fill="#8E6FC4" /><ellipse cx="-4" cy="-120" rx="6" ry="26" fill="#FFFFFF" opacity="0.18" />
        </g>
      ))}
    </g>
  );
}

// ───────────── 눈 내린 숲 ─────────────
function Pine({ x, y, s, snow = true }: { x: number; y: number; s: number; snow?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-5" y="-6" width="10" height="22" fill="#6B5B52" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <path d={`M${-52 + i * 9} ${-8 - i * 34}L0 ${-52 - i * 34}L${52 - i * 9} ${-8 - i * 34}Z`} fill="#3E6B58" />
          {snow && <path d={`M${-28 + i * 6} ${-26 - i * 34}Q0 ${-44 - i * 34} ${28 - i * 6} ${-26 - i * 34}L0 ${-52 - i * 34}Z`} fill="#F4F8FC" opacity="0.92" />}
        </g>
      ))}
    </g>
  );
}

export function SnowScenery() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#B7C9E2" /><stop offset="1" stopColor="#EEF3FA" /></linearGradient>
        <linearGradient id={`${id}-ice`} x2="0" y2="1"><stop offset="0" stopColor="#D9ECF6" /><stop offset="1" stopColor="#9EC4DE" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle cx="900" cy="110" r="34" fill="#FFFFFF" opacity="0.85" /><circle cx="900" cy="110" r="70" fill="#FFFFFF" opacity="0.25" />
      <path d="M0 340Q160 270 330 330T700 320T1000 330T1200 310V420H0Z" fill="#C5D4E6" />
      {Array.from({ length: 18 }, (_, i) => <Pine key={i} x={20 + i * 68} y={380 + ((i * 17) % 18)} s={r1(0.5 + ((i * 7) % 5) * 0.06)} />)}
      <g transform="translate(1030 330)">
        <path d="M-60 60V0L0-46 60 0V60Z" fill="#8C6A52" /><path d="M-70 4 0-54 70 4Z" fill="#F4F8FC" /><path d="M-70 4 0-54 70 4" stroke="#D8E4F0" strokeWidth="3" fill="none" />
        <rect x="-36" y="14" width="24" height="24" fill="#FFD98A" /><rect x="18" y="14" width="24" height="24" fill="#FFD98A" />
        <rect x="28" y="-58" width="14" height="30" fill="#7A5A46" />
        <path d="M34-62q-8-18 6-30t-4-28" stroke="#FFFFFF" strokeWidth="7" fill="none" strokeLinecap="round" opacity="0.7" />
      </g>
      <rect y="410" width={W} height={H - 410} fill="#F2F7FC" />
      <rect y="440" width={W} height={H - 440} fill={`url(#${id}-ice)`} />
      {[[420, 580, 120], [600, 640, 160], [820, 600, 100]].map(([x, y, w]) => <path key={x} d={`M${x} ${y}l${w * 0.4}-10 ${w * 0.3}14 ${w * 0.3}-8`} stroke="#FFFFFF" strokeWidth="2.4" fill="none" opacity="0.8" />)}
      <path d="M0 384Q120 366 330 394V540Q170 556 0 536Z" fill="#FAFCFF" />
      <path d="M0 520Q170 548 330 526V540Q170 556 0 536Z" fill="#D5E2F0" />
      <path d="M783 394Q960 366 1200 384V536Q1000 560 783 534Z" fill="#FAFCFF" />
      <path d="M783 522Q1000 556 1200 528V536Q1000 560 783 534Z" fill="#D5E2F0" />
      <Bridge deck="#8C6A52" edge="#5E4636" post="#5E4636" />
      <path d="M315 404h475" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.9" />
      {Array.from({ length: 13 }, (_, i) => <circle key={i} cx={330 + i * 37} cy={r1(412 + Math.sin(i) * 4)} r="3.4" fill={["#FFD98A", "#F4A6A0", "#9ED5A8"][i % 3]} />)}
      <Pine x={70} y={700} s={1.4} /><Pine x={170} y={720} s={1} /><Pine x={1130} y={710} s={1.5} />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 9) * 0.4}s` }} cx={(i * 197) % W} cy={(i * 131) % H} r={i % 4 === 0 ? 2.6 : 1.6} fill="#FFFFFF" opacity="0.85" />)}
    </g>
  );
}

export type SceneryKind = "seaside" | "lavender" | "snow";
export const SCENERY: Record<SceneryKind, () => ReactNode> = {
  seaside: SeasideScenery,
  lavender: LavenderScenery,
  snow: SnowScenery,
};
