// 정원 입구: 돌 아치와 생울타리(GateWall), 아치 안의 철문 두 짝(GateDoor).
// 좌표는 1000 × 1000 정사각형 기준. 아치 안쪽 구멍은 x 330~670, y 260~1000 (꼭대기는 반지름 170 반원).
// 문짝은 CSS 3D 로 돌려 열어야 해서, 벽과 따로 HTML 위에 겹쳐 그린다(EnterGarden).

// 서버와 브라우저의 소수점 끝자리가 달라 hydration 오류가 나지 않도록 반올림.
const r2 = (n: number) => Math.round(n * 100) / 100;
const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [r2(cx + r * Math.cos(a)), r2(cy + r * Math.sin(a))] as const;
};

// 생울타리 윗선: 몽글몽글한 덤불 모양
function hedgeTop(x0: number, x1: number, y: number) {
  let d = `M${x0} ${y}`;
  const step = 34;
  for (let x = x0, i = 0; x < x1; x += step, i++) {
    const nx = Math.min(x + step, x1);
    const bump = 16 + ((i * 7) % 3) * 6;
    d += ` Q ${x + (nx - x) / 2} ${y - bump} ${nx} ${y + ((i % 2) * 4 - 2)}`;
  }
  return d;
}

function Hedge({ x0, x1, id }: { x0: number; x1: number; id: string }) {
  const top = 345;
  const d = `${hedgeTop(x0, x1, top)} L${x1} 1000 L${x0} 1000Z`;
  const leaves = Array.from({ length: 170 }, (_, i) => {
    const x = x0 + ((i * 97) % (x1 - x0 + 1));
    const y = top - 18 + ((i * 61) % (1000 - top + 18));
    return { x, y, r: 9 + (i % 5) * 3, c: i % 3 };
  });
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill="url(#hedge)" />
      <g clipPath={`url(#${id})`}>
        {leaves.map((l, i) => (
          <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={["#A1AD87", "#697C65", "#A4AF89"][l.c]} opacity="0.32" />
        ))}
        {leaves
          .filter((_, i) => i % 9 === 0)
          .map((l, i) => (
            <circle key={`f${i}`} cx={l.x + 4} cy={l.y - 3} r="2.6" fill={i % 2 ? "#F6E7E2" : "#EFC6C3"} />
          ))}
      </g>
      {/* 윗선에 닿는 빛 */}
      <path d={hedgeTop(x0, x1, top)} stroke="#B9CC94" strokeOpacity="0.5" strokeWidth="5" fill="none" />
    </g>
  );
}

// 아치를 타고 오르는 장미 덩굴 (각도: 180 = 왼쪽, 270 = 꼭대기)
const ROSES = [196, 214, 236, 252, 300, 322, 341];
const VINE_LEAVES = [186, 192, 204, 209, 222, 229, 243, 258, 265, 282, 292, 308, 316, 330, 336, 350, 356];

