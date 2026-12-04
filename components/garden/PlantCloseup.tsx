"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { CLOSEUP_COPY as copy, WATER_COPY } from "@/lib/brand";
import { emotionOf, type EmotionKey } from "@/lib/emotions";
import { formatKoreanDate, growthStage, STAGE_LABELS, type Garden } from "@/lib/garden";
import { PrivacyChip, type WaterControl } from "./DetailPanel";
import { WaterPour } from "./WaterPour";
import { PlantThumb } from "./PlantArt";
import type { Pick } from "./GardenScene";

// 사진 모음의 한 칸만 정사각형으로 보여 준다.
const PORTRAIT: Partial<Record<EmotionKey | "tree", string>> = {
  joy: "0% 0%",
  calm: "50% 0%",
  flutter: "100% 0%",
  gratitude: "0% 50%",
  longing: "50% 50%",
  sadness: "100% 50%",
  anxiety: "0% 100%",
  anger: "50% 100%",
  tree: "100% 100%",
};

function detailFor(garden: Garden, pick: Pick, now: Date) {
  if (pick.kind === "plant") {
    const plant = garden.plants.find(({ id }) => id === pick.id);
    if (!plant) return null;
    const emotion = emotionOf(plant.emotion);
    return {
      name: emotion.plant,
      category: emotion.label,
      record: plant.note,
      detail: `${copy.growing} ${STAGE_LABELS[growthStage(plant, now)]}`,
      planted: plant.plantedAt,
      isPublic: plant.isPublic,
      position: PORTRAIT[plant.emotion as EmotionKey],
      art: { emotion: plant.emotion, stage: growthStage(plant, now) },
    };
  }
  if (pick.kind === "tree") {
    const tree = garden.trees.find(({ id }) => id === pick.id);
    if (!tree) return null;
    return {
      name: copy.tree,
      category: copy.title,
      record: tree.story,
      detail: tree.title === tree.story ? "" : tree.title,
      planted: tree.plantedAt,
      isPublic: tree.isPublic,
      position: PORTRAIT.tree,
      art: null,
    };
  }
  return null;
}

export function PlantCloseup({ garden, pick, now, water, onClose }: { garden: Garden; pick: Pick; now: Date; water?: WaterControl; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const detail = detailFor(garden, pick, now);
  const hasDetail = detail !== null;
  const joy = pick.kind === "plant" && water ? water.pouring(pick.id) : 0;

  useEffect(() => {
    if (hasDetail && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [hasDetail]);

  if (!detail) return null;

  const portraitStyle: CSSProperties = {
    backgroundImage: "url(/garden-plant-details.webp)",
    backgroundPosition: detail.position,
    backgroundSize: "300% 300%",
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="plant-closeup-name"
      onClose={onClose}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-[28px] border border-beige bg-paper p-0 text-ink shadow-xl backdrop:bg-ink/45 backdrop:backdrop-blur-sm"
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
    >
      <div className="grid sm:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)]">
        <figure className="relative m-0 min-w-0 self-start overflow-hidden">
          {detail.position || !detail.art ? (
            <>
              <div key={joy} role="img" aria-label={`${detail.name} · ${copy.reference}`} className={`aspect-square bg-linen bg-no-repeat ${joy ? "plant-joy-photo" : ""}`} style={portraitStyle} />
              <figcaption className="absolute inset-x-0 bottom-0 bg-paper/90 px-4 py-2 text-xs text-ink-soft">{copy.reference}</figcaption>
            </>
          ) : (
            <div key={joy} role="img" aria-label={detail.name} className={`${joy ? "plant-joy-photo " : ""}grid aspect-square place-items-end justify-center bg-gradient-to-b from-[#F7F0E1] to-[#E6E3CF] pb-6`}>
              <PlantThumb emotion={detail.art.emotion} stage={detail.art.stage} size={240} />
            </div>
          )}
          {pick.kind === "plant" && water && water.pouring(pick.id) > 0 && (
            <svg key={water.pouring(pick.id)} viewBox="-120 -200 240 210" aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
              <WaterPour />
            </svg>
          )}
        </figure>
        <div className="min-w-0 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-sage-deep">{detail.category}</p>
            <button type="button" onClick={() => dialog.current?.close()}
              className="rounded-full border border-beige bg-paper px-3 py-1.5 text-sm text-olive-deep">{copy.close}</button>
          </div>
          <h2 id="plant-closeup-name" className="mt-3 font-serif text-3xl leading-tight">{detail.name}</h2>
          {detail.detail && <p className="mt-2 break-words text-sm text-ink-soft">{detail.detail}</p>}
          <dl className="mt-5 flex flex-wrap items-end gap-x-4 gap-y-3">
            <div>
              <dt className="text-xs text-ink-soft">{copy.planted}</dt>
              <dd className="mt-1 text-sm"><time dateTime={detail.planted}>{formatKoreanDate(detail.planted)}</time></dd>
            </div>
            <div><dt className="sr-only">공개 범위</dt><dd><PrivacyChip isPublic={detail.isPublic} /></dd></div>
          </dl>
          {pick.kind === "plant" && water && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button type="button" disabled={!water.can(pick.id)} onClick={() => water.give(pick.id)}
                className="rounded-full bg-olive-deep px-4 py-2 text-sm text-paper disabled:cursor-default disabled:bg-beige disabled:text-ink-soft">
                💧 {WATER_COPY.give}
              </button>
              <span role="status" className="text-xs text-ink-soft">{water.can(pick.id) ? (water.times(pick.id) > 0 ? WATER_COPY.times(water.times(pick.id)) : "") : (water.pouring(pick.id) > 0 ? WATER_COPY.thanks : WATER_COPY.done)}</span>
            </div>
          )}
          <h3 className="mt-6 border-t border-beige pt-4 font-serif text-lg">{copy.record}</h3>
          <p className="mt-2 whitespace-pre-wrap break-words font-serif text-base leading-relaxed">{detail.record}</p>
        </div>
      </div>
    </dialog>
  );
}
