// 정원 한 장면을 그린다: 하늘 → 언덕 → 들판 → 온실·오솔길·연못 → 나무와 꽃 → 날리는 빛.
// 그림만 맡고, 무엇을 골랐는지는 부모(GardenView)가 가진다.
import type { KeyboardEvent, ReactNode } from "react";
import { EMOTIONS, EMOTION_KEYS } from "@/lib/emotions";
import { growthStage, type Garden, type Season, type TimeOfDay } from "@/lib/garden";
import { lushSpots, placeItems, PLANT_SLOTS, SCENE, TREE_SLOTS, depthScale } from "@/lib/layout";
import { landFor, SKIES } from "@/lib/palette";
import { PlantArt, PlantDefs } from "./PlantArt";
import { TreeArt } from "./TreeArt";
import { Greenhouse, SeedPot } from "./Greenhouse";

export type Pick = { kind: "plant" | "tree" | "seed"; id: string };

interface Props {
  garden: Garden;
  now: Date;
  season: Season;
  time: TimeOfDay;
  selected?: Pick | null;
  onSelect?: (p: Pick) => void;
  decorative?: boolean; // 첫 화면 배경처럼 고를 수 없게 그릴 때
  cover?: boolean; // 화면을 가득 채우기 (넘치는 가장자리는 잘라 냄)
  lush?: boolean; // 들꽃을 빽빽하게 더 심어 무성하게 (첫 화면 문 너머)
}

const GREENHOUSE = { x: 930, y: 392 };
const SUN: Record<TimeOfDay, [number, number, number]> = {
  morning: [250, 170, 46],
  day: [990, 96, 40],
  dusk: [300, 262, 58],
  night: [940, 92, 26],
};

// 같은 id 는 늘 같은 흔들림 박자
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);

