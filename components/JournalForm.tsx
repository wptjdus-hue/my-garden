"use client";

import { GardenTransitionLink } from "./GardenTransitionLink";
import { useRef, useState, type FormEvent } from "react";
import { CUSTOM_NAME_LIMIT, EMOTIONS, EMOTION_KEYS, cleanEmotionName, emotionOf, makeCustomEmotion, type EmotionId } from "@/lib/emotions";
import { ANSWER_LIMIT, makeEntry } from "@/lib/journal";
import { PROMPTS, RECORD_COPY as copy } from "@/lib/journal-prompts";
import { saveJournal } from "@/lib/journal-store";
import { supabaseEnv } from "@/lib/supabase/config";

const action = "inline-flex rounded-full bg-olive-deep px-5 py-2.5 text-sm text-paper disabled:opacity-60";

export function JournalForm() {
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [emotion, setEmotion] = useState<EmotionId | null>(null);
  const [newName, setNewName] = useState("");
  const [status, setStatus] = useState<"editing" | "saving" | "saved">("editing");
  const [error, setError] = useState("");
  const pending = useRef(false);
  const attempt = useRef<string | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const prompt = PROMPTS[index];
  const [savedEmotion, setSavedEmotion] = useState<{ label: string; plant: string } | null>(null);

  function next() {
    setIndex((index + 1) % PROMPTS.length);
    setAnswer("");
    setEmotion(null);
    setNewName("");
    attempt.current = null;
    setSavedEmotion(null);
    setError("");
    setStatus("editing");
    heading.current?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || status === "saved") return;
    // 이름을 적었으면 새 감정으로 심는다. 심을 때 무작위로 정한 숫자가 식물 모양과 색이 된다.
    const named = cleanEmotionName(newName);
    const builtIn = Object.values(EMOTIONS).find(({ label }) => label === named);
    const chosen = named ? (builtIn?.key ?? makeCustomEmotion(named, Math.floor(Math.random() * 999_999_999))) : emotion;
    const entry = makeEntry(prompt.kind, answer, chosen, attempt.current ?? crypto.randomUUID(), new Date());
    if (!entry) {
      setError(copy.invalid);
      return;
    }

    attempt.current = entry.id;
    pending.current = true;
    setStatus("saving");
    setError("");
    try {
      await saveJournal(entry);
      if (entry.kind === "emotion") { const e = emotionOf(entry.emotion); setSavedEmotion({ label: e.label, plant: e.plant }); }
      setStatus("saved");
    } catch {
      setError(copy.saveError);
      setStatus("editing");
    } finally {
      pending.current = false;
    }
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-4 pb-32 pt-8 sm:px-6">
      <h1 ref={heading} tabIndex={-1} className="font-serif text-3xl text-ink">{copy.title}</h1>
      <p className="mt-2 text-sm text-ink-soft">{copy.intro}</p>
      {!supabaseEnv() && <p className="mt-2 text-sm text-ink-soft">{copy.demo}</p>}
      <section className="paper-card mt-6 p-5 sm:p-8">
        {status === "saved" ? (
          <div>
            <h2 className="font-serif text-2xl" role="status">{copy.saved}</h2>
            <p className="mt-2 text-sm text-ink-soft">{prompt.kind === "emotion" && savedEmotion ? `${savedEmotion.label} · ${savedEmotion.plant}` : copy.category[prompt.kind]}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <GardenTransitionLink className={action} href="/garden">{copy.garden}</GardenTransitionLink>
              <button type="button" onClick={next} className="text-sm text-olive-deep underline">{copy.continue}</button>
            </div>
          </div>
        ) : (
          <form onSubmit={submit}>
            <p className="text-sm text-sage-deep">{copy.category[prompt.kind]}</p>
            <h2 className="mt-2 font-serif text-2xl leading-snug" aria-live="polite">{prompt.question}</h2>
            <label htmlFor="journal-answer" className="mt-5 block text-sm text-ink-soft">{copy.answer}</label>
            <textarea id="journal-answer" value={answer} onChange={(event) => setAnswer(event.target.value)} required
              maxLength={ANSWER_LIMIT} rows={5} disabled={status === "saving"}
              className="mt-2 w-full resize-y rounded-2xl border border-beige bg-paper p-3 text-ink focus:outline-2 focus:outline-sage-deep" />
            {prompt.kind === "emotion" && (
              <fieldset className="mt-4" disabled={status === "saving"}>
                <legend className="text-sm text-ink-soft">{copy.emotion}</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {EMOTION_KEYS.map((key) => (
                    <label key={key} className="flex cursor-pointer items-center gap-1.5 rounded-full border border-beige px-3 py-1.5 text-sm has-checked:bg-linen">
                      <input type="radio" name="emotion" checked={emotion === key && !newName.trim()} onChange={() => { setEmotion(key); setNewName(""); }} className="accent-olive-deep" />
                      {EMOTIONS[key].label}
                    </label>
                  ))}
                </div>
                <label className="mt-3 block text-sm text-ink-soft">
                  {copy.newEmotion}
                  <input type="text" value={newName} maxLength={CUSTOM_NAME_LIMIT} onChange={(event) => { setNewName(event.target.value); setEmotion(null); }}
                    placeholder={copy.newEmotionHint} className="mt-1 block w-full rounded-xl border border-beige bg-paper px-3 py-2 text-ink focus:outline-2 focus:outline-sage-deep" />
                </label>
                <p className="mt-1 text-xs text-ink-soft">{copy.newEmotionNote}</p>
              </fieldset>
            )}
            {error && <p role="alert" className="mt-4 text-sm text-ink">{error}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button className={action} disabled={status === "saving"}>{status === "saving" ? copy.saving : copy.submit}</button>
              <button type="button" onClick={next} disabled={status === "saving" || Boolean(answer.trim())} className="text-sm text-olive-deep underline disabled:opacity-50">{copy.different}</button>
            </div>
          </form>
        )}
      </section>
    </main>
  );
}
