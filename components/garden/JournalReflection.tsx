"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { REFLECTION_COPY as copy, SECRET_COPY as chest } from "@/lib/brand";
import { fountainReply, reflectionEntries, type ReflectionPeriod } from "@/lib/fountain";
import { formatKoreanDate } from "@/lib/garden";
import { journalInsights } from "@/lib/journal-insights";
import type { JournalEntry } from "@/lib/journal";

export function JournalReflection({ entries, now, onRead }: { entries: JournalEntry[]; now: Date; onRead: (entry: JournalEntry) => void }) {
  const [period, setPeriod] = useState<ReflectionPeriod>("all");
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<{ question: string; result: ReturnType<typeof fountainReply> }[]>([]);
  const filtered = reflectionEntries(entries, period, now);
  const summary = journalInsights(filtered);
  const messages = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = messages.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [turns]);

  function ask(text: string) {
    if (!text.trim()) return;
    setTurns((history) => [...history, { question: text.trim(), result: fountainReply(filtered, text) }]);
    setQuestion("");
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(question);
  }

  return (
    <div className="mt-5">
      {!entries.length ? (
        <p className="mt-4 text-sm">{copy.empty} <Link href="/record" className="text-olive-deep underline">{copy.record}</Link></p>
      ) : (
        <>
          <label htmlFor="reflection-period" className="mt-4 block text-sm text-ink-soft">{copy.period}</label>
          <select id="reflection-period" value={period} onChange={(event) => {
            setPeriod(event.target.value as ReflectionPeriod);
            setTurns([]);
          }} className="mt-1 rounded-lg border border-beige bg-paper p-2 text-sm">
            {Object.entries(copy.periods).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
          {filtered.length ? (
            <div className="mt-4 rounded-2xl border border-beige p-4">
              <dl className="grid grid-cols-3 gap-2 text-center">
                {Object.entries(summary.counts).map(([kind, count]) => (
                  <div key={kind} className="rounded-lg bg-linen p-2">
                    <dt className="text-xs text-ink-soft">{chest.types[kind as keyof typeof chest.types]}</dt>
                    <dd className="mt-1 text-lg tabular-nums">{count}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-4 font-serif text-lg">{chest.picked}</h3>
              <p className="mt-1 text-sm text-ink-soft">
                {summary.labels.length ? summary.labels.map(({ label, count }) => `${label} ${count}번`).join(" · ") : chest.none}
              </p>
              <h3 className="mt-4 font-serif text-lg">{chest.recent}</h3>
              {summary.examples.map((entry) => (
                <button key={entry.id} type="button" onClick={() => onRead(entry)}
                  className="mt-2 block w-full rounded-lg bg-cream p-2 text-left text-sm hover:bg-linen">
                  {chest.types[entry.kind]} · {formatKoreanDate(entry.planted_at)} <span className="text-olive-deep underline">{chest.read}</span>
                </button>
              ))}
              {summary.examples.length > 1 && <p className="mt-3 font-serif text-sm text-ink-soft">{chest.together}</p>}
            </div>
          ) : <p role="status" className="mt-3 text-sm text-ink-soft">{chest.noPeriod}</p>}
          <h3 id="reflection-title" className="mt-5 font-serif text-xl">{copy.title}</h3>
          <p className="mt-1 text-sm text-ink-soft">{copy.intro}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {copy.questions.map((text) => (
              <button key={text} type="button" onClick={() => ask(text)} className="rounded-full border border-beige px-3 py-1 text-xs text-olive-deep">{text}</button>
            ))}
          </div>
          <ol ref={messages} aria-live="polite" className="mt-3 max-h-80 space-y-3 overflow-y-auto">
            {turns.map(({ question: asked, result }, index) => (
              <li key={index} className="rounded-xl bg-cream p-3 text-sm">
                <p className="break-words font-medium">{asked}</p>
                <p className="mt-2 text-ink-soft">{result.count ? `${copy.found} ${result.count}${copy.suffix}` : copy.noMatch}</p>
                {result.records.map((entry) => (
                  <blockquote key={entry.id} className="mt-2 border-l border-sage pl-2">
                    <p className="text-xs text-ink-soft">{formatKoreanDate(entry.planted_at)}</p>
                    <p className="whitespace-pre-wrap break-words">{entry.answer}</p>
                  </blockquote>
                ))}
                {result.count > 0 && <p className="mt-3 text-ink-soft">{copy.followup}</p>}
              </li>
            ))}
          </ol>
          <form onSubmit={submit} className="mt-3 flex flex-wrap items-end gap-2">
            <div className="min-w-0 flex-1">
              <label htmlFor="reflection-question" className="block text-sm text-ink-soft">{copy.question}</label>
              <input id="reflection-question" value={question} onChange={(event) => setQuestion(event.target.value)} maxLength={180}
                className="mt-1 w-full rounded-lg border border-beige bg-paper px-2 py-1.5 text-sm" />
            </div>
            <button disabled={!question.trim()} className="rounded-full bg-olive-deep px-3 py-2 text-sm text-paper disabled:opacity-50">{copy.send}</button>
          </form>
        </>
      )}
    </div>
  );
}
