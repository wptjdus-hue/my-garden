"use client";

import { useEffect, useRef, useState } from "react";
import { SECRET_COPY as copy } from "@/lib/brand";
import { emotionOf } from "@/lib/emotions";
import { formatKoreanDate } from "@/lib/garden";
import type { JournalEntry } from "@/lib/journal";
import { entrySnippet, letterOf } from "@/lib/letter";
import { JournalReflection } from "./JournalReflection";

const PAGE = 8;

function LetterView({ entry, now, onBack }: { entry: JournalEntry; now: Date; onBack: () => void }) {
  const letter = letterOf(entry, now);
  return (
    <div className="mt-5">
      <button type="button" onClick={onBack} className="text-sm text-olive-deep underline">{copy.back}</button>
      <article aria-label={copy.letter} className="mt-3 rounded-2xl border border-beige bg-[#FFFBF1] px-6 py-7 shadow-sm sm:px-10 sm:py-9">
        <p className="font-serif text-lg text-ink">{letter.greeting}</p>
        <div className="mt-5 space-y-4 font-serif text-[17px] leading-9 text-ink">
          {letter.paragraphs.map((text, index) => <p key={index} className="whitespace-pre-wrap break-words">{text}</p>)}
        </div>
        <p className="mt-8 text-right font-serif text-base text-ink-soft">{letter.closing}</p>
      </article>
    </div>
  );
}

export function SecretChest({ entries, now, onClose }: { entries: JournalEntry[]; now: Date; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [reading, setReading] = useState<JournalEntry | null>(null);
  const [shown, setShown] = useState(PAGE);
  const newest = [...entries].sort((a, b) => Date.parse(b.planted_at) - Date.parse(a.planted_at));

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
        {reading ? (
          <LetterView entry={reading} now={now} onBack={() => setReading(null)} />
        ) : (
          <>
            <p className="mt-2 text-sm text-ink-soft">{copy.source}</p>
            <h3 className="mt-5 font-serif text-xl">{copy.written}</h3>
            {newest.length === 0 ? (
              <p role="status" className="mt-2 text-sm text-ink-soft">{copy.writtenEmpty}</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {newest.slice(0, shown).map((entry) => (
                  <li key={entry.id}>
                    <button type="button" onClick={() => setReading(entry)}
                      className="block w-full rounded-xl border border-beige bg-cream px-4 py-3 text-left hover:bg-linen">
                      <span className="flex flex-wrap items-center gap-x-2 text-xs text-ink-soft">
                        <span>{formatKoreanDate(entry.planted_at)}</span>
                        <span>· {copy.types[entry.kind]}{entry.kind === "emotion" ? ` · ${emotionOf(entry.emotion).label}` : ""}</span>
                      </span>
                      <span className="mt-1 block break-words font-serif text-[15px]">{entrySnippet(entry)}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {newest.length > shown && (
              <button type="button" onClick={() => setShown(shown + PAGE)} className="mt-3 text-sm text-olive-deep underline">{copy.more}</button>
            )}
            <JournalReflection entries={entries} now={now} onRead={setReading} />
          </>
        )}
      </div>
    </dialog>
  );
}
