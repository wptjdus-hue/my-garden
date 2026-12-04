"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useUser } from "./useUser";
import { readDecor, type GardenDecor } from "@/lib/garden-decor";

const EVENT = "my-garden:decor-change";
const EMPTY = "{}";

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(EVENT, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(EVENT, notify);
  };
}

export function useGardenDecor() {
  const { user, configured } = useUser();
  const key = configured && !user ? null : `my-garden:decor:${user?.id ?? "demo"}`;
  const snapshot = useCallback(() => {
    try { return key ? localStorage.getItem(key) ?? EMPTY : EMPTY; }
    catch { return EMPTY; }
  }, [key]);
  const raw = useSyncExternalStore(subscribe, snapshot, () => EMPTY);

  function save(decor: GardenDecor) {
    if (!key) return false;
    try {
      localStorage.setItem(key, JSON.stringify(decor));
      window.dispatchEvent(new Event(EVENT));
      return true;
    } catch {
      return false;
    }
  }

  return { decor: readDecor(raw), ready: key !== null, save };
}
