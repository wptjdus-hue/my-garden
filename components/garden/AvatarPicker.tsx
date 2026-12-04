"use client";

import { useState } from "react";
import { AVATAR_COPY as copy } from "@/lib/brand";
import { AVATARS, type AvatarChoice } from "@/lib/avatar-choices";
import { AvatarArt } from "./AvatarArt";

const choices = Object.keys(AVATARS) as AvatarChoice[];

export function AvatarPicker({ choice, onChoose }: { choice: AvatarChoice; onChoose: (id: AvatarChoice) => boolean }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  return (
    <div className="mt-3 rounded-2xl border border-beige bg-paper/70 p-3">
      <button type="button" aria-expanded={open} aria-controls="avatar-options" onClick={() => setOpen(!open)}
        className="text-sm text-olive-deep underline">{copy.choose}</button>
      <span className="ml-3 text-sm text-ink-soft">{AVATARS[choice].label}</span>
      {open && (
        <fieldset id="avatar-options" className="mt-3">
          <legend className="sr-only">{copy.choose}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {choices.map((id) => {
              const look = AVATARS[id];
              return (
                <label key={id} className="flex cursor-pointer flex-col items-center gap-1 rounded-xl border border-beige p-2 text-center text-xs text-ink has-checked:border-sage-deep has-checked:bg-linen">
                  <svg viewBox="-46 -112 92 120" className="h-20 w-full" aria-hidden="true">
                    <AvatarArt at={{ x: 0, y: 0 }} animal={look.animal} fur={look.fur} coat={look.coat} />
                  </svg>
                  <span className="flex items-center gap-1">
                    <input type="radio" name="garden-avatar" checked={choice === id} onChange={() => setError(!onChoose(id))} className="accent-olive-deep" />
                    {look.label}
                  </span>
                </label>
              );
            })}
          </div>
          {error && <p role="alert" className="mt-2 text-sm">{copy.error}</p>}
        </fieldset>
      )}
    </div>
  );
}