export function GateWall({ open }: { open: boolean }) {
  const stone = "M300 1000 V430 A200 200 0 0 1 700 430 V1000 H670 V430 A170 170 0 0 0 330 430 V1000Z";
  return (
    <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="hedge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A4AF89" />
          <stop offset="0.5" stopColor="#79896D" />
          <stop offset="1" stopColor="#5E705C" />
        </linearGradient>
        <linearGradient id="gate-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#C3BBAB" />
          <stop offset="0.5" stopColor="#EAE3D5" />
          <stop offset="1" stopColor="#B6AD98" />
        </linearGradient>
        <radialGradient id="door-light" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor="#FFF6DC" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#FFE9C2" stopOpacity="0.45" />
          <stop offset="1" stopColor="#FFE9C2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ground-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF8EC" stopOpacity="0" />
          <stop offset="1" stopColor="#FFF8EC" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* 아치 안쪽에서 새어 나오는 빛 (열리면 더 밝아진다) */}
      <path
        d="M330 1000 V430 A170 170 0 0 1 670 430 V1000Z"
        fill="url(#door-light)"
        style={{ mixBlendMode: "screen", opacity: open ? 1 : 0.55, transition: "opacity 1.6s ease" }}
      />
      <ellipse cx="500" cy="420" rx="300" ry="260" fill="url(#door-light)" opacity={open ? 0.7 : 0.25} style={{ transition: "opacity 1.8s ease", mixBlendMode: "screen" }} />

      <Hedge x0={0} x1={300} id="hedge-l" />
      <Hedge x0={700} x1={1000} id="hedge-r" />

      {/* 돌 아치 */}
      <path d={stone} fill="url(#gate-stone)" stroke="#A99F8E" strokeWidth="2" />
      <g stroke="#B5A88A" strokeWidth="1.5" opacity="0.8">
        {[200, 220, 240, 260, 280, 300, 320, 340].map((deg) => {
          const [ax, ay] = polar(500, 430, 170, deg);
          const [bx, by] = polar(500, 430, 200, deg);
          return <line key={deg} x1={ax} y1={ay} x2={bx} y2={by} />;
        })}
        {[490, 550, 610, 670, 730, 790, 850, 910, 970].map((y) => (
          <g key={y}>
            <line x1="300" y1={y} x2="330" y2={y} />
            <line x1="670" y1={y} x2="700" y2={y} />
          </g>
        ))}
      </g>
      {/* 머릿돌 */}
      <path d="M484 226 L516 226 L512 262 L488 262Z" fill="#EFE6D2" stroke="#A99F8E" strokeWidth="2" />
      <circle cx="500" cy="244" r="5" fill="#B0A17D" />

      {/* 장미 덩굴 */}
      <path
        d={`M306 1000 C 296 800 314 640 306 500 ${(() => {
          const [x, y] = polar(500, 430, 204, 250);
          return `S ${x - 60} ${y + 20} ${x} ${y}`;
        })()}`}
        stroke="#788A6E"
        strokeWidth="3"
        fill="none"
      />
      {VINE_LEAVES.map((deg, i) => {
        const [x, y] = polar(500, 430, 200 + (i % 2 ? 6 : -4), deg);
        return <ellipse key={deg} cx={x} cy={y} rx="9" ry="4.5" fill={i % 2 ? "#99A787" : "#788A6E"} transform={`rotate(${deg + 60} ${x} ${y})`} />;
      })}
      {[560, 640, 700, 780, 860].map((y, i) => (
        <ellipse key={y} cx={i % 2 ? 296 : 314} cy={y} rx="9" ry="4.5" fill={i % 2 ? "#99A787" : "#788A6E"} transform={`rotate(${i % 2 ? -30 : 30} ${i % 2 ? 296 : 314} ${y})`} />
      ))}
      {ROSES.map((deg, i) => {
        const [x, y] = polar(500, 430, 202, deg);
        return (
          <g key={deg} transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 1.2 : 0.9})`}>
            <circle r="9" fill="#E9B7B5" />
            <circle r="6" fill="#F2CFCD" />
            <path d="M-3 0 a3 3 0 1 1 3 3" stroke="#D2878D" strokeWidth="1.4" fill="none" />
          </g>
        );
      })}
      {[620, 760].map((y) => (
        <g key={y} transform={`translate(${y === 620 ? 312 : 298} ${y})`}>
          <circle r="7" fill="#E9B7B5" />
          <circle r="4.5" fill="#F2CFCD" />
        </g>
      ))}

      {/* 기둥에 걸린 등불 */}
      {[268, 732].map((x) => (
        <g key={x}>
          <path d={`M${x < 500 ? 300 : 700} 540 H${x}`} stroke="#3B3A2E" strokeWidth="3" />
          <circle className="g-twinkle" style={{ animationDuration: "4s" }} cx={x} cy="580" r="60" fill="url(#lamp)" />
          <path d={`M${x} 540 v10`} stroke="#3B3A2E" strokeWidth="2" />
          <path d={`M${x - 11} 552 h22 l-3 34 h-16Z`} fill="#FFE9B5" stroke="#3B3A2E" strokeWidth="2.5" />
          <path d={`M${x - 13} 552 l13 -9 l13 9Z M${x - 9} 586 h18`} fill="#3B3A2E" stroke="#3B3A2E" strokeWidth="2" />
        </g>
      ))}

      {/* 땅 위 안개와 반딧불 */}
      <rect y="760" width="1000" height="240" fill="url(#ground-mist)" />
      {Array.from({ length: 18 }, (_, i) => (
        <circle
          key={i}
          className="g-mote"
          style={{ animationDuration: `${4 + (i % 4)}s`, animationDelay: `${-i * 0.7}s` }}
          cx={120 + ((i * 137) % 760)}
          cy={380 + ((i * 89) % 520)}
          r={i % 3 === 0 ? 3 : 2}
          fill="#FFF1B8"
        />
      ))}
    </svg>
  );
}

// ── 철문 한 짝 ── (왼쪽 기준. 오른쪽은 좌우 뒤집어 쓴다) viewBox 0 0 170 740
// 문 위쪽은 아치 원(중심 170,170 · 반지름 164)을 따라 둥글다.
const archY = (x: number) => r2(170 - Math.sqrt(164 * 164 - (170 - x) * (170 - x)));
const IRON = "#4F594B";
const GOLD = "#B0A17D";

export function GateDoor({ side }: { side: "left" | "right" }) {
  const bars = [30, 58, 86, 114, 142];
  return (
    <svg viewBox="0 0 170 740" className="h-full w-full" style={side === "right" ? { transform: "scaleX(-1)" } : undefined} preserveAspectRatio="none" aria-hidden="true">
      {/* 바깥 틀 */}
      <path d="M8 740 V170 A162 162 0 0 1 170 8 V740" fill="rgba(46,50,38,0.06)" stroke={IRON} strokeWidth="9" />
      <path d="M8 740 V170 A162 162 0 0 1 170 8" fill="none" stroke={GOLD} strokeWidth="1.4" opacity="0.8" />
      <line x1="166" y1="10" x2="166" y2="740" stroke={IRON} strokeWidth="7" />
      {/* 세로 창살 */}
      {bars.map((x) => (
        <line key={x} x1={x} y1={archY(x)} x2={x} y2="740" stroke={IRON} strokeWidth="4" />
      ))}
      {/* 가로대 */}
      {[300, 590, 700].map((y) => (
        <g key={y}>
          <line x1="8" y1={y} x2="170" y2={y} stroke={IRON} strokeWidth="7" />
          <line x1="8" y1={y - 2} x2="170" y2={y - 2} stroke={GOLD} strokeWidth="1" opacity="0.6" />
        </g>
      ))}
      {/* 아래칸 소용돌이 장식 */}
      {[44, 100].map((x) => (
        <path key={x} d={`M${x - 14} 690 c 0 -30 28 -30 28 -52 c 0 -14 -18 -16 -20 -4 M${x + 14} 600 c 0 30 -28 30 -28 52 c 0 14 18 16 20 4`} stroke={IRON} strokeWidth="3.5" fill="none" strokeLinecap="round" />
      ))}
      {/* 가로대 위 작은 창 끝 */}
      {bars.map((x) => (
        <path key={x} d={`M${x - 6} 296 L${x} 278 L${x + 6} 296Z`} fill={GOLD} />
      ))}
      {/* 가운데 반쪽 메달 — 두 짝이 닫히면 꽃 한 송이가 된다 */}
      <g transform="translate(170 395)">
        <path d="M0 -70 A70 70 0 0 0 0 70" fill="none" stroke={IRON} strokeWidth="6" />
        <path d="M0 -62 A62 62 0 0 0 0 62" fill="none" stroke={GOLD} strokeWidth="1.5" />
        {[-75, -45, -15, 15, 45, 75].map((a) => (
          <path key={a} d="M0 0 C -10 -14 -12 -36 0 -50 C 2 -36 2 -14 0 0Z" fill={GOLD} opacity="0.9" transform={`rotate(${a - 90})`} />
        ))}
        <circle r="10" fill={GOLD} />
        <circle r="5" fill="#F3DFA8" />
      </g>
      {/* 손잡이 고리 */}
      <circle cx="148" cy="490" r="11" fill="none" stroke={GOLD} strokeWidth="3.5" />
      <circle cx="148" cy="477" r="3.5" fill={GOLD} />
      {/* 창살을 타고 오른 담쟁이 */}
      {[640, 610, 572, 530, 500, 466, 430].map((y, i) => (
        <ellipse key={y} cx={i % 2 ? 36 : 24} cy={y} rx="9" ry="4.5" fill={i % 2 ? "#99A787" : "#788A6E"} transform={`rotate(${i % 2 ? -35 : 35} ${i % 2 ? 36 : 24} ${y})`} />
      ))}
      <path d="M30 740 C 26 660 34 560 28 420" stroke="#788A6E" strokeWidth="2" fill="none" />
      <circle cx="34" cy="590" r="5" fill="#F2CFCD" />
      <circle cx="24" cy="512" r="4" fill="#E9B7B5" />
    </svg>
  );
}
