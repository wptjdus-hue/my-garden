"use client";
// 나만의 정원 화면. 무엇을 골랐는지, 어떤 계절·빛으로 볼지만 상태로 가진다.
import { useState } from "react";
import { GARDEN_STYLE_COPY, gardenerWelcome } from "@/lib/brand";
import { EMOTION_KEYS, emotionOf } from "@/lib/emotions";
import {
  formatKoreanDate,
  gardenSummary,
  SEASON_LABELS,
  seasonOf,
  TIME_LABELS,
  timeOfDay,
  type Garden,
  type Season,
  type TimeOfDay,
} from "@/lib/garden";
import { SAMPLE_NOW } from "@/lib/sample-garden";
import { useGardenPreference } from "@/hooks/useGardenPreference";
import { useAvatarChoice } from "@/hooks/useAvatarChoice";
import { useWelcome } from "@/hooks/useWelcome";
import { useWatering } from "@/hooks/useWatering";
import { canWater, totalWaterings } from "@/lib/watering";
import { playGardenSound } from "@/lib/garden-sound";
import { useSoundSetting } from "@/hooks/useSoundSetting";
import { WATER_COPY } from "@/lib/brand";
import { WelcomeChoice } from "./WelcomeChoice";
import { gardenStyle, VISIT_STYLES } from "@/lib/visit-gardens";
import { useGardenClock } from "@/hooks/useGardenClock";
import type { Pick } from "./GardenScene";
import type { JournalEntry } from "@/lib/journal";
import { GardenWalk } from "./GardenWalk";
import { SecretChest } from "./SecretChest";
import { ChestOpening } from "./ChestOpening";
import { PlantCloseup } from "./PlantCloseup";
import { DetailPanel, PrivacyChip } from "./DetailPanel";
import { PlantThumb } from "./PlantArt";

const SEASONS: Season[] = ["spring", "summer", "autumn", "winter"];
const TIMES: TimeOfDay[] = ["morning", "day", "dusk", "night"];

function latestPlant(g: Garden): Pick | null {
  const p = [...g.plants].sort((a, b) => b.plantedAt.localeCompare(a.plantedAt))[0];
  return p ? { kind: "plant", id: p.id } : null;
}

function Segmented<T extends string>({ label, value, options, names, onChange }: { label: string; value: T | null; options: T[]; names: Record<T, string>; onChange: (v: T | null) => void }) {
  const btn = (active: boolean) =>
    `rounded-full px-3 py-1 text-xs transition ${active ? "bg-olive-deep text-paper shadow-sm" : "text-ink-soft hover:bg-linen"}`;
  return (
    <div role="group" aria-label={label} className="flex items-center gap-1 overflow-x-auto no-scrollbar">
      <span className="mr-1 shrink-0 text-xs text-ink-faint">{label}</span>
      <button type="button" className={btn(value === null)} aria-pressed={value === null} onClick={() => onChange(null)}>
        지금
      </button>
      {options.map((o) => (
        <button key={o} type="button" className={`shrink-0 ${btn(value === o)}`} aria-pressed={value === o} onClick={() => onChange(o)}>
          {names[o]}
        </button>
      ))}
    </div>
  );
}

