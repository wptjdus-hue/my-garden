"use client";

import { useEffect, useRef } from "react";
import { SECRET_COPY as copy } from "@/lib/brand";
import type { JournalEntry } from "@/lib/journal";
import { JournalReflection } from "./JournalReflection";

export function SecretChest({ entries, now, onClose }: { entries: JournalEntry[]; now: Date; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog ref={dialog} aria-labelledby="secret-chest-title" onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-[28px] border border-beige bg-paper p-0 text-ink shadow-xl backdrop:bg-ink/50">
      <div className="p-5 sm:p-8">
        <div className="flex items-center justify-between gap-3">
          <h2 id="secret-chest-title" className="font-serif text-3xl">{copy.title}</h2>
          <button type="button" onClick={() => dialog.current?.close()}
            className="shrink-0 rounded-full border border-beige px-3 py-1.5 text-sm text-olive-deep">{copy.close}</button>
        </div>
        <p className="mt-2 text-sm text-ink-soft">{copy.source}</p>
        <JournalReflection entries={entries} now={now} />
      </div>
    </dialog>
  );
}
