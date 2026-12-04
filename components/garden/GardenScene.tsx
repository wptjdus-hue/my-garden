import { AVATARS, DEFAULT_AVATAR, type AvatarChoice } from "@/lib/avatar-choices";
import { SecretChestArt } from "./SecretChestArt";
import { AvatarArt } from "./AvatarArt";
import { hostSpot, type AvatarPosition } from "@/lib/garden-avatar";
import type { GardenHost } from "@/lib/garden-host";
import { HOST_COPY } from "@/lib/brand";
import { PaintedWater } from "./PaintedWater";
import { GardenDecorArt } from "./DecorArt";
import { DECOR_PLOTS, type GardenDecor } from "@/lib/garden-decor";
import { BirdVisit } from "./BirdVisit";
import type { Point } from "@/lib/garden-camera";
import { WALK_COPY } from "@/lib/brand";
import { SCENERY, type SceneryKind } from "./Scenery";
import { WaterPour } from "./WaterPour";
import { GlassHouseFrame, GlassPath, OpenLawnExtras } from "./GardenFlavor";
import { PaperWash, Watercolor } from "./Watercolor";
// 정원 한 장면을 그린다: 하늘 → 언덕 → 들판 → 온실·오솔길·연못 → 나무와 꽃 → 날리는 빛.
// 그림만 맡고, 무엇을 골랐는지는 부모(GardenView)가 가진다.
import type { KeyboardEvent, ReactNode } from "react";
import { EMOTION_KEYS, emotionOf } from "@/lib/emotions";
import { growthStage, type Garden, type Season, type TimeOfDay } from "@/lib/garden";
import { bloomedSpots, flowerMassSpots, FOUNTAIN, GREENHOUSE, TRELLIS, lushSpots, placeItems, PLANT_SLOTS, SCENE, TREE_SLOTS, depthScale } from "@/lib/layout";
import { landFor, SKIES } from "@/lib/palette";
import { PlantArt, PlantDefs } from "./PlantArt";
import { TreeArt } from "./TreeArt";
import { Greenhouse, SeedPot } from "./Greenhouse";
import { BigLeaves, Cumulus, ForegroundBokeh, FountainArt, FrameBranches, Hydrangea, MistyWoods, Trellis } from "./SceneArt";
import { Fairy } from "./Fairy";
import { Lake, StoneBridge, StoneSteps } from "./WaterArt";

export type Pick = { kind: "plant" | "tree" | "seed"; id: string };

interface Props {
  garden: Garden;
  now: Date;
  season: Season;
  time: TimeOfDay;
  selected?: Pick | null;
  onSelect?: (p: Pick, point: Point) => void;
  onSecret?: () => void;
  avatarChoice?: AvatarChoice;
  birds?: boolean;
  destination?: Point | null;
  decor?: GardenDecor;
  placing?: boolean;
  avatar?: AvatarPosition | null;
  avatarName?: string;
  moving?: boolean;
  host?: GardenHost;
  onHost?: () => void;
  decorative?: boolean; // 첫 화면 배경처럼 고를 수 없게 그릴 때
  cover?: boolean; // 화면을 가득 채우기 (넘치는 가장자리는 잘라 냄)
  painted?: boolean;
  watering?: { id: string; n: number }; // 물 주는 중인 식물과 횟수(바뀔 때마다 다시 보여 준다)
  open?: boolean; // 탁 트인 넓은 정원: 하늘과 잔디를 넓게
  scenery?: SceneryKind; // 연못 그림 대신 쓰는 색다른 풍경
  lush?: boolean; // 들꽃을 빽빽하게 더 심어 무성하게 (첫 화면 문 너머)
}

// 수채화속 연못과 다리를 피해 양쪽 화단에 놓는다.
const PAINTED_PLANTS = [
  { x: 180, y: 440 }, { x: 870, y: 438 }, { x: 260, y: 406 }, { x: 1040, y: 516 },
  { x: 112, y: 490 }, { x: 935, y: 478 }, { x: 220, y: 483 }, { x: 1120, y: 492 },
  { x: 78, y: 427 }, { x: 810, y: 408 }, { x: 125, y: 540 }, { x: 1135, y: 580 },
];
const PAINTED_TREES = [{ x: 115, y: 395 }, { x: 1150, y: 465 }, { x: 810, y: 374 }, { x: 60, y: 490 }];