export function GardenView({ garden: base, initialPick, gardenerName, entries }: { garden: Garden; initialPick?: Pick; gardenerName: string | null; entries: JournalEntry[] }) {
  const clock = useGardenClock();
  const watering = useWatering();
  const sound = useSoundSetting();
  const [waterNote, setWaterNote] = useState<string | null>(null);
  const [pour, setPour] = useState<{ id: string; n: number } | undefined>();
  // 물 준 횟수는 돌봄(tendCount)과 토양에 더해 보여 준다.
  const garden: Garden = {
    ...base,
    soil: base.soil + totalWaterings(watering.water),
    plants: base.plants.map((p) => ({ ...p, tendCount: p.tendCount + (watering.water[p.id]?.count ?? 0) })),
  };
  const now = clock ?? new Date(SAMPLE_NOW);
  const [pick, setPick] = useState<Pick | null>(() => initialPick ?? latestPlant(garden));
  const preference = useGardenPreference("style", gardenStyle);
  const style = VISIT_STYLES[preference.choice];
  const [styleError, setStyleError] = useState(false);
  const avatarLook = useAvatarChoice();
  const welcome = useWelcome();
  const [seasonPick, setSeasonPick] = useState<Season | null>(null);
  const [timePick, setTimePick] = useState<TimeOfDay | null>(null);
  const season = seasonPick ?? seasonOf(now);
  const time = timePick ?? timeOfDay(now.getHours());

  const waterControl = {
    can: (id: string) => watering.ready && canWater(watering.water, id, now),
    times: (id: string) => watering.water[id]?.count ?? 0,
    give: waterPick,
    note: waterNote,
    pouring: (id: string) => (pour?.id === id ? pour.n : 0),
  };

  function waterPick(id: string) {
    if (!watering.give(id, now)) { setWaterNote(WATER_COPY.error); return; }
    setWaterNote(WATER_COPY.thanks);
    setPour((current) => ({ id, n: (current?.n ?? 0) + 1 }));
    if (sound.on) playGardenSound("water");
  }

  function chooseStyle(value: string) {
    setStyleError(!preference.choose(gardenStyle(value)));
  }

  const summary = gardenSummary(garden);
  // 이름을 붙여 심은 새 감정도 도감에 식물과 함께 이어서 나온다.
  const namedEmotions = [...new Set(garden.plants.map(({ emotion }) => emotion))].filter((id) => !(EMOTION_KEYS as string[]).includes(id));

  const [closeup, setCloseup] = useState<Pick | null>(null);
  const [secretOpen, setSecretOpen] = useState(false);
  const [chestOpening, setChestOpening] = useState(false);
  function select(item: Pick) {
    setPick(item);
    if (item.kind !== "seed") setCloseup(item);
  }

  const stats = [
    { label: "꽃", value: summary.flowers, unit: "송이" },
    { label: "기억의 나무", value: summary.trees, unit: "그루" },
    { label: "꿈의 씨앗", value: summary.seeds, unit: "알" },
    { label: "토양의 깊이", value: summary.soil, unit: "겹" },
  ];

  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-32 pt-6 sm:px-6 md:pb-16 md:pt-10 lg:px-8">
      {welcome.ready && welcome.choice === "new" && (
        <WelcomeChoice initial={avatarLook.choice} initialStyle={preference.choice}
          onDone={(avatar, gardenStyleId) => avatarLook.choose(avatar) && preference.choose(gardenStyleId) && welcome.choose("done")} />
      )}
      {/* 머리말 */}
      <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs tracking-[0.2em] text-sage-deep">
            {SEASON_LABELS[season]} · {TIME_LABELS[time]} · {formatKoreanDate(now.toISOString())}
          </p>
          <h1 className="mt-2 font-serif text-3xl leading-tight text-ink sm:text-4xl">{gardenerName ? gardenerWelcome(gardenerName) : garden.name}</h1>
          <p className="mt-2 text-sm text-ink-soft">나라는 정원, 나라는 정원사. 오늘의 마음은 어떤 꽃일까요?</p>
        </div>
        <div className="flex items-center gap-2">
          <PrivacyChip isPublic={garden.isPublic} />
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        {/* 정원 그림 */}
        <section aria-label="정원" className="min-w-0">
          {preference.ready && (
            <div className="mb-3">
              <label className="inline-flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                {GARDEN_STYLE_COPY.label}
                <select value={preference.choice} onChange={(event) => chooseStyle(event.target.value)}
                  className="rounded-xl border border-beige bg-paper px-3 py-2 text-ink">
                  {Object.entries(VISIT_STYLES).map(([id, theme]) => <option key={id} value={id}>{theme.title}</option>)}
                </select>
              </label>
              {styleError && <p role="alert" className="mt-1 text-sm">{GARDEN_STYLE_COPY.error}</p>}
            </div>
          )}
          <GardenWalk key={preference.choice} watering={pour} garden={garden} now={now} season={season} time={time} painted={style.painted} lush={style.lush} open={style.open} birds canDecorate avatarName={gardenerName ?? undefined} selected={pick}
            onSelect={select} onSecret={() => { if (sound.on) playGardenSound("tree"); setChestOpening(true); }} />
          <div className="mt-3 flex flex-col gap-2 rounded-2xl border border-beige/70 bg-paper/70 px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
            <Segmented label="계절" value={seasonPick} options={SEASONS} names={SEASON_LABELS} onChange={setSeasonPick} />
            <Segmented label="빛" value={timePick} options={TIMES} names={TIME_LABELS} onChange={setTimePick} />
          </div>
        </section>

        {/* 옆 칸: 고른 것의 이야기 + 정원 요약 */}
        <aside className="flex flex-col gap-4">
          <DetailPanel garden={garden} pick={pick} now={now} water={waterControl} />
          <div className="paper-card p-5">
            <h2 className="font-serif text-lg text-ink">정원의 모습</h2>
            <p className="mt-1 text-xs text-ink-faint">누구와도 겨루지 않아요. 그저 자란 만큼.</p>
            <dl className="mt-4 grid grid-cols-2 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-2xl bg-cream/80 px-3 py-2.5">
                  <dt className="text-[11px] text-ink-soft">{s.label}</dt>
                  <dd className="mt-0.5 font-serif text-xl text-ink">
                    {s.value}
                    <span className="ml-0.5 text-xs text-ink-soft">{s.unit}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      {/* 기억의 나무 · 온실의 씨앗 */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <section className="paper-card p-5 sm:p-6">
          <h2 className="font-serif text-xl text-ink">기억의 나무</h2>
          <p className="mt-1 text-xs text-ink-faint">오래 간직하고 싶은 순간은 나무가 되어 정원에 그늘을 드리워요.</p>
          {garden.trees.length === 0 ? (
            <p className="mt-4 text-sm text-ink-soft">아직 심은 나무가 없어요.</p>
          ) : (
            <ul className="mt-4 divide-y divide-beige/70">
              {garden.trees.map((t) => (
                <li key={t.id}>
                  <button type="button" onClick={() => select({ kind: "tree", id: t.id })} className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-olive-deep">
                    <span className="font-serif text-[15px]">{t.title}</span>
                    <span className="shrink-0 text-xs text-ink-faint">{formatKoreanDate(t.plantedAt)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="paper-card p-5 sm:p-6">
          <h2 className="font-serif text-xl text-ink">온실의 씨앗</h2>
          <p className="mt-1 text-xs text-ink-faint">꿈과 목표는 씨앗이 되어 온실에서 조용히 빛나요.</p>
          {garden.seeds.length === 0 ? (
            <p className="mt-4 text-sm text-ink-soft">아직 심은 씨앗이 없어요.</p>
          ) : (
            <ul className="mt-4 divide-y divide-beige/70">
              {garden.seeds.map((s) => (
                <li key={s.id}>
                  <button type="button" onClick={() => select({ kind: "seed", id: s.id })} className="flex w-full items-center justify-between gap-3 py-3 text-left hover:text-olive-deep">
                    <span className="font-serif text-[15px]">{s.dream}</span>
                    <span className="h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(216,177,106,0.6)]" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* 감정 도감 */}
      <section className="mt-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl text-ink">마음의 도감</h2>
            <p className="mt-1 text-sm text-ink-soft">좋은 감정도, 나쁜 감정도 없어요. 모든 마음은 저마다의 꽃이 됩니다.</p>
          </div>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[...EMOTION_KEYS, ...namedEmotions].map((k) => {
            const e = emotionOf(k);
            return (
              <li key={k} className="paper-card flex flex-col items-center px-3 pb-4 pt-3 text-center">
                <PlantThumb emotion={k} stage={3} size={58} />
                <p className="mt-1 font-serif text-base text-ink">{e.plant}</p>
                <p className="flex items-center gap-1 text-xs text-ink-soft">
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: e.petal }} />
                  {e.label}
                </p>
                <p className="mt-2 text-[11px] leading-4 text-ink-faint">{e.meaning}</p>
              </li>
            );
          })}
        </ul>
      </section>
      {chestOpening && <ChestOpening onDone={() => { setChestOpening(false); setSecretOpen(true); }} />}
      {secretOpen && <SecretChest entries={entries} now={now} onClose={() => setSecretOpen(false)} />}
      {closeup && <PlantCloseup garden={garden} pick={closeup} now={now} water={waterControl} onClose={() => setCloseup(null)} />}
    </main>
  );
}
