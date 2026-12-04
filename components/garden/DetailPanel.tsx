// 정원에서 고른 꽃·나무·씨앗의 이야기를 보여 주는 카드.
import { WATER_COPY } from "@/lib/brand";
import { emotionOf } from "@/lib/emotions";
import { daysSince, formatKoreanDate, growthStage, STAGE_LABELS, type Garden } from "@/lib/garden";
import { LANDS } from "@/lib/palette";
import { PlantThumb } from "./PlantArt";
import { Watercolor } from "./Watercolor";
import { TreeArt } from "./TreeArt";
import { SeedPot } from "./Greenhouse";
import type { Pick } from "./GardenScene";

export function PrivacyChip({ isPublic }: { isPublic: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-beige bg-cream px-2.5 py-0.5 text-xs text-ink-soft">
      <svg viewBox="0 0 16 16" className="h-3 w-3" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
        {isPublic ? (
          <>
            <circle cx="8" cy="8" r="6" />
            <path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12" />
          </>
        ) : (
          <>
            <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
            <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
          </>
        )}
      </svg>
      {isPublic ? "이웃에게 공개" : "나만 보기"}
    </span>
  );
}

function Thumb({ children, viewBox }: { children: React.ReactNode; viewBox: string }) {
  return (
    <div className="grid h-28 w-24 shrink-0 place-items-end justify-center rounded-2xl bg-gradient-to-b from-[#F7F0E1] to-[#E6E3CF]">
      <svg viewBox={viewBox} className="h-full w-full" aria-hidden="true">
        <defs>
          <linearGradient id="bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8A7258" />
            <stop offset="1" stopColor="#5E4C3A" />
          </linearGradient>
          <radialGradient id="lantern-glow">
            <stop offset="0" stopColor="#FFE7A8" stopOpacity="0.95" />
            <stop offset="1" stopColor="#FFE7A8" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="seed-glow">
            <stop offset="0" stopColor="#FFF4C8" />
            <stop offset="0.4" stopColor="#F6D27A" stopOpacity="0.7" />
            <stop offset="1" stopColor="#F6D27A" stopOpacity="0" />
          </radialGradient>
        </defs>
        {children}
      </svg>
    </div>
  );
}

export interface WaterControl { can: (id: string) => boolean; times: (id: string) => number; give: (id: string) => void; note: string | null; pouring: (id: string) => number }

export function DetailPanel({ garden, pick, now, water }: { garden: Garden; pick: Pick | null; now: Date; water?: WaterControl }) {
  if (!pick) {
    return (
      <div className="paper-card p-6 text-sm text-ink-soft">
        정원의 꽃이나 나무를 눌러 보세요. 그날의 마음이 들려요.
      </div>
    );
  }

  if (pick.kind === "plant") {
    const p = garden.plants.find((x) => x.id === pick.id);
    if (!p) return null;
    const e = emotionOf(p.emotion);
    const stage = growthStage(p, now);
    return (
      <article className="paper-card p-5 sm:p-6" aria-live="polite">
        <div className="flex gap-4">
          <div className="grid h-28 w-24 shrink-0 place-items-end justify-center rounded-2xl bg-gradient-to-b from-[#F7F0E1] to-[#E6E3CF] pb-1">
            <PlantThumb emotion={p.emotion} stage={stage} size={64} />
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-1.5 text-xs tracking-wide text-ink-soft">
              <span className="h-2 w-2 rounded-full" style={{ background: e.petal }} />
              {e.label}의 꽃
            </p>
            <h2 className="mt-1 font-serif text-2xl text-ink">{e.plant}</h2>
            <p className="mt-1 text-sm text-ink-soft">{e.meaning}</p>
          </div>
        </div>

        <blockquote className="mt-5 border-l-2 border-blush pl-4 font-serif text-[15px] leading-7 text-ink">
          {p.note}
        </blockquote>

        <div className="mt-5">
          <ol className="grid grid-cols-4 gap-1.5" aria-label={`자람: ${STAGE_LABELS[stage]}`}>
            {STAGE_LABELS.map((label, i) => (
              <li key={label} className="text-center">
                <span className={`block h-1.5 rounded-full ${i <= stage ? "bg-sage-deep" : "bg-beige"}`} />
                <span className={`mt-1.5 block text-[11px] ${i === stage ? "text-ink" : "text-ink-faint"}`}>{label}</span>
              </li>
            ))}
          </ol>
        </div>

        {water && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button type="button" disabled={!water.can(p.id)} onClick={() => water.give(p.id)}
              className="rounded-full bg-olive-deep px-4 py-2 text-sm text-paper disabled:cursor-default disabled:bg-beige disabled:text-ink-soft">
              💧 {WATER_COPY.give}
            </button>
            <span role="status" className="text-xs text-ink-soft">
              {water.can(p.id) ? (water.times(p.id) > 0 ? WATER_COPY.times(water.times(p.id)) : "") : water.note && water.times(p.id) > 0 ? `${water.note}` : WATER_COPY.done}
            </span>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige/80 pt-4 text-xs text-ink-soft">
          <span>
            {formatKoreanDate(p.plantedAt)}에 심음 · {daysSince(p.plantedAt, now) + 1}일째
          </span>
          <PrivacyChip isPublic={p.isPublic} />
        </div>
      </article>
    );
  }

  if (pick.kind === "tree") {
    const t = garden.trees.find((x) => x.id === pick.id);
    if (!t) return null;
    return (
      <article className="paper-card p-5 sm:p-6" aria-live="polite">
        <div className="flex gap-4">
          <Thumb viewBox="-110 -300 220 310">
            <Watercolor>
              <TreeArt land={LANDS.summer} night={false} winter={false} />
            </Watercolor>
          </Thumb>
          <div className="min-w-0">
            <p className="text-xs tracking-wide text-ink-soft">기억의 나무</p>
            <h2 className="mt-1 break-words font-serif text-2xl leading-snug text-ink">{t.title}</h2>
          </div>
        </div>
        <p className="mt-5 whitespace-pre-wrap break-words font-serif text-[15px] leading-7 text-ink">{t.story}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige/80 pt-4 text-xs text-ink-soft">
          <span>{formatKoreanDate(t.plantedAt)}에 심음</span>
          <PrivacyChip isPublic={t.isPublic} />
        </div>
      </article>
    );
  }

  const s = garden.seeds.find((x) => x.id === pick.id);
  if (!s) return null;
  return (
    <article className="paper-card p-5 sm:p-6" aria-live="polite">
      <div className="flex gap-4">
        <Thumb viewBox="-22 -46 44 50">
          <SeedPot glow />
        </Thumb>
        <div className="min-w-0">
          <p className="text-xs tracking-wide text-ink-soft">온실의 씨앗 · 꿈</p>
          <h2 className="mt-1 break-words font-serif text-2xl leading-snug text-ink">{s.dream}</h2>
          <p className="mt-1 text-sm text-ink-soft">서두르지 않아도 온실 안에서 자라고 있어요.</p>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige/80 pt-4 text-xs text-ink-soft">
        <span>{formatKoreanDate(s.plantedAt)}에 심음</span>
        <PrivacyChip isPublic={s.isPublic} />
      </div>
    </article>
  );
}