export function GardenScene({ garden, now, season, time, selected, onSelect, decorative = false, cover = false, lush = false }: Props) {
  const sky = SKIES[time];
  const land = landFor(season, time);
  const night = time === "night";
  const winter = season === "winter";
  const [sx, sy, sr] = SUN[time];

  const things = [
    ...placeItems(garden.plants, PLANT_SLOTS).map((p) => ({ ...p, kind: "plant" as const })),
    ...placeItems(garden.trees, TREE_SLOTS).map((p) => ({ ...p, kind: "tree" as const })),
    ...(lush ? lushSpots().map((s, i) => ({ ...s, kind: "wild" as const, i })) : []),
  ].sort((a, b) => a.y - b.y);

  const isOn = (kind: Pick["kind"], id: string) => selected?.kind === kind && selected.id === id;

  // 고를 수 있는 것: 마우스·키보드 모두로 고른다.
  const pickable = (pick: Pick, label: string, body: ReactNode) => {
    if (decorative) return body;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect?.(pick);
      }
    };
    return (
      <g className="g-pick" role="button" tabIndex={0} aria-label={label} aria-pressed={isOn(pick.kind, pick.id)} onClick={() => onSelect?.(pick)} onKeyDown={onKey}>
        {body}
      </g>
    );
  };

  return (
    <svg viewBox={`0 0 ${SCENE.width} ${SCENE.height}`} className={cover ? "block h-full w-full" : "block h-auto w-full"} preserveAspectRatio={cover ? "xMidYMid slice" : undefined} role="img" aria-label={`${garden.name} 그림`}>
      <defs>
        <PlantDefs />
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky.top} />
          <stop offset="1" stopColor={sky.bottom} />
        </linearGradient>
        <radialGradient id="sun-glow">
          <stop offset="0" stopColor={sky.glow} stopOpacity="1" />
          <stop offset="0.35" stopColor={sky.glow} stopOpacity="0.55" />
          <stop offset="1" stopColor={sky.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ray" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF6D8" stopOpacity="0.75" />
          <stop offset="1" stopColor="#FFF6D8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="meadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={land.meadow} />
          <stop offset="1" stopColor={land.meadowDeep} />
        </linearGradient>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#6A6F8A" : "#FFFBF0"} stopOpacity="0" />
          <stop offset="0.5" stopColor={night ? "#6A6F8A" : "#FFFBF0"} stopOpacity="0.45" />
          <stop offset="1" stopColor={night ? "#6A6F8A" : "#FFFBF0"} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="path" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={night ? "#9C9683" : "#EFE5CC"} />
          <stop offset="1" stopColor={night ? "#8A8370" : "#DCCDA8"} />
        </linearGradient>
        <radialGradient id="pond" cx="0.45" cy="0.35" r="0.75">
          <stop offset="0" stopColor={night ? "#56638A" : "#DDE9E6"} />
          <stop offset="0.55" stopColor={night ? "#38446A" : "#A9C3C1"} />
          <stop offset="1" stopColor={night ? "#283152" : "#7FA2A2"} />
        </radialGradient>
        <linearGradient id="bark" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8A7258" />
          <stop offset="1" stopColor="#5E4C3A" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F4F8F2" stopOpacity="0.85" />
          <stop offset="1" stopColor="#B8CDBF" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id="greenhouse-light" cx="0.5" cy="0.7" r="0.7">
          <stop offset="0" stopColor="#FFD98A" stopOpacity="0.9" />
          <stop offset="1" stopColor="#FFB86B" stopOpacity="0.25" />
        </radialGradient>
        <radialGradient id="lantern-glow">
          <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.95" />
          <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="seed-glow">
          <stop offset="0" stopColor="#FFF4C8" stopOpacity="1" />
          <stop offset="0.4" stopColor="#F6D27A" stopOpacity="0.7" />
          <stop offset="1" stopColor="#F6D27A" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vignette" cx="0.5" cy="0.45" r="0.75">
          <stop offset="0.6" stopColor="#3A392D" stopOpacity="0" />
          <stop offset="1" stopColor="#3A392D" stopOpacity={night ? 0.45 : 0.2} />
        </radialGradient>
        <radialGradient id="wash" cx={sx / SCENE.width} cy={sy / SCENE.height} r="0.8">
          <stop offset="0" stopColor={sky.glow} stopOpacity={0.35 * sky.light} />
          <stop offset="1" stopColor={sky.glow} stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="softer" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* 하늘 */}
      <rect width={SCENE.width} height={SCENE.height} fill="url(#sky)" />
      {sky.stars &&
        Array.from({ length: 46 }, (_, i) => (
          <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 7) * 0.5}s` }} cx={(i * 263) % 1200} cy={(i * 97) % 300} r={i % 5 === 0 ? 1.6 : 0.9} fill="#FFF8E0" />
        ))}
      <circle cx={sx} cy={sy} r={sr * 4} fill="url(#sun-glow)" />
      <circle cx={sx} cy={sy} r={sr} fill={night ? "#F3EED9" : sky.glow} opacity={night ? 0.95 : 0.9} />
      {night && <circle cx={sx + 15} cy={sy - 9} r={sr * 0.88} fill={sky.top} />}

      {/* 구름 */}
      <g fill="#FFFFFF" opacity={night ? 0.08 : 0.55} filter="url(#soft)">
        <ellipse cx="420" cy="120" rx="120" ry="22" />
        <ellipse cx="480" cy="104" rx="70" ry="20" />
        <ellipse cx="760" cy="190" rx="140" ry="18" />
      </g>

      {/* 햇살 줄기 */}
      {sky.light > 0.3 && (
        <g filter="url(#soft)" style={{ mixBlendMode: "screen" }} opacity={sky.light}>
          {[-0.7, -0.35, 0, 0.3, 0.62].map((t, i) => (
            <polygon
              key={i}
              className="g-ray"
              style={{ animationDelay: `${i * 1.3}s` }}
              points={`${sx - 10},${sy} ${sx + 10},${sy} ${sx + (t + 0.12) * 900},${SCENE.height} ${sx + t * 900},${SCENE.height}`}
              fill="url(#ray)"
              opacity={0.28}
            />
          ))}
        </g>
      )}

      {/* 먼 언덕과 숲 */}
      <path d="M0 300 C 140 250 260 262 380 286 C 520 312 600 240 760 248 C 900 256 980 300 1200 270 L1200 420 L0 420Z" fill={land.hillFar} />
      {/* 숲 가장자리: 작은 나무 실루엣을 겹겹이 */}
      <g fill={land.canopy[2]} opacity="0.32">
        {Array.from({ length: 44 }, (_, i) => {
          const x = 10 + i * 28;
          const base = 318 + ((i * 37) % 13) - (i > 18 && i < 30 ? 22 : 0);
          const h = 26 + ((i * 53) % 22);
          return <path key={i} d={`M${x - 13} ${base} Q ${x - 12} ${base - h * 0.8} ${x} ${base - h} Q ${x + 12} ${base - h * 0.8} ${x + 13} ${base}Z`} />;
        })}
      </g>
      <path d="M0 340 C 180 300 300 330 470 340 C 640 350 760 318 940 330 C 1060 338 1140 320 1200 326 L1200 440 L0 440Z" fill={land.hillMid} />
      <rect y="300" width={SCENE.width} height="90" fill="url(#mist)" />

      {/* 들판 */}
      <path d="M0 380 C 200 366 420 376 600 372 C 800 368 1000 378 1200 370 L1200 720 L0 720Z" fill="url(#meadow)" />
      <g stroke={land.meadowDeep} strokeWidth="1.2" opacity="0.45" fill="none">
        {Array.from({ length: 60 }, (_, i) => {
          const x = (i * 211) % 1200;
          const y = 400 + ((i * 137) % 300);
          return <path key={i} d={`M${x} ${y} q 2 -6 0 -10 M${x + 4} ${y} q 3 -5 4 -8`} />;
        })}
      </g>
      {winter && (
        <g fill="#FFFFFF" opacity="0.6">
          <ellipse cx="200" cy="420" rx="160" ry="16" />
          <ellipse cx="760" cy="640" rx="200" ry="22" />
          <ellipse cx="1050" cy="430" rx="120" ry="12" />
          <ellipse cx="420" cy="690" rx="140" ry="16" />
        </g>
      )}
      {season === "autumn" && (
        <g>
          {Array.from({ length: 40 }, (_, i) => (
            <ellipse key={i} cx={(i * 173) % 1200} cy={420 + ((i * 89) % 290)} rx="3.5" ry="1.8" fill={land.canopy[i % 3]} opacity="0.8" transform={`rotate(${i * 40} ${(i * 173) % 1200} ${420 + ((i * 89) % 290)})`} />
          ))}
        </g>
      )}
      {/* 들꽃 점 (겨울엔 쉰다) */}
      {!winter && (
        <g opacity="0.85">
          {Array.from({ length: 90 }, (_, i) => (
            <circle key={i} cx={(i * 263 + 41) % 1200} cy={400 + ((i * 151) % 310)} r={1.4 + (i % 3) * 0.5} fill={["#F4D4D2", "#FBF6EC", "#C9BEDF", "#E9C46A"][i % 4]} />
          ))}
        </g>
      )}
      {/* 정원 가장자리 덤불 */}
      {[
        [30, 398, 1], [250, 392, 0.8], [470, 388, 0.7], [700, 392, 0.75], [1180, 408, 1], [1080, 400, 0.8],
      ].map(([x, y, k], i) => (
        <g key={`b${i}`} transform={`translate(${x} ${y}) scale(${k})`}>
          <ellipse cx="0" cy="2" rx="46" ry="7" fill="#3E4227" opacity="0.12" />
          <circle cx="-22" cy="-12" r="18" fill={land.canopy[2]} />
          <circle cx="18" cy="-14" r="20" fill={land.canopy[1]} />
          <circle cx="-2" cy="-24" r="20" fill={land.canopy[1]} />
          <circle cx="-8" cy="-30" r="12" fill={land.canopy[0]} />
          {land.blossom && (
            <g fill={land.blossom}>
              <circle cx="-14" cy="-28" r={winter ? 7 : 2.4} opacity={winter ? 0.9 : 1} />
              <circle cx="10" cy="-22" r="2" />
              <circle cx="22" cy="-10" r="2.2" />
            </g>
          )}
        </g>
      ))}

      {/* 온실과 씨앗 */}
      <g transform={`translate(${GREENHOUSE.x} ${GREENHOUSE.y}) scale(0.88)`}>
        <Greenhouse night={night} winter={winter}>
          {garden.seeds.slice(0, 6).map((seed, i) => {
            // 문을 피해 왼쪽 선반 3개, 오른쪽 선반 3개
            const px = i < 3 ? -88 + i * 28 : 36 + (i - 3) * 28;
            return (
              <g key={seed.id} transform={`translate(${px} -30)`}>
                {pickable(
                  { kind: "seed", id: seed.id },
                  `씨앗: ${seed.dream}`,
                  <>
                    <circle className="g-ring" cx="0" cy="-16" r="18" fill="none" stroke="#F6D27A" strokeWidth="2" opacity={isOn("seed", seed.id) ? 1 : 0} />
                    <rect x="-14" y="-40" width="28" height="42" fill="transparent" />
                    <g className="g-lift">
                      <SeedPot glow={night || isOn("seed", seed.id)} />
                    </g>
                  </>,
                )}
              </g>
            );
          })}
        </Greenhouse>
      </g>

      {/* 오솔길 */}
      <path d="M540 720 C 600 640 690 590 760 530 C 830 470 880 430 912 392 L948 392 C 930 432 900 480 850 540 C 790 610 740 660 720 720Z" fill="url(#path)" />
      <g fill={night ? "#A9A28C" : "#F7F0DD"} opacity="0.9">
        <ellipse cx="640" cy="690" rx="26" ry="8" />
        <ellipse cx="700" cy="624" rx="22" ry="7" />
        <ellipse cx="770" cy="562" rx="18" ry="6" />
        <ellipse cx="832" cy="500" rx="14" ry="5" />
        <ellipse cx="880" cy="446" rx="11" ry="4" />
        <ellipse cx="916" cy="406" rx="8" ry="3" />
      </g>

      {/* 연못 */}
      <g>
        <ellipse cx="378" cy="544" rx="182" ry="64" fill="#7C8B6A" opacity="0.5" />
        <ellipse cx="378" cy="540" rx="172" ry="58" fill="url(#pond)" />
        <ellipse cx="340" cy="526" rx="90" ry="14" fill="#FFFFFF" opacity={night ? 0.08 : 0.35} filter="url(#soft)" />
        {sky.stars && <circle cx="430" cy="548" r="12" fill="#F3EED9" opacity="0.35" filter="url(#soft)" />}
        <g stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.7">
          <path className="g-shimmer" d="M280 552 l 40 0" />
          <path className="g-shimmer" style={{ animationDelay: "1.4s" }} d="M400 572 l 54 0" />
          <path className="g-shimmer" style={{ animationDelay: "2.6s" }} d="M330 582 l 28 0" />
        </g>
        {/* 수련 잎과 꽃 */}
        {[
          [300, 560, 16], [452, 532, 13], [356, 584, 11], [486, 566, 9],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d={`M0 0 L${r} ${-r * 0.15} A ${r} ${r * 0.42} 0 1 1 ${r} ${r * 0.12}Z`} fill="#88A774" />
            {i % 2 === 0 && (
              <g transform={`translate(${-r * 0.2} ${-3})`}>
                <ellipse rx="5" ry="2.6" fill="#F2CFCF" />
                <ellipse rx="3" ry="3.4" cy="-1.5" fill="#F6DEDB" />
                <circle r="1.2" cy="-1.8" fill="#E9C46A" />
              </g>
            )}
          </g>
        ))}
        {/* 물가 돌과 갈대 */}
        <g fill={night ? "#7D7A6C" : "#CFC6B0"}>
          <ellipse cx="216" cy="560" rx="18" ry="9" />
          <ellipse cx="238" cy="580" rx="12" ry="6" />
          <ellipse cx="536" cy="548" rx="16" ry="8" />
          <ellipse cx="300" cy="600" rx="14" ry="6" />
          <ellipse cx="470" cy="598" rx="20" ry="7" />
        </g>
        <g stroke="#7E8F5C" strokeWidth="2" strokeLinecap="round" fill="none" className="g-sway">
          <path d="M546 540 q 2 -40 -4 -64 M554 542 q 4 -30 10 -52 M538 544 q -4 -26 -12 -40" />
          <ellipse cx="542" cy="476" rx="2.6" ry="9" fill="#8A6A48" stroke="none" />
          <ellipse cx="564" cy="490" rx="2.4" ry="8" fill="#8A6A48" stroke="none" />
        </g>
      </g>

      {/* 나무와 꽃: 먼 것부터 */}
      {things.map((t) => {
        if (t.kind === "wild") {
          // 고를 수 없는 들꽃: 감정 여덟 가지를 돌려 가며 만개로
          return (
            <g key={`w${t.i}`} transform={`translate(${t.x} ${t.y}) scale(${depthScale(t.y) * 0.95})`}>
              <PlantArt emotion={EMOTION_KEYS[(t.i * 3) % EMOTION_KEYS.length]} stage={3} swayDelay={t.i % 6} />
            </g>
          );
        }
        if (t.kind === "tree") {
          const k = depthScale(t.y) * 0.95;
          return (
            <g key={t.item.id} transform={`translate(${t.x} ${t.y}) scale(${k})`}>
              {pickable(
                { kind: "tree", id: t.item.id },
                `기억의 나무: ${t.item.title}`,
                <>
                  <ellipse className="g-ring" cx="0" cy="2" rx="74" ry="14" fill="none" stroke="#F6D27A" strokeWidth="3" opacity={isOn("tree", t.item.id) ? 1 : 0} />
                  <g className="g-lift">
                    <TreeArt land={land} night={night} winter={winter} />
                  </g>
                </>,
              )}
            </g>
          );
        }
        const plant = garden.plants.find((p) => p.id === t.item.id)!;
        const stage = growthStage(plant, now);
        const e = EMOTIONS[plant.emotion];
        return (
          <g key={plant.id} transform={`translate(${t.x} ${t.y}) scale(${t.scale * 1.2})`}>
            {pickable(
              { kind: "plant", id: plant.id },
              `${e.label}의 ${e.plant}`,
              <>
                <ellipse className="g-ring" cx="0" cy="1" rx="28" ry="7" fill="none" stroke="#F6D27A" strokeWidth="2.4" opacity={isOn("plant", plant.id) ? 1 : 0} />
                {isOn("plant", plant.id) && <circle cx="0" cy="-50" r="56" fill="url(#lantern-glow)" opacity="0.5" />}
                <rect x="-26" y="-120" width="52" height="124" fill="transparent" />
                <g className="g-lift">
                  <PlantArt emotion={plant.emotion} stage={stage} swayDelay={hash(plant.id) % 6} />
                </g>
              </>,
            )}
          </g>
        );
      })}

      {/* 앞쪽 풀잎 */}
      <g fill={land.meadowDeep}>
        {Array.from({ length: 34 }, (_, i) => {
          const x = i * 36 + ((i * 17) % 20);
          const h = 22 + ((i * 29) % 26);
          return <path key={i} className="g-sway" style={{ animationDelay: `${-(i % 5)}s` }} d={`M${x} 720 q ${-4} ${-h * 0.6} ${-10 + (i % 3) * 8} ${-h} q 8 ${h * 0.5} 6 ${h}Z M${x + 8} 720 q 4 ${-h * 0.5} 12 ${-h * 0.8} q -4 ${h * 0.5} -6 ${h * 0.8}Z`} opacity="0.85" />;
        })}
      </g>

      {/* 날리는 꽃잎·잎·눈, 떠다니는 빛 */}
      <g style={{ pointerEvents: "none" }}>
        {Array.from({ length: 14 }, (_, i) => (
          <ellipse
            key={`d${i}`}
            className="g-drift"
            style={{ animationDuration: `${12 + (i % 5) * 3}s`, animationDelay: `${-i * 1.7}s` }}
            cx={200 + ((i * 97) % 1000)}
            cy={40 + ((i * 53) % 260)}
            rx={winter ? 2.4 : 3.6}
            ry={winter ? 2.4 : 2}
            fill={land.particle}
            opacity="0.9"
          />
        ))}
        {Array.from({ length: night ? 22 : 12 }, (_, i) => (
          <circle
            key={`m${i}`}
            className="g-mote"
            style={{ animationDuration: `${4 + (i % 4)}s`, animationDelay: `${-i * 0.6}s` }}
            cx={(i * 151) % 1200}
            cy={380 + ((i * 71) % 300)}
            r={night ? 2.4 : 1.8}
            fill={night ? "#F8E68C" : "#FFF7DA"}
          />
        ))}
      </g>

      {/* 빛 번짐과 가장자리 그늘 */}
      <rect width={SCENE.width} height={SCENE.height} fill="url(#wash)" style={{ pointerEvents: "none" }} />
      <rect width={SCENE.width} height={SCENE.height} fill="url(#vignette)" style={{ pointerEvents: "none" }} />
    </svg>
  );
}
