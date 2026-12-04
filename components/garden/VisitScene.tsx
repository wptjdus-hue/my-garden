import type { GardenDecor } from "@/lib/garden-decor";
import { SAMPLE_GARDEN, SAMPLE_NOW } from "@/lib/sample-garden";
import { GARDEN_HOSTS } from "@/lib/garden-host";
import { NEIGHBORS, type NeighborId } from "@/lib/neighbors";
import { VISIT_STYLES, type VisitStyle } from "@/lib/visit-gardens";
import { GardenWalk } from "./GardenWalk";

const scenery = { ...SAMPLE_GARDEN, plants: SAMPLE_GARDEN.plants.map((plant) => ({ ...plant, note: "" })), trees: [], seeds: [] };

// 이웃 정원(문으로 들어가는 곳)이나 사람들이 열어 둔 정원 풍경으로 들어간다. 처음에는 정원 전체를 보여 준다.
export function VisitScene({ style, neighbor, name, decor }: { style?: VisitStyle; neighbor?: NeighborId; name?: string; decor?: GardenDecor }) {
  if (neighbor) {
    const place = NEIGHBORS[neighbor];
    return (
      <GardenWalk key={neighbor} garden={{ ...scenery, name: place.title, plants: neighbor === "space" || neighbor === "arctic" ? [] : scenery.plants }} now={new Date(SAMPLE_NOW)} season={place.season} time={place.time}
        painted scenery={neighbor} birds host={place.host} avatarName={name} sharedDecor={decor} />
    );
  }
  const theme = VISIT_STYLES[style ?? "watercolor"];
  return (
    <GardenWalk key={style} garden={{ ...scenery, name: theme.title }} now={new Date(SAMPLE_NOW)} season={theme.season} time={theme.time}
      painted={theme.painted} lush={theme.lush} open={theme.open} birds host={GARDEN_HOSTS[style ?? "watercolor"]} avatarName={name} sharedDecor={decor} />
  );
}
