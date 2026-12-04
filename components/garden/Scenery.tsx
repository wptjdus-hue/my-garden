// 다른 정원 놀러가기에서 만나는 색다른 풍경 여섯 곳(바닷가 · 라벤더 들판 · 눈 내린 숲 · 야자수 섬 · 우주 · 북극).
// 모두 1200×720 한 장의 그림이고, 걷는 자리(y 380~535)는 lib/garden-avatar.ts 의 walkLayout 과 맞춰 두었다(우주만 가운데 섬이 낮다). 서로 다른 무늬가 되도록 숫자는 모두 고정값을 쓴다.
import { useId, type ReactNode } from "react";

const W = 1200;
const H = 720;
const r1 = (n: number) => Math.round(n * 10) / 10;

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
      <path d="M0 382Q300 358 600 384T1200 380V540Q600 574 0 540Z" fill="#7DB168" />
      <path d="M0 382Q300 358 600 384T1200 380V396Q600 372 0 398Z" fill="#9AC981" />
      <path d="M0 520Q600 556 1200 522V540Q600 574 0 540Z" fill="#E9D8A6" />
      <g>
        <rect x="536" y="538" width="128" height="180" fill="#B98B5A" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M536 ${556 + i * 22}h128`} stroke="#7C5A38" strokeWidth="2" opacity="0.6" />)}
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x="528" y={546 + i * 46} width="10" height="40" fill="#6B4A2E" /><rect x="662" y={546 + i * 46} width="10" height="40" fill="#6B4A2E" /></g>)}
      </g>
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
      <path d="M0 384Q300 372 600 394T1200 384V536Q600 566 0 536Z" fill="#8CB06E" />
      <path d="M552 394Q536 470 596 540H704Q640 470 654 394Z" fill="#E7D3B3" />
      {[388, 414, 440, 466, 492, 518].map((y, i) => <LavenderRow key={`l${y}`} x0={6 + (i % 2) * 8} x1={520} y={y} size={r1(8 + i * 2.2)} tone={tones[i % 4]} />)}
      {[390, 416, 442, 468, 494, 520].map((y, i) => <LavenderRow key={`r${y}`} x0={690 + (i % 2) * 8} x1={1196} y={y} size={r1(8 + i * 2.2)} tone={tones[(i + 1) % 4]} />)}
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
      <path d="M0 384Q300 366 600 392T1200 384V536Q600 566 0 536Z" fill="#FAFCFF" />
      <path d="M0 520Q600 556 1200 524V536Q600 566 0 536Z" fill="#D5E2F0" />
      <ellipse cx="600" cy="480" rx="176" ry="40" fill="#BFE0F2" /><ellipse cx="600" cy="476" rx="156" ry="31" fill="#DDF1FA" />
      <path d="M500 478l36-8 30 10 40-12 36 8M560 490l20 8M640 468l18-10" stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.85" strokeLinecap="round" />
      <g transform="translate(230 482)">
        <circle cy="-14" r="22" fill="#FFFFFF" stroke="#D5E2F0" strokeWidth="2" /><circle cy="-46" r="15" fill="#FFFFFF" stroke="#D5E2F0" strokeWidth="2" />
        <circle cx="-5" cy="-48" r="1.8" fill="#3B4A5E" /><circle cx="5" cy="-48" r="1.8" fill="#3B4A5E" /><path d="M0-45l9 3-9 2Z" fill="#F29A4A" />
        <path d="M-16-36q16 8 32 0" stroke="#D9503F" strokeWidth="5" fill="none" /><rect x="-10" y="-70" width="20" height="14" fill="#3B4A5E" /><rect x="-15" y="-58" width="30" height="4" fill="#3B4A5E" />
      </g>
      <Pine x={70} y={700} s={1.4} /><Pine x={170} y={720} s={1} /><Pine x={1130} y={710} s={1.5} />
      {Array.from({ length: 70 }, (_, i) => <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 9) * 0.4}s` }} cx={(i * 197) % W} cy={(i * 131) % H} r={i % 4 === 0 ? 2.6 : 1.6} fill="#FFFFFF" opacity="0.85" />)}
    </g>
  );
}

