"use client";

import { useEffect, useState } from "react";
import type { JournalEntry } from "@/lib/journal";
import { listJournal } from "@/lib/journal-store";

type JournalState = { state: "loading" | "error" } | { state: "ready"; entries: JournalEntry[] };

export function useJournal() {
  const [journal, setJournal] = useState<JournalState>({ state: "loading" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    listJournal().then(
      (entries) => { if (active) setJournal({ state: "ready", entries }); },
      () => { if (active) setJournal({ state: "error" }); },
    );
    return () => { active = false; };
  }, [attempt]);

  function retry() {
    setJournal({ state: "loading" });
    setAttempt((value) => value + 1);
  }

  return { journal, retry };
}
