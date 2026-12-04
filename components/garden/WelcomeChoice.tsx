"use client";

import { useState } from "react";
import { WELCOME_COPY as copy } from "@/lib/brand";
import { AVATARS, type AvatarChoice } from "@/lib/avatar-choices";
import { AvatarArt } from "./AvatarArt";

const choices = Object.keys(AVATARS) as AvatarChoice[];

// 처음 들어올 때 함께 걸을 친구를 고르는 창.
export function WelcomeChoice({ initial, onDone }: { initial: AvatarChoice; onDone: (avatar: AvatarChoice) => boolean }) {
  const [avatar, setAvatar] = useState<AvatarChoice>(initial);
  const [error, setError] = useState(false);
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="welcome-title"
      className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[#2e3226]/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-3xl border border-beige bg-paper p-5 shadow-xl sm:p-6">
        <h2 id="welcome-title" className="font-serif text-2xl text-ink">{copy.title}</h2>
        <p className="mt-1 text-sm text-ink-soft">{copy.avatarHint}</p>
        <fieldset className="mt-4">
          <legend className="sr-only">{copy.title}</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {choices.map((id) => {
              const look = AVATARS[id];
              return (
                <label key={id} className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border border-beige p-2 text-center text-sm text-ink has-checked:border-sage-deep has-checked:bg-linen">
                  <svg viewBox="-50 -114 100 122" className="h-24 w-full" aria-hidden="true">
                    <AvatarArt at={{ x: 0, y: 0 }} animal={look.animal} fur={look.fur} coat={look.coat} />
                  </svg>
                  <span className="flex items-center gap-1">
                    <input type="radio" name="welcome-avatar" checked={avatar === id} onChange={() => setAvatar(id)} className="accent-olive-deep" />
                    {look.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {error && <p role="alert" className="mt-2 text-sm">{copy.error}</p>}
        <button type="button" onClick={() => setError(!onDone(avatar))}
          className="mt-5 w-full rounded-full bg-sage-deep px-5 py-3 text-sm text-paper hover:opacity-90">{copy.enter}</button>
      </div>
    </div>
  );
}
