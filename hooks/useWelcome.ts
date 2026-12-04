"use client";

import { useGardenPreference } from "./useGardenPreference";

type Welcome = "new" | "done";
const parse = (raw: string | null): Welcome => (raw === "done" ? "done" : "new");

// 처음 정원에 들어온 사람에게만 아바타·스타일 고르기를 보여 주기 위한 표시.
export function useWelcome() {
  return useGardenPreference<Welcome>("welcome", parse);
}
