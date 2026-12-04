"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useUser } from "./useUser";

export function useGardenPreference<Value extends string>(name: string, parse: (raw: string | null) => Value) {
  const { user, configured } = useUser();
  const key = configured && !user ? null : `my-garden:${name}:${user?.id ?? "demo"}`;
  const change = `my-garden:${name}-change`;
  const subscribe = useCallback((notify: () => void) => {
    window.addEventListener("storage", notify);
    window.addEventListener(change, notify);
    return () => {
      window.removeEventListener("storage", notify);
      window.removeEventListener(change, notify);
    };
  }, [change]);
  const read = useCallback(() => {
    try { return parse(key ? localStorage.getItem(key) : null); }
    catch { return parse(null); }
  }, [key, parse]);
  const choice = useSyncExternalStore(subscribe, read, () => parse(null));

  function choose(value: Value) {
    if (!key) return false;
    try {
      localStorage.setItem(key, value);
      window.dispatchEvent(new Event(change));
      return true;
    } catch {
      return false;
    }
  }

  return { choice, choose, ready: key !== null };
}
