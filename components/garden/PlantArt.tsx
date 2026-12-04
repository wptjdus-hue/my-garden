import { Watercolor } from "./Watercolor";
// 감정마다 다른 식물을 SVG 로 그린다. (0,0) 이 땅에 닿는 점이고 위쪽이 음수 y.
// 단계(0 새싹 → 3 만개)에 따라 키와 꽃의 수가 달라진다.
import type { ReactNode } from "react";
import { EMOTIONS, EMOTION_KEYS, emotionOf, type Bloom, type EmotionId, type EmotionKey } from "@/lib/emotions";
import type { GrowthStage } from "@/lib/garden";

const STEM = "#6F8A58";
const HEIGHT = [26, 58, 84, 106];
// 서버와 브라우저의 소수점 끝자리가 달라 hydration 오류가 나지 않도록 반올림한다.
const r2 = (n: number) => Math.round(n * 100) / 100;

// 그림 전체에서 한 번만 정의해 두는 그라데이션. 정원 그림과 작은 그림 둘 다 넣는다.
export function PlantDefs() {
  return (
    <>
      <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#A9C08A" />
        <stop offset="1" stopColor="#5D7A4D" />
      </linearGradient>
      <linearGradient id="leaf-soft" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#B9C9A3" />
        <stop offset="1" stopColor="#7C9670" />
      </linearGradient>
      {EMOTION_KEYS.map((k) => (
        <radialGradient key={k} id={`petal-${k}`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFDF6" stopOpacity="0.55" />
          <stop offset="0.25" stopColor={EMOTIONS[k].petal} />
          <stop offset="1" stopColor={EMOTIONS[k].petalDeep} />
        </radialGradient>
      ))}
    </>
  );
}

// ── 공통 조각 ──
function Leaf({ x = 0, y = 0, a = 0, len = 22, w = 7, fill = "url(#leaf)" }: { x?: number; y?: number; a?: number; len?: number; w?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d={`M0 0 Q ${len * 0.45} ${-w} ${len} 0 Q ${len * 0.5} ${w * 0.9} 0 0Z`} fill={fill} />
      <path d={`M1 0 Q ${len * 0.5} ${-w * 0.15} ${len * 0.9} 0`} stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="0.8" fill="none" />
    </g>
  );
}

function Stem({ h, bend = 0, w = 2.2 }: { h: number; bend?: number; w?: number }) {
  return <path d={`M0 0 Q ${bend * 1.6} ${-h * 0.5} ${bend} ${-h}`} stroke={STEM} strokeWidth={w} fill="none" strokeLinecap="round" />;
}

function Sprout({ tint }: { tint: string }) {
  return (
    <g>
      <path d="M0 0 Q 1 -9 0 -16" stroke={STEM} strokeWidth="2" fill="none" strokeLinecap="round" />
      <Leaf x={0} y={-15} a={-150} len={12} w={6} />
      <Leaf x={0} y={-15} a={-30} len={13} w={6} />
      <circle cx="0" cy="-17" r="2.2" fill={tint} opacity="0.9" />
    </g>
  );
}

function Ring({ n, r, rx, ry, fill, rot = 0, opacity = 1 }: { n: number; r: number; rx: number; ry: number; fill: string; rot?: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: n }, (_, i) => (
        <ellipse key={i} cx="0" cy={-r} rx={rx} ry={ry} fill={fill} transform={`rotate(${rot + (360 / n) * i})`} />
      ))}
    </g>
  );
}

// ── 식물별 그림 ──
function Sunflower({ s }: { s: GrowthStage }) {
  const e = EMOTIONS.joy;
  const h = HEIGHT[s];
  const head = (size: number) => (
    <g transform={`scale(${size}) rotate(-8)`}>
      <Ring n={16} r={11} rx={3.6} ry={9} fill={e.petalDeep} rot={11} />
      <Ring n={16} r={11} rx={3.8} ry={9.5} fill="url(#petal-joy)" />
      <circle r="9" fill={e.heart} />
      <circle r="9" fill="url(#petal-joy)" opacity="0.18" />
      {[0, 60, 120, 180, 240, 300].map((d) => (
        <circle key={d} r="0.9" cx={r2(5 * Math.cos((d * Math.PI) / 180))} cy={r2(5 * Math.sin((d * Math.PI) / 180))} fill="#3E2A18" opacity="0.7" />
      ))}
      <circle r="2.4" fill="#3E2A18" opacity="0.55" />
    </g>
  );
  return (
    <g>
      <Stem h={h} bend={3} w={3} />
      <Leaf x={1} y={-h * 0.35} a={-160} len={24} w={11} />
      <Leaf x={2} y={-h * 0.55} a={-20} len={22} w={10} />
      {s >= 3 && (
        <>
          <path d={`M2 ${-h * 0.5} Q 16 ${-h * 0.6} 20 ${-h * 0.72}`} stroke={STEM} strokeWidth="2" fill="none" />
          <g transform={`translate(20 ${-h * 0.72})`}>{head(0.62)}</g>
        </>
      )}
      <g transform={`translate(3 ${-h})`}>
        {s === 1 ? (
          <g>
            <circle r="6" fill="#7E9A5E" />
            <Ring n={8} r={6} rx={1.6} ry={3} fill={e.petal} />
          </g>
        ) : (
          head(s === 2 ? 0.85 : 1.05)
        )}
      </g>
    </g>
  );
}