const PAINTED_SEASON: Record<Season, string> = {
  spring: "saturate(1.06)",
  summer: "saturate(1.24) hue-rotate(8deg)",
  autumn: "sepia(0.38) saturate(1.18)",
  winter: "saturate(0.62)",
};
const PAINTED_LIGHT: Record<TimeOfDay, string> = {
  morning: "brightness(1.04)",
  day: "brightness(1.10) contrast(1.04)",
  dusk: "sepia(0.24) brightness(0.88)",
  night: "sepia(0.25) hue-rotate(160deg) brightness(0.56)",
};

// 그림 풍경 위에 아침 · 해질녘 · 밤의 빛을 덧입힌다.
function TimeLight({ time }: { time: TimeOfDay }) {
  if (time === "day") return null;
  const wash = { morning: ["#FFE9B8", 0.2], dusk: ["#FF9A5C", 0.3], night: ["#1B2A5C", 0.5] }[time];
  return (
    <g pointerEvents="none" aria-hidden="true">
      <rect width={SCENE.width} height={SCENE.height} fill={wash[0] as string} opacity={wash[1] as number} style={{ mixBlendMode: time === "night" ? "multiply" : "soft-light" }} />
      {time === "morning" && (
        <g filter="url(#soft)" style={{ mixBlendMode: "screen" }}>
          {[0, 1, 2, 3].map((i) => (
            <polygon key={i} className="g-ray" style={{ animationDelay: `${i * 1.3}s` }} fill="url(#ray)" opacity="0.4"
              points={`${130 + i * 60},0 ${170 + i * 60},0 ${520 + i * 150},${SCENE.height} ${380 + i * 150},${SCENE.height}`} />
          ))}
          <rect y="430" width={SCENE.width} height="200" fill="url(#mist)" />
        </g>
      )}
      {time === "dusk" && <circle cx="300" cy="300" r="300" fill="url(#sun-glow)" opacity="0.55" style={{ mixBlendMode: "screen" }} />}
      {time === "night" && (
        <>
          <circle cx="930" cy="96" r="46" fill="url(#sun-glow)" opacity="0.7" />
          <circle cx="930" cy="96" r="20" fill="#F3EED9" opacity="0.95" />
          {Array.from({ length: 36 }, (_, i) => (
            <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 7) * 0.5}s` }} cx={(i * 263) % 1200} cy={10 + ((i * 97) % 230)} r={i % 5 === 0 ? 1.6 : 0.9} fill="#FFF8E0" />
          ))}
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} className="g-twinkle" style={{ animationDelay: `${(i % 5) * 0.7}s` }} cx={90 + ((i * 331) % 1020)} cy={400 + ((i * 53) % 260)} r="3" fill="#FFF1A8" opacity="0.85" />
          ))}
        </>
      )}
    </g>
  );
}

const SUN: Record<TimeOfDay, [number, number, number]> = {
  morning: [250, 170, 46],
  day: [990, 96, 40],
  dusk: [300, 262, 58],
  night: [940, 92, 26],
};

// 같은 id 는 늘 같은 흔들림 박자
const hash = (s: string) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7);

export function GardenScene({ garden, now, season, time, selected, onSelect, onSecret, avatarChoice = DEFAULT_AVATAR, birds = false, destination, decor, placing = false, avatar, avatarName, moving = false, host, onHost, decorative = false, cover = false, painted = false, scenery, lush = false, open = false, watering }: Props) {
  const look = AVATARS[avatarChoice];
  const hostPosition = hostSpot(painted, host?.activity);
  const sky = SKIES[time];
  const land = landFor(season, time);
  const night = time === "night";
  const winter = season === "winter";
  const [sx, sy, sr] = SUN[time];

  const things = [
    ...placeItems(garden.plants, painted ? PAINTED_PLANTS : PLANT_SLOTS).map((p) => ({ ...p, kind: "plant" as const })),
    ...placeItems(garden.trees, painted ? PAINTED_TREES : TREE_SLOTS).map((p) => ({ ...p, kind: "tree" as const })),
    ...(lush && !painted ? lushSpots().map((s, i) => ({ ...s, kind: "wild" as const, i })) : []),
    ...(painted ? [] : bloomedSpots(flowerMassSpots(), garden.soil).filter((_, i) => !open || i % 3 === 0)).map((s, i) => ({ ...s, kind: "mass" as const, i })),
  ].sort((a, b) => a.y - b.y);

  const glass = !painted && lush; // 온실 정원: 가운데에 큰 온실
  const greenhouse = painted ? { x: 1065, y: 396 } : glass ? { x: 600, y: 480 } : GREENHOUSE;
  const greenhouseScale = glass ? 1.45 : 0.88;
  const isOn = (kind: Pick["kind"], id: string) => selected?.kind === kind && selected.id === id;

  // 고를 수 있는 것: 마우스·키보드 모두로 고른다.
  const pickable = (pick: Pick, label: string, point: Point, body: ReactNode) => {
    if (decorative || placing) return body;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect?.(pick, point);
      }
    };
    return (
      <g className="g-pick" role="button" tabIndex={0} aria-label={label} aria-pressed={isOn(pick.kind, pick.id)} onClick={() => onSelect?.(pick, point)} onKeyDown={onKey}>
        {body}
      </g>
    );
  };

  const seeds = garden.seeds.slice(0, 6).map((seed, i) => {
    // 문을 피해 왼쪽 선반 3개, 오른쪽 선반 3개
    const px = i < 3 ? -88 + i * 28 : 36 + (i - 3) * 28;
    return (
      <g key={seed.id} transform={`translate(${px} -30)`}>
        {pickable(
          { kind: "seed", id: seed.id },
          `씨앗: ${seed.dream}`,
          { x: greenhouse.x + px * greenhouseScale, y: greenhouse.y - 51 * greenhouseScale },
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
  });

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
        <linearGradient id="lake" x2="0" y2="1">
          <stop stopColor={night ? "#435976" : "#AEDBD3"} />
          <stop offset="1" stopColor={night ? "#253D58" : "#609DA7"} />
        </linearGradient>
        <linearGradient id="stone" x2="0" y2="1">
          <stop stopColor={night ? "#A19C8E" : "#DDD4C4"} />
          <stop offset="1" stopColor={night ? "#716D65" : "#A79B88"} />
        </linearGradient>
        <filter id="reflect"><feGaussianBlur stdDeviation="12" /></filter>
        <filter id="woods-far"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="woods-near"><feGaussianBlur stdDeviation="3" /></filter>
        <filter id="woods-bush"><feGaussianBlur stdDeviation="2" /></filter>
        <radialGradient id="pond" cx="0.45" cy="0.35" r="0.75">
          <stop offset="0" stopColor={night ? "#56638A" : "#EAF6F3"} />
          <stop offset="0.55" stopColor={night ? "#38446A" : "#A6D6D4"} />
          <stop offset="1" stopColor={night ? "#283152" : "#6FAAB0"} />
        </radialGradient>
        <linearGradient id="marble" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E2DACB" />
          <stop offset="0.45" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#D3C9B6" />
        </linearGradient>
        <linearGradient id="marble-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#ECE5D7" />
        </linearGradient>
        <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sky.bottom} stopOpacity="0" />
          <stop offset="0.6" stopColor={sky.bottom} stopOpacity={night ? 0.15 : 0.55} />
          <stop offset="1" stopColor={sky.bottom} stopOpacity="0" />
        </linearGradient>
        <filter id="cloud-soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <filter id="far-blur" x="-5%" y="-20%" width="110%" height="140%">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <filter id="frame-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.8" />
        </filter>
        <filter id="bokeh" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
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

      {painted && scenery ? (
        <PaperWash>{SCENERY[scenery]()}</PaperWash>
      ) : painted ? (
        <image
          href="/garden-entrance.webp"
          width={SCENE.width}
          height={SCENE.height}
          preserveAspectRatio="xMidYMid slice"
          style={{ filter: `${PAINTED_SEASON[season]} ${PAINTED_LIGHT[time]}` }}
        />
      ) : (
        <PaperWash>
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
          <Cumulus x={760} y={150} s={1.25} dim={night} />
          <Cumulus x={420} y={110} s={0.8} dim={night} />
          <Cumulus x={1120} y={210} s={0.9} dim={night} />
          <Cumulus x={120} y={220} s={0.6} dim={night} />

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

          {/* 먼 언덕과 숲 (멀수록 흐리고 푸르스름하게) */}
          <g filter="url(#far-blur)">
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
          </g>
          <rect y="200" width={SCENE.width} height="200" fill="url(#haze)" />
          <path d="M0 340 C 180 300 300 330 470 340 C 640 350 760 318 940 330 C 1060 338 1140 320 1200 326 L1200 440 L0 440Z" fill={land.hillMid} />
          <MistyWoods land={land} />
          <rect y="300" width={SCENE.width} height="90" fill="url(#mist)" />

          {/* 들판 */}
          <path d="M0 380 C 200 366 420 376 600 372 C 800 368 1000 378 1200 370 L1200 720 L0 720Z" fill="url(#meadow)" />
          {/* 잔디에 내려앉은 햇빛과 그늘 */}
          <g filter="url(#softer)" style={{ pointerEvents: "none" }}>
            <ellipse cx="640" cy="620" rx="280" ry="46" fill="#F6F3B4" opacity={night ? 0.05 : 0.38} />
            <ellipse cx="240" cy="440" rx="220" ry="26" fill="#F6F3B4" opacity={night ? 0.04 : 0.3} />
            <ellipse cx="1010" cy="520" rx="180" ry="30" fill="#F6F3B4" opacity={night ? 0.04 : 0.28} />
            <ellipse cx="120" cy="700" rx="200" ry="40" fill="#2F4A2A" opacity="0.14" />
            <ellipse cx="1110" cy="700" rx="200" ry="40" fill="#2F4A2A" opacity="0.14" />
          </g>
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
        </PaperWash>
      )}
      {!painted && open && <OpenLawnExtras night={night} />}
      {!painted && lush && <GlassHouseFrame />}
      {painted && scenery !== "space" && scenery !== "arctic" && <TimeLight time={time} />}

      {/* 온실과 씨앗 */}
      {painted && !scenery && <PaintedWater night={night} />}
      {decor && <GardenDecorArt decor={decor} />}
      <g transform={`translate(${greenhouse.x} ${greenhouse.y}) scale(${greenhouseScale})`}>
        {painted ? seeds : <Greenhouse night={night} winter={winter}>{seeds}</Greenhouse>}
      </g>

      {/* 오솔길 */}
      {glass && <GlassPath />}
      {!painted && open && (
        <g transform="translate(520 548) scale(1.7)"><Watercolor><TreeArt land={land} night={night} winter={winter} /></Watercolor></g>
      )}
      {!painted && !open && !lush && (
        <>
          <Lake night={night} />
          <StoneBridge night={night} />
          <g transform={`translate(${TRELLIS.x} ${TRELLIS.y})`}>
            <Trellis land={land} />
          </g>

          {/* 대리석 분수 */}
          <g transform={`translate(${FOUNTAIN.x} ${FOUNTAIN.y})`}>
            <StoneSteps night={night} />
            <FountainArt night={night} />
          </g>
        </>
      )}

      {/* 나무와 꽃: 먼 것부터 */}
      <g style={painted ? { filter: night ? "saturate(0.68) brightness(0.83)" : "saturate(0.68)" } : undefined}>
        {things.map((t) => {
          if (t.kind === "mass") {
            return (
              <g key={`m${t.i}`} transform={`translate(${t.x} ${t.y}) scale(${depthScale(t.y) * 1.05})`}>
                <Hydrangea v={t.v} land={land} />
              </g>
            );
          }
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
                  { x: t.x, y: t.y - 120 * k },
                  <>
                    <ellipse className="g-ring" cx="0" cy="2" rx="74" ry="14" fill="none" stroke="#F6D27A" strokeWidth="3" opacity={isOn("tree", t.item.id) ? 1 : 0} />
                    <g className="g-lift">
                      <Watercolor><TreeArt land={land} night={night} winter={winter} /></Watercolor>
                    </g>
                  </>,
                )}
              </g>
            );
          }
          const plant = garden.plants.find((p) => p.id === t.item.id)!;
          const stage = growthStage(plant, now);
          const e = emotionOf(plant.emotion);
          return (
            <g key={plant.id} transform={`translate(${t.x} ${t.y}) scale(${t.scale * 1.2})`}>
              {pickable(
                { kind: "plant", id: plant.id },
                `${e.label}의 ${e.plant}`,
                { x: t.x, y: t.y - 55 * t.scale },
                <>
                  <ellipse className="g-ring" cx="0" cy="1" rx="28" ry="7" fill="none" stroke="#F6D27A" strokeWidth="2.4" opacity={isOn("plant", plant.id) ? 1 : 0} />
                  {isOn("plant", plant.id) && <circle cx="0" cy="-50" r="56" fill="url(#lantern-glow)" opacity="0.5" />}
                  <rect x="-26" y="-120" width="52" height="124" fill="transparent" />
                  <g className="g-lift">
                    <g key={watering?.id === plant.id ? watering.n : 0} className={watering?.id === plant.id ? "plant-joy" : undefined}>
                      <Watercolor><PlantArt emotion={plant.emotion} stage={stage} swayDelay={hash(plant.id) % 6} /></Watercolor>
                    </g>
                  </g>
                </>,
              )}
              {watering?.id === plant.id && <WaterPour key={watering.n} />}
            </g>
          );
        })}
      </g>

      {!painted && (
        <>
          {/* 앞쪽 풀잎 */}
          <g fill={land.meadowDeep}>
            {Array.from({ length: 34 }, (_, i) => {
              const x = i * 36 + ((i * 17) % 20);
              const h = 22 + ((i * 29) % 26);
              return <path key={i} className="g-sway" style={{ animationDelay: `${-(i % 5)}s` }} d={`M${x} 720 q ${-4} ${-h * 0.6} ${-10 + (i % 3) * 8} ${-h} q 8 ${h * 0.5} 6 ${h}Z M${x + 8} 720 q 4 ${-h * 0.5} 12 ${-h * 0.8} q -4 ${h * 0.5} -6 ${h * 0.8}Z`} opacity="0.85" />;
            })}
          </g>

          {/* 카메라 앞: 드리운 가지와 흐릿한 꽃 */}
          <BigLeaves land={land} x={25} y={710} />
          <BigLeaves land={land} x={1175} y={710} flip />
          <Fairy x={510} y={575} dress="#D9B8E8" hair="#684B42" delay={1} />
          <Fairy x={715} y={530} dress="#F4B8C9" hair="#795B48" delay={2} flying />
          <FrameBranches land={land} width={SCENE.width} />
          <ForegroundBokeh width={SCENE.width} height={SCENE.height} />
        </>
      )}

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
      {!painted && <rect width={SCENE.width} height={SCENE.height} fill="url(#wash)" style={{ pointerEvents: "none" }} />}
      <rect width={SCENE.width} height={SCENE.height} fill="url(#vignette)" style={{ pointerEvents: "none" }} />
      {birds && <BirdVisit />}
      {placing && (
        <g aria-hidden="true" pointerEvents="none">
          {DECOR_PLOTS.map((plot) => <rect key={plot.x} {...plot} rx="15" fill="#F7F4DD" fillOpacity="0.3"
            stroke="#5D735E" strokeWidth="3" strokeDasharray="8 5" />)}
        </g>
      )}
      {onSecret && !placing && <SecretChestArt onOpen={onSecret} />}
      {host && (
        <g role={onHost ? "button" : undefined} tabIndex={onHost ? 0 : undefined}
          aria-label={`${host.name} · ${HOST_COPY.talk}`} className={onHost ? "cursor-pointer" : undefined}
          onClick={onHost} onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              onHost?.();
            }
          }}>
          <rect x={hostPosition.x - 37} y={hostPosition.y - 106} width="74" height="112" rx="14" fill="transparent" />
          <AvatarArt at={hostPosition} animal={host.animal} activity={host.activity} coat={host.coat} fur={host.fur} facing="left" name={host.name} />
        </g>
      )}
      {destination && (
        <g aria-hidden="true" pointerEvents="none" transform={`translate(${destination.x} ${destination.y})`}>
          <ellipse rx="11" ry="5" fill="#F6E8B5" fillOpacity="0.5" stroke="#596E59" strokeWidth="1.5" />
          <circle r="2" fill="#596E59" />
        </g>
      )}
      {avatar && <AvatarArt at={avatar} animal={look.animal} coat={look.coat} fur={look.fur} facing={avatar.facing} moving={moving} name={avatarName ?? WALK_COPY.walker} />}
    </svg>
  );
}
