"use client";

import { useMemo } from "react";
import { parseWaterings, readWaterings, waterPlant, type Waterings } from "@/lib/watering";
import { useGardenPreference } from "./useGardenPreference";

export function useWatering() {
  const { choice, choose, ready } = useGardenPreference("water", parseWaterings);
  const water: Waterings = useMemo(() => readWaterings(choice), [choice]);
  function give(id: string, now: Date) {
    return choose(JSON.stringify(waterPlant(water, id, now)));
  }
  return { water, give, ready };
}
