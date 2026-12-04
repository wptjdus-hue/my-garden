"use client";

import Link from "next/link";
import { useUser } from "@/hooks/useUser";
import { gardenerWelcome } from "@/lib/brand";
import { useJournal } from "@/hooks/useJournal";
import type { Garden } from "@/lib/garden";
import { withJournal } from "@/lib/journal";
import { RECORD_COPY as copy } from "@/lib/journal-prompts";
import { supabaseEnv } from "@/lib/supabase/config";
import { GardenView } from "./GardenView";
import type { Pick } from "./GardenScene";

export function JournalGarden({ sample }: { sample: Garden }) {
  const { chosenName } = useUser();
  const { journal, retry } = useJournal();
  if (journal.state !== "ready") {
    return (
      <main className="mx-auto w-full max-w-6xl px-4 pt-8">
        {chosenName && <h1 className="mb-3 font-serif text-3xl">{gardenerWelcome(chosenName)}</h1>}
        <p role={journal.state === "error" ? "alert" : "status"}>{journal.state === "error" ? copy.error : copy.loading}</p>
        {journal.state === "error" && (
          <button type="button" onClick={retry} className="mt-3 text-sm text-olive-deep underline">{copy.retry}</button>
        )}
      </main>
    );
  }

  const base = supabaseEnv()
    ? { ...sample, name: "나의 정원", plants: [], trees: [], seeds: [], soil: 0, isPublic: false }
    : sample;
  const newest = journal.entries.at(-1);
  const initialPick: Pick | undefined = newest && {
    kind: newest.kind === "emotion" ? "plant" : newest.kind === "memory" ? "tree" : "seed",
    id: newest.id,
  };

  return (
    <>
      {base !== sample && !newest && (
        <div className="mx-auto w-full max-w-6xl px-4 pt-6 text-sm text-ink-soft">
          <p>{copy.empty} <Link className="text-olive-deep underline" href="/record">{copy.title}</Link></p>
        </div>
      )}
      <GardenView garden={withJournal(base, journal.entries)} initialPick={initialPick} gardenerName={chosenName} entries={journal.entries} />
    </>
  );
}