// ───────────── 야자수 섬 ─────────────
function Palm({ x, y, s, lean = 1 }: { x: number; y: number; s: number; lean?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s * lean} ${s})`}>
      <path d="M0 0q8-50 22-96l8 2q-12 44-18 94Z" fill="#9A6B43" />
      {[-70, -35, 0, 35, 70].map((a) => <path key={a} d="M26-96q40-30 78-4q-40-8-78 4Z" fill={a % 2 ? "#3F9B5F" : "#52B070"} transform={`rotate(${a} 26 -96)`} />)}
      <circle cx="22" cy="-92" r="5" fill="#6B4A2E" /><circle cx="34" cy="-90" r="5" fill="#6B4A2E" />
    </g>
  );
}

export function IslandScenery() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#FFC98F" /><stop offset="0.5" stopColor="#FFE8C4" /><stop offset="1" stopColor="#BDEBF2" /></linearGradient>
        <linearGradient id={`${id}-sea`} x2="0" y2="1"><stop offset="0" stopColor="#6FE0D2" /><stop offset="1" stopColor="#1FA6B5" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle cx="600" cy="250" r="70" fill="#FFF3C9" /><circle cx="600" cy="250" r="140" fill="#FFE2A0" opacity="0.35" />
      <rect y="262" width={W} height={H - 262} fill={`url(#${id}-sea)`} />
      <path d="M440 262h320v14H440Z" fill="#FFF3C9" opacity="0.5" />
      {[[120, 300, 90], [980, 290, 70], [250, 280, 50]].map(([x, y, w]) => <path key={x} d={`M${x - w} ${y}q${w * 0.4}-${w * 0.5} ${w}-${w * 0.35}t${w}${w * 0.35}Z`} fill="#4E9A7A" opacity="0.8" />)}
      {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${(i * 157) % 1150 + 20} ${290 + ((i * 41) % 400)}q16-7 32 0t32 0`} stroke="#FFFFFF" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />)}
      <g transform="translate(560 330)">
        <path d="M-50 0h100q-10 20-50 20T-50 0Z" fill="#C9824B" /><path d="M0 0V-100l60 80Z" fill="#FFFFFF" /><path d="M-6 -4V-84l-40 70Z" fill="#FF8F7A" />
      </g>
      <path d="M0 384Q300 360 600 384T1200 380V540Q600 574 0 542Z" fill="#F4E2B0" />
      <path d="M0 384Q300 360 600 384T1200 380V398Q600 376 0 400Z" fill="#7BCB8E" />
      <path d="M0 524Q600 558 1200 526V540Q600 574 0 542Z" fill="#E4CB92" />
      <rect x="330" y="470" width="400" height="30" rx="4" fill="#C99A62" />
      {Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${344 + i * 30} 472v26`} stroke="#8A6338" strokeWidth="2" opacity="0.6" />)}
      <g transform="translate(500 452)"><path d="M0 0v-50" stroke="#7A5530" strokeWidth="4" /><path d="M-44 -48q44-34 88 0Z" fill="#FF8F7A" /><path d="M-15 -48q15-30 30 0Z" fill="#FFFFFF" opacity="0.6" /></g>
      <g>
        <rect x="570" y="540" width="70" height="170" fill="#C99A62" />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M570 ${558 + i * 22}h70`} stroke="#8A6338" strokeWidth="2" opacity="0.6" />)}
        {[0, 1, 2].map((i) => <g key={i}><rect x="562" y={548 + i * 50} width="9" height="38" fill="#7A5530" /><rect x="639" y={548 + i * 50} width="9" height="38" fill="#7A5530" /></g>)}
      </g>
      <Palm x={90} y={470} s={1.3} lean={1} /><Palm x={230} y={500} s={0.95} lean={-1} /><Palm x={1100} y={480} s={1.4} lean={-1} /><Palm x={960} y={452} s={0.9} />
      {[[300, 520], [850, 500], [1060, 530], [60, 520]].map(([x, y]) => <path key={x} d={`M${x} ${y}q10-14 20 0q-10 8-20 0Z`} fill="#FF9DB0" />)}
      {[[200, 160], [300, 130], [880, 180]].map(([x, y]) => <path key={x} d={`M${x} ${y}q12-14 24 0q12-14 24 0`} stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" />)}
    </g>
  );
}

// ───────────── 별이 떠 있는 우주 ─────────────
export function SpaceScenery() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#090B2E" /><stop offset="0.6" stopColor="#2B1F63" /><stop offset="1" stopColor="#5A3A8F" /></linearGradient>
        <radialGradient id={`${id}-neb`}><stop offset="0" stopColor="#FF8FD0" stopOpacity="0.55" /><stop offset="1" stopColor="#FF8FD0" stopOpacity="0" /></radialGradient>
        <radialGradient id={`${id}-neb2`}><stop offset="0" stopColor="#6FE3FF" stopOpacity="0.45" /><stop offset="1" stopColor="#6FE3FF" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <ellipse cx="300" cy="200" rx="360" ry="160" fill={`url(#${id}-neb)`} /><ellipse cx="900" cy="330" rx="340" ry="150" fill={`url(#${id}-neb2)`} />
      {Array.from({ length: 120 }, (_, i) => <circle key={i} className={i % 3 === 0 ? "g-twinkle" : undefined} style={{ animationDelay: `${(i % 9) * 0.45}s` }} cx={(i * 211) % W} cy={(i * 127) % 520} r={i % 7 === 0 ? 2.2 : 1.1} fill="#FFF8E0" opacity="0.9" />)}
      <g transform="translate(900 170)">
        <circle r="90" fill="#F2A65E" /><path d="M-90 -10q90 40 180-10v24q-90 50-180 10Z" fill="#E5864A" opacity="0.7" /><path d="M-82 -48q80 24 164-6" stroke="#FFD9A0" strokeWidth="6" fill="none" opacity="0.5" />
        <ellipse rx="150" ry="26" fill="none" stroke="#FFE2B8" strokeWidth="7" opacity="0.8" transform="rotate(-18)" />
      </g>
      <circle cx="260" cy="130" r="38" fill="#CFD6E8" /><circle cx="248" cy="120" r="8" fill="#B3BCD4" /><circle cx="274" cy="144" r="6" fill="#B3BCD4" />
      <circle cx="560" cy="260" r="16" fill="#7FD3FF" /><circle cx="1110" cy="330" r="12" fill="#FF8FA8" />
      <path d="M0 384Q120 368 330 394V540Q170 566 0 542Z" fill="#8E86B8" />
      <path d="M0 384Q120 368 330 394V404Q170 380 0 392Z" fill="#B6AEDC" />
      <path d="M783 394Q960 368 1200 384V536Q1000 562 783 534Z" fill="#8E86B8" />
      <path d="M783 394Q960 368 1200 384V396Q1000 378 783 406Z" fill="#B6AEDC" />
      {[[80, 470, 26], [220, 500, 18], [900, 470, 22], [1100, 500, 30], [1010, 440, 14]].map(([x, y, r]) => <g key={x}><ellipse cx={x} cy={y} rx={r} ry={r * 0.4} fill="#6E6798" /><ellipse cx={x} cy={y - 2} rx={r * 0.8} ry={r * 0.28} fill="#A49DCC" /></g>)}
      <g transform="translate(1030 410)">
        <path d="M0-120q26 26 24 76v28H-24v-28q-2-50 24-76Z" fill="#F4F6FF" /><circle cy="-80" r="11" fill="#7FD3FF" stroke="#C9D2F2" strokeWidth="3" />
        <path d="M-24-44 -46-10h22ZM24-44 46-10H24Z" fill="#FF6F8A" /><path d="M-12-16h24l-12 26Z" fill="#FFB347" />
      </g>
      <g transform="translate(120 420)"><path d="M0 0v-70" stroke="#EDEBFF" strokeWidth="4" /><path d="M0-70h44l-10 14 10 14H0Z" fill="#FF8FA8" /></g>
      <path d="M350 534Q560 568 760 534L680 650 600 604 500 664Z" fill="#6E6798" />
      <path d="M326 470Q550 448 778 470V534Q550 566 326 534Z" fill="#8E86B8" />
      <path d="M326 470Q550 448 778 470V482Q550 462 326 482Z" fill="#B6AEDC" />
      {Array.from({ length: 7 }, (_, i) => <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 5) * 0.6}s` }} cx={380 + i * 55} cy={r1(506 + Math.sin(i) * 6)} r="4" fill="#CFF6FF" />)}
      {[[560, 600, 40], [700, 650, 28], [450, 660, 20]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#6E6798" opacity="0.9" />)}
    </g>
  );
}

// ───────────── 북극 오로라 ─────────────
export function ArcticScenery() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop offset="0" stopColor="#070F2B" /><stop offset="1" stopColor="#1D4A72" /></linearGradient>
        <linearGradient id={`${id}-au`} x2="0" y2="1"><stop offset="0" stopColor="#7CFFB2" stopOpacity="0" /><stop offset="0.5" stopColor="#7CFFB2" stopOpacity="0.7" /><stop offset="1" stopColor="#7CA8FF" stopOpacity="0" /></linearGradient>
        <linearGradient id={`${id}-sea`} x2="0" y2="1"><stop offset="0" stopColor="#1E5C86" /><stop offset="1" stopColor="#0C2F4F" /></linearGradient>
        <filter id={`${id}-blur`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      {Array.from({ length: 90 }, (_, i) => <circle key={i} className={i % 4 === 0 ? "g-twinkle" : undefined} style={{ animationDelay: `${(i % 8) * 0.5}s` }} cx={(i * 193) % W} cy={(i * 109) % 330} r={i % 6 === 0 ? 2 : 1} fill="#FFFFFF" opacity="0.9" />)}
      <g filter={`url(#${id}-blur)`}>
        <path d="M0 150Q200 40 400 140T800 120T1200 150V260Q1000 190 800 250T400 240T0 270Z" fill={`url(#${id}-au)`} />
        <path d="M100 100Q300 20 520 90T980 60V150Q800 120 560 170T100 190Z" fill="#E08BFF" opacity="0.28" />
      </g>
      <path d="M0 360 160 250 280 330 430 230 600 340 760 240 940 340 1080 260 1200 340V430H0Z" fill="#3B6F9C" />
      <path d="M160 250 120 290 170 280 200 300ZM430 230 380 280 430 268 470 292ZM760 240 710 290 770 278 810 300ZM1080 260 1040 300 1090 290 1120 306Z" fill="#EAF6FF" />
      <rect y="420" width={W} height={H - 420} fill={`url(#${id}-sea)`} />
      {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${(i * 241) % 1100 + 30} ${470 + ((i * 59) % 230)}q24-7 48 0`} stroke="#8FD0F2" strokeWidth="2" fill="none" opacity="0.4" strokeLinecap="round" />)}
      <path d="M0 384Q300 366 600 390T1200 384V540Q600 574 0 542Z" fill="#E4F2FC" />
      <path d="M0 384Q300 366 600 390T1200 384V398Q600 374 0 398Z" fill="#FFFFFF" />
      <path d="M0 524Q600 558 1200 526V540Q600 574 0 542Z" fill="#A9D2EE" />
      <path d="M420 470l40-10 30 14 46-12 38 10M540 500l24 10M700 470l20-12" stroke="#BFD9EC" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <ellipse cx="600" cy="486" rx="54" ry="13" fill="#CFE6F2" /><ellipse cx="600" cy="487" rx="40" ry="9" fill="#14436A" />
      {[[560, 600, 110], [760, 650, 80], [420, 660, 70]].map(([x, y, w]) => <path key={x} d={`M${x - w / 2} ${y}h${w}l-10 14h-${w - 20}Z`} fill="#DCEEF9" opacity="0.9" />)}
    </g>
  );
}

export type SceneryKind = "seaside" | "lavender" | "snow" | "island" | "space" | "arctic";
export const SCENERY: Record<SceneryKind, () => ReactNode> = {
  seaside: SeasideScenery,
  lavender: LavenderScenery,
  snow: SnowScenery,
  island: IslandScenery,
  space: SpaceScenery,
  arctic: ArcticScenery,
};
