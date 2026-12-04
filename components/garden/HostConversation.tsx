"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { HOST_COPY as copy } from "@/lib/brand";
import { hostReply, type GardenHost } from "@/lib/garden-host";

interface Turn { message: string; reply: string }

export function HostConversation({ host, open, onToggle }: { host: GardenHost; open: boolean; onToggle: () => void }) {
  const [message, setMessage] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const log = useRef<HTMLOListElement>(null);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [turns, open]);

  function send(text: string) {
    const value = text.trim();
    if (!value) return;
    setTurns((current) => [...current, { message: value, reply: hostReply(host, value) }]);
    setMessage("");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    send(message);
  }

  return (
    <section className="mt-3 rounded-2xl border border-beige bg-paper/90 p-4" aria-label={`${host.name} · ${copy.guide}`}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-lg">{host.name}</h3>
          <p className="text-xs text-ink-soft">{copy.guide} · {host.doing}</p>
        </div>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls="garden-host-dialogue" className="rounded-full border border-beige px-3 py-1.5 text-sm text-olive-deep">{open ? copy.close : copy.talk}</button>
      </div>
      <p className="mt-2 font-serif text-sm leading-relaxed">{host.hello}</p>
      {open && (
        <div id="garden-host-dialogue">
          {turns.length > 0 && (
            <ol ref={log} role="log" className="mt-3 max-h-56 space-y-2 overflow-y-auto">
              {turns.map((turn, index) => (
                <li key={index} className="rounded-xl bg-cream p-3 text-sm leading-relaxed">
                  <p className="break-words"><span className="text-ink-soft">{copy.you} · </span>{turn.message}</p>
                  <p className="mt-1"><span className="text-sage-deep">{host.name} · </span>{turn.reply}</p>
                </li>
              ))}
            </ol>
          )}
          <div className="mt-3 flex flex-wrap gap-2">
            {host.choices.map(({ label }) => <button key={label} type="button" onClick={() => send(label)} className="rounded-full border border-beige px-3 py-1.5 text-sm text-olive-deep">{label}</button>)}
          </div>
          <form onSubmit={submit} className="mt-3 flex items-end gap-2">
            <label className="min-w-0 flex-1 text-sm text-ink-soft">
              {copy.message}
              <input value={message} onChange={(event) => setMessage(event.target.value)} maxLength={120} className="mt-1 block w-full rounded-lg border border-beige bg-paper p-2 text-ink" />
            </label>
            <button disabled={!message.trim()} className="rounded-full bg-olive-deep px-4 py-2 text-sm text-paper disabled:opacity-50">{copy.send}</button>
          </form>
        </div>
      )}
    </section>
  );
}
