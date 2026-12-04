"use client";

import { useState } from "react";
import { DECOR_COPY as copy } from "@/lib/brand";
import { DECOR_KINDS, type DecorKind, type GardenDecor } from "@/lib/garden-decor";

export function DecorControls({ decor, placing, onChoose, onRemove, status }: {
  decor: GardenDecor;
  placing: DecorKind | null;
  onChoose: (kind: DecorKind | null) => void;
  onRemove: (kind: DecorKind) => void;
  status: string;
}) {
  const [editing, setEditing] = useState(false);
  return (
    <div className="mt-3 rounded-2xl border border-beige bg-paper/70 p-3">
      <button type="button" aria-expanded={editing} aria-controls="garden-decor-options" className="text-sm text-olive-deep underline"
        onClick={() => { setEditing(!editing); if (editing) onChoose(null); }}>{copy.title}</button>
      {editing && (
        <div id="garden-decor-options" className="mt-2">
          <p className="text-xs text-ink-soft">{copy.hint} {copy.storage}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {DECOR_KINDS.map((kind) => (
              <div className="flex items-center gap-2 rounded-xl border border-beige px-2 py-1.5 text-sm" key={kind}>
                <button type="button" aria-pressed={placing === kind} onClick={() => onChoose(placing === kind ? null : kind)}
                  className={placing === kind ? "font-semibold text-olive-deep" : "text-ink"}>{copy.items[kind]}</button>
                {decor[kind] && <button type="button" onClick={() => onRemove(kind)} className="text-xs text-olive-deep underline"
                  aria-label={`${copy.items[kind]} ${copy.remove}`}>{copy.remove}</button>}
              </div>
            ))}
          </div>
        </div>
      )}
      {status && <p className="mt-2 text-sm text-ink-soft" role="status">{status}</p>}
    </div>
  );
}