function Lavender({ s }: { s: GrowthStage }) {
  const e = EMOTIONS.calm;
  const h = HEIGHT[s];
  const stems = s === 1 ? [-4, 4] : s === 2 ? [-9, 0, 8] : [-15, -7, 1, 8, 15];
  return (
    <g>
      {[-150, -125, -55, -30].map((a, i) => (
        <Leaf key={i} a={a} len={16} w={3} fill="url(#leaf-soft)" />
      ))}
      {stems.map((dx, i) => {
        const hh = h * (0.82 + ((i * 37) % 20) / 100);
        const spikes = s === 1 ? 3 : 7;
        return (
          <g key={i}>
            <path d={`M0 0 Q ${dx * 0.3} ${-hh * 0.5} ${dx} ${-hh}`} stroke="#7F9672" strokeWidth="1.3" fill="none" />
            {Array.from({ length: spikes }, (_, j) => {
              const t = j / spikes;
              const y = -hh - j * 4.2 + 14;
              const r = 3.2 - t * 1.6;
              return (
                <g key={j}>
                  <ellipse cx={dx - 1.6} cy={y} rx={r} ry={r * 1.35} fill={s === 1 ? "#A6AE9A" : `url(#petal-calm)`} transform={`rotate(-20 ${dx - 1.6} ${y})`} />
                  <ellipse cx={dx + 1.6} cy={y - 2} rx={r} ry={r * 1.35} fill={s === 1 ? "#B8B3C8" : e.petal} transform={`rotate(20 ${dx + 1.6} ${y - 2})`} />
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
}

function TulipCup({ open }: { open: number }) {
  const e = EMOTIONS.flutter;
  return (
    <g>
      <path d={`M0 0 C -11 -2 -12 -16 ${-6 - open} -24 C -3 -20 3 -20 ${6 + open} -24 C 12 -16 11 -2 0 0Z`} fill={e.petalDeep} />
      <path d={`M0 0 C -10 -2 -11 -14 -7 -23 C -3 -18 -1 -12 0 -4Z`} fill="url(#petal-flutter)" />
      <path d={`M0 0 C 10 -2 11 -14 7 -23 C 3 -18 1 -12 0 -4Z`} fill="url(#petal-flutter)" />
      <path d={`M0 -2 C -5 -8 -4 -20 0 -27 C 4 -20 5 -8 0 -2Z`} fill={e.petal} />
      <path d="M0 -6 C -1 -12 -1 -18 0 -24" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1" fill="none" />
    </g>
  );
}

function Tulip({ s }: { s: GrowthStage }) {
  const h = HEIGHT[s];
  return (
    <g>
      <Leaf a={-115} len={h * 0.55} w={7} />
      <Leaf a={-68} len={h * 0.5} w={6} />
      <Stem h={h} bend={2} w={2.4} />
      {s >= 3 && (
        <g>
          <path d={`M0 0 Q -8 ${-h * 0.4} -14 ${-h * 0.72}`} stroke={STEM} strokeWidth="2.2" fill="none" />
          <g transform={`translate(-14 ${-h * 0.72}) rotate(-10) scale(0.8)`}>
            <TulipCup open={2} />
          </g>
        </g>
      )}
      <g transform={`translate(2 ${-h + 4})`}>
        {s === 1 ? (
          <path d="M0 0 C -5 -6 -4 -16 0 -20 C 4 -16 5 -6 0 0Z" fill="#B8C79A" stroke="#D99BA0" strokeWidth="1.2" />
        ) : (
          <TulipCup open={s === 2 ? 0 : 3} />
        )}
      </g>
    </g>
  );
}

function Daisy({ s }: { s: GrowthStage }) {
  const e = EMOTIONS.gratitude;
  const heads = s === 1 ? [[0, 1]] : s === 2 ? [[-6, 0.9], [7, 0.75]] : [[-10, 0.82], [0, 1], [10, 0.7], [17, 0.55]];
  return (
    <g>
      {[-160, -130, -50, -20].map((a, i) => (
        <Leaf key={i} a={a} len={13} w={5} />
      ))}
      {heads.map(([dx, k], i) => {
        const hh = HEIGHT[s] * k;
        return (
          <g key={i}>
            <path d={`M0 0 Q ${dx * 0.4} ${-hh * 0.6} ${dx} ${-hh}`} stroke={STEM} strokeWidth="1.5" fill="none" />
            <g transform={`translate(${dx} ${-hh}) rotate(${dx})`}>
              {s === 1 ? (
                <circle r="3.4" fill="#9BB07C" stroke={e.petalDeep} strokeWidth="1.2" />
              ) : (
                <>
                  <Ring n={14} r={6} rx={1.9} ry={5.6} fill={e.petalDeep} rot={12} />
                  <Ring n={14} r={6} rx={1.9} ry={5.8} fill={e.petal} />
                  <circle r="3.6" fill={e.heart} />
                  <circle r="1.6" cx="-0.8" cy="-0.8" fill="#F5D57E" />
                </>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
}

function HydrangeaBall({ r }: { r: number }) {
  const e = EMOTIONS.longing;
  const dots: ReactNode[] = [];
  // 해바라기 씨앗 배열(황금각)로 작은 꽃을 고르게 흩뿌린다.
  for (let i = 0; i < 22; i++) {
    const a = i * 2.39996;
    const d = Math.sqrt(i / 22) * r;
    const x = r2(Math.cos(a) * d);
    const y = r2(Math.sin(a) * d * 0.9);
    const c = i % 3 === 0 ? e.heart : i % 2 ? e.petal : e.petalDeep;
    dots.push(
      <g key={i} transform={`translate(${x} ${y})`}>
        <Ring n={4} r={1.7} rx={1.6} ry={1.9} fill={c} rot={i * 13} />
        <circle r="0.6" fill="#FFFFFF" opacity="0.7" />
      </g>,
    );
  }
  return (
    <g>
      <circle r={r + 1} fill="url(#petal-longing)" opacity="0.85" />
      {dots}
    </g>
  );
}

function Hydrangea({ s }: { s: GrowthStage }) {
  const h = HEIGHT[s] * 0.75;
  return (
    <g>
      {[-165, -140, -110, -70, -40, -15].map((a, i) => (
        <Leaf key={i} y={-h * 0.15} a={a} len={s === 1 ? 14 : 22} w={10} />
      ))}
      {s === 1 ? (
        <g transform={`translate(0 ${-h})`}>
          <circle r="7" fill="#AFC296" />
          <circle r="4" cx="2" cy="-2" fill="#C9D6E6" opacity="0.8" />
        </g>
      ) : (
        <>
          {s >= 3 && (
            <>
              <g transform={`translate(-14 ${-h * 0.72})`}>
                <HydrangeaBall r={11} />
              </g>
              <g transform={`translate(15 ${-h * 0.66})`}>
                <HydrangeaBall r={10} />
              </g>
            </>
          )}
          <g transform={`translate(0 ${-h})`}>
            <HydrangeaBall r={s === 2 ? 12 : 15} />
          </g>
        </>
      )}
    </g>
  );
}

function Bell({ x, y, a, k }: { x: number; y: number; a: number; k: number }) {
  const e = EMOTIONS.sadness;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${k})`}>
      <path d="M0 0 L0 3" stroke={STEM} strokeWidth="1" />
      <path d="M-3.5 3 C -4.2 8 -3.8 11 -6 13.5 Q -3 12.5 -2 14 Q 0 12.6 2 14 Q 3 12.5 6 13.5 C 3.8 11 4.2 8 3.5 3 Q 0 1.5 -3.5 3Z" fill="url(#petal-sadness)" />
      <path d="M-1.5 5 C -2 8 -1.8 10 -2.6 12" stroke={e.heart} strokeOpacity="0.6" strokeWidth="0.8" fill="none" />
    </g>
  );
}

function Bluebell({ s }: { s: GrowthStage }) {
  const h = HEIGHT[s];
  const bells = s === 1 ? 2 : s === 2 ? 4 : 6;
  // 끝이 한쪽으로 휘어 고개를 숙인 줄기
  const tipX = 14;
  return (
    <g>
      <Leaf a={-100} len={h * 0.6} w={4} />
      <Leaf a={-78} len={h * 0.5} w={4} />
      <Leaf a={-125} len={h * 0.42} w={3.5} />
      <path d={`M0 0 Q 0 ${-h * 0.9} ${tipX} ${-h * 0.85}`} stroke={STEM} strokeWidth="1.7" fill="none" />
      {s >= 3 && (
        <>
          <path d={`M-2 0 Q -6 ${-h * 0.62} -16 ${-h * 0.55}`} stroke={STEM} strokeWidth="1.4" fill="none" />
          <Bell x={-16} y={-h * 0.55} a={10} k={0.8} />
          <Bell x={-10} y={-h * 0.6} a={6} k={0.7} />
        </>
      )}
      {Array.from({ length: bells }, (_, i) => {
        const t = 0.35 + (i / bells) * 0.62;
        // 2차 베지어 위의 점
        const x = 2 * (1 - t) * t * 0 + t * t * tipX;
        const y = 2 * (1 - t) * t * (-h * 0.9) + t * t * (-h * 0.85);
        return s === 1 ? <circle key={i} cx={x} cy={y + 4} r="2.6" fill="#AEBCC9" /> : <Bell key={i} x={x} y={y} a={-6 + i * 4} k={0.75 + t * 0.25} />;
      })}
    </g>
  );
}

function Frond({ len, a, k }: { len: number; a: number; k: number }) {
  const leaflets = Math.max(4, Math.round(len / 5));
  return (
    <g transform={`rotate(${a})`}>
      <path d={`M0 0 Q ${len * 0.15} ${-len * 0.6} ${len * 0.42} ${-len}`} stroke="#5F7F55" strokeWidth="1.2" fill="none" />
      {Array.from({ length: leaflets }, (_, i) => {
        const t = (i + 1) / (leaflets + 1);
        const x = 2 * (1 - t) * t * (len * 0.15) + t * t * (len * 0.42);
        const y = 2 * (1 - t) * t * (-len * 0.6) + t * t * -len;
        const l = (1 - t) * 9 * k + 2.5;
        return (
          <g key={i}>
            <Leaf x={x} y={y} a={-160 + t * 30} len={l} w={l * 0.38} fill="url(#petal-anxiety)" />
            <Leaf x={x} y={y} a={-20 - t * 10} len={l} w={l * 0.38} fill="url(#petal-anxiety)" />
          </g>
        );
      })}
    </g>
  );
}

function Fern({ s }: { s: GrowthStage }) {
  const h = HEIGHT[s] * 0.85;
  if (s === 1) {
    return (
      <g>
        {[-6, 5].map((dx, i) => (
          <g key={i} transform={`translate(${dx} 0)`}>
            <path d={`M0 0 Q 1 -${h * 0.6} 4 -${h * 0.72}`} stroke="#5F7F55" strokeWidth="1.6" fill="none" />
            <path d={`M4 -${h * 0.72} a 4 4 0 1 1 -3 -5 a 2.4 2.4 0 1 1 2 3`} stroke="#7E9C6B" strokeWidth="1.8" fill="none" />
          </g>
        ))}
      </g>
    );
  }
  const fronds = s === 2 ? [-28, -2, 24] : [-50, -26, -6, 14, 36, 56];
  return (
    <g>
      {fronds.map((a, i) => (
        <Frond key={i} a={a} len={h * (1 - Math.abs(a) / 150)} k={s === 3 ? 1 : 0.85} />
      ))}
      {s === 3 && <path d={`M2 0 Q 3 -16 6 -20 a 3.4 3.4 0 1 1 -2.6 -4`} stroke="#86A372" strokeWidth="1.5" fill="none" />}
    </g>
  );
}

function PoppyCup({ k }: { k: number }) {
  const e = EMOTIONS.anger;
  return (
    <g transform={`scale(${k})`}>
      <path d="M0 0 C -14 -2 -15 -15 -6 -18 C -2 -19 0 -15 0 -12 C 0 -15 2 -19 6 -18 C 15 -15 14 -2 0 0Z" fill={e.petalDeep} />
      <path d="M0 -1 C -12 -3 -13 -13 -7 -15 C -3 -16 -1 -11 0 -9Z" fill="url(#petal-anger)" />
      <path d="M0 -1 C 12 -3 13 -13 7 -15 C 3 -16 1 -11 0 -9Z" fill="url(#petal-anger)" />
      <ellipse cx="0" cy="-12" rx="4" ry="2.4" fill={e.heart} />
      {[-3, -1.5, 0, 1.5, 3].map((x) => (
        <circle key={x} cx={x} cy={-14.6 + Math.abs(x) * 0.3} r="0.7" fill="#2A211D" />
      ))}
      <path d="M-8 -6 Q -5 -9 -3 -6" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="0.8" fill="none" />
    </g>
  );
}

function Poppy({ s }: { s: GrowthStage }) {
  const h = HEIGHT[s];
  const bud = (x: number, y: number) => (
    <g transform={`translate(${x} ${y}) rotate(150)`}>
      <ellipse rx="3.4" ry="5.4" cy="4" fill="#8FA472" />
      <path d="M-2 6 Q 0 9 2 6" stroke="#E58A6E" strokeWidth="1" fill="none" />
    </g>
  );
  return (
    <g>
      {[-150, -120, -40].map((a, i) => (
        <Leaf key={i} a={a} len={14} w={5} fill="url(#leaf-soft)" />
      ))}
      <path d={`M0 0 C -3 ${-h * 0.4} 6 ${-h * 0.7} 2 ${-h}`} stroke="#7A9060" strokeWidth="1.5" fill="none" />
      {s === 1 && bud(2, -h + 2)}
      {s >= 2 && (
        <g transform={`translate(2 ${-h + 2})`}>
          <PoppyCup k={s === 2 ? 0.85 : 1.05} />
        </g>
      )}
      {s >= 3 && (
        <>
          <path d={`M0 0 C 6 ${-h * 0.3} 16 ${-h * 0.5} 16 ${-h * 0.68}`} stroke="#7A9060" strokeWidth="1.3" fill="none" />
          <g transform={`translate(16 ${-h * 0.68 + 2})`}>
            <PoppyCup k={0.7} />
          </g>
          <path d={`M0 0 C -6 ${-h * 0.2} -12 ${-h * 0.35} -13 ${-h * 0.52}`} stroke="#7A9060" strokeWidth="1.2" fill="none" />
          {bud(-13, -h * 0.52)}
        </>
      )}
    </g>
  );
}

// ── 새로 생긴 감정의 식물: 꽃 모양(bloom)과 색만 달라지는 공통 그림 ──
type Colors = { petal: string; petalDeep: string; heart: string };

function GenericBloom({ s, bloom, c }: { s: GrowthStage; bloom: Bloom; c: Colors }) {
  const h = HEIGHT[s];
  const n = bloom.petals;
  const leaves = [-160, -130, -50, -20];
  if (bloom.form === "spike") {
    const buds = s + 2;
    return (
      <g>
        {leaves.map((a, i) => <Leaf key={i} a={a} len={13} w={5} />)}
        <Stem h={h} bend={3} w={1.8} />
        {Array.from({ length: buds * 2 }, (_, i) => {
          const y = -h * (0.35 + (0.65 * Math.floor(i / 2)) / buds);
          const side = i % 2 ? 1 : -1;
          return <ellipse key={i} cx={r2(side * (4 + (i % 3)) + 1.5)} cy={r2(y)} rx="3.2" ry="4.6" fill={i % 3 ? c.petal : c.petalDeep} transform={`rotate(${side * 18} ${r2(side * 5)} ${r2(y)})`} />;
        })}
        <circle cx="3" cy={-h - 2} r="3.4" fill={c.petal} />
        <circle cx="3" cy={-h - 2} r="1.4" fill={c.heart} />
      </g>
    );
  }
  const heads = s === 1 ? [[0, 1]] : s === 2 ? [[-6, 0.9], [7, 0.75]] : [[-10, 0.82], [0, 1], [10, 0.7]];
  return (
    <g>
      {leaves.map((a, i) => <Leaf key={i} a={a} len={13} w={5} />)}
      {heads.map(([dx, k], i) => {
        const hh = h * k;
        const sc = 0.75 + k * 0.35;
        return (
          <g key={i}>
            <path d={`M0 0 Q ${dx * 0.4} ${-hh * 0.6} ${dx} ${-hh}`} stroke={STEM} strokeWidth="1.5" fill="none" />
            <g transform={`translate(${dx} ${-hh}) rotate(${dx}) scale(${r2(sc)})`}>
              {s === 1 ? (
                <circle r="3.4" fill="#9BB07C" stroke={c.petalDeep} strokeWidth="1.2" />
              ) : bloom.form === "bell" ? (
                <g>
                  {[-1, 0, 1].map((j) => (
                    <g key={j} transform={`translate(${j * 6} ${Math.abs(j) * 3}) rotate(${j * 22})`}>
                      <path d="M0 0 q-5 1 -5 8 q0 5 5 5 q5 0 5 -5 q0 -7 -5 -8Z" fill={c.petal} stroke={c.petalDeep} strokeWidth="0.8" />
                      <ellipse cy="12" rx="2.6" ry="1.4" fill={c.heart} />
                    </g>
                  ))}
                </g>
              ) : bloom.form === "pom" ? (
                <g>
                  {[[0, 0, 6.5], [-5.5, 2, 5], [5.5, 2, 5], [-3, -5, 4.6], [3.5, -5, 4.6], [0, 5.5, 4.8]].map(([x, y, r], j) => (
                    <circle key={j} cx={x} cy={y} r={r} fill={j % 2 ? c.petal : c.petalDeep} opacity="0.95" />
                  ))}
                  <circle r="2.4" fill={c.heart} />
                </g>
              ) : bloom.form === "cup" ? (
                <g>
                  <Ring n={n} r={6.5} rx={4.4} ry={6.2} fill={c.petalDeep} rot={10} />
                  <Ring n={n} r={4.6} rx={3.8} ry={5.2} fill={c.petal} />
                  <Ring n={Math.max(4, n - 3)} r={2.4} rx={2.4} ry={3.4} fill={c.heart} rot={20} opacity={0.9} />
                </g>
              ) : (
                <>
                  <Ring n={n} r={6} rx={2.2} ry={5.6} fill={c.petalDeep} rot={12} />
                  <Ring n={n} r={6} rx={2.2} ry={5.8} fill={c.petal} />
                  <circle r="3.4" fill={c.heart} />
                  <circle r="1.4" cx="-0.7" cy="-0.7" fill="#FFFFFF" opacity="0.7" />
                </>
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
}

const ART: Record<EmotionKey, (p: { s: GrowthStage }) => ReactNode> = {
  joy: Sunflower,
  calm: Lavender,
  flutter: Tulip,
  gratitude: Daisy,
  longing: Hydrangea,
  sadness: Bluebell,
  anxiety: Fern,
  anger: Poppy,
  lonely: ({ s }) => <GenericBloom s={s} bloom={EMOTIONS.lonely.bloom!} c={EMOTIONS.lonely} />,
  tired: ({ s }) => <GenericBloom s={s} bloom={EMOTIONS.tired.bloom!} c={EMOTIONS.tired} />,
  proud: ({ s }) => <GenericBloom s={s} bloom={EMOTIONS.proud.bloom!} c={EMOTIONS.proud} />,
  relief: ({ s }) => <GenericBloom s={s} bloom={EMOTIONS.relief.bloom!} c={EMOTIONS.relief} />,
  lost: ({ s }) => <GenericBloom s={s} bloom={EMOTIONS.lost.bloom!} c={EMOTIONS.lost} />,
  curious: ({ s }) => <GenericBloom s={s} bloom={EMOTIONS.curious.bloom!} c={EMOTIONS.curious} />,
};

export function PlantArt({ emotion, stage, swayDelay = 0 }: { emotion: EmotionId; stage: GrowthStage; swayDelay?: number }) {
  const look = emotionOf(emotion);
  const Art = Object.hasOwn(ART, emotion) ? ART[emotion as EmotionKey] : null;
  return (
    <g>
      <ellipse cx="0" cy="1" rx="20" ry="4" fill="#3E4227" opacity="0.16" />
      <g className="g-sway" style={{ animationDelay: `${-swayDelay}s` }}>
        {stage === 0 ? <Sprout tint={look.petal} /> : Art ? <Art s={stage} /> : <GenericBloom s={stage} bloom={look.bloom!} c={look} />}
      </g>
    </g>
  );
}

// 카드·도감에 넣는 작은 그림
export function PlantThumb({ emotion, stage, size = 72 }: { emotion: EmotionId; stage: GrowthStage; size?: number }) {
  return (
    <svg viewBox="-40 -125 80 135" width={size} height={(size * 135) / 80} aria-hidden="true">
      <defs>
        <PlantDefs />
      </defs>
      <Watercolor>
        <PlantArt emotion={emotion} stage={stage} />
      </Watercolor>
    </svg>
  );
}
