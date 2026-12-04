import { AppShell } from "@/components/AppShell";
import { GardenVisits } from "@/components/garden/GardenVisits";
import { VISIT_COPY } from "@/lib/brand";

export const metadata = { title: VISIT_COPY.title };

export default function ExplorePage() {
  return <AppShell active="explore"><GardenVisits /></AppShell>;
}
