import type { GardenDecor } from "@/lib/garden-decor";
import { SAMPLE_GARDEN, SAMPLE_NOW } from "@/lib/sample-garden";
import { GARDEN_HOSTS } from "@/lib/garden-host";
import { VISIT_STYLES, type VisitStyle } from "@/lib/visit-gardens";
import { GardenWalk } from "./GardenWalk";

const scenery = { ...SAMPLE_GARDEN, plants: SAMPLE_GARDEN.plants.map((plant) => ({ ...plant, note: "" })), trees: [], seeds: [] };

export function VisitScene({ style, name, decor }: { style: VisitStyle; name?: string; decor?: GardenDecor }) {
  const scene = VISIT_STYLES[style];
  return (
    <>
      <h2 className="mt-2 font-serif text-2xl">{scene.title}</h2>
      <p className="mb-4 mt-1 text-sm text-ink-soft">{scene.note}</p>
      <GardenWalk key={style} garden={{ ...scenery, name: scene.title }} now={new Date(SAMPLE_NOW)} season={scene.season} time={scene.time}
        painted={scene.painted} lush={scene.lush} birds host={GARDEN_HOSTS[style]} avatarName={name} sharedDecor={decor} />
    </>
  );
}
