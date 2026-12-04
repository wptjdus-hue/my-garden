"use client";

import { useState } from "react";
import { WELCOME_COPY as copy } from "@/lib/brand";
import { AVATARS, type AvatarChoice } from "@/lib/avatar-choices";
import { VISIT_STYLES, type VisitStyle } from "@/lib/visit-gardens";
import { AvatarArt } from "./AvatarArt";

const choices = Object.keys(AVATARS) as AvatarChoice[];

// 처음 들어올 때 함께 걸을 친구를 고르는 창.
const styles = Object.keys(VISIT_STYLES) as VisitStyle[];

export function WelcomeChoice({ initial, initialStyle, onDone }: { initial: AvatarChoice; initialStyle: VisitStyle; onDone: (avatar: AvatarChoice, style: VisitStyle) => boolean }) {
  const [avatar, setAvatar] = useState<AvatarChoice>(initial);
  const [style, setStyle] = useState<VisitStyle>(initialStyle);
  const [error, setError] = useState(false);
  return (
    <div role="dialog" aria-modal="true" aria-labelledby="welcome-title"
      className="fixed inset-0 z-40 grid place-items-center overflow-y-auto bg-[#2e3226]/45 p-4 backdrop-blur-sm">
      <div className="w-full max-w-3xl rounded-3xl border border-beige bg-paper p-6 shadow-xl sm:p-8">
        <h2 id="welcome-title" className="font-serif text-3xl text-ink">{copy.title}</h2>
        <p className="mt-1 text-sm text-ink-soft">{copy.styleHint}</p>
        <fieldset className="mt-4">
          <legend className="text-sm text-ink">{copy.styleTitle}</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {styles.map((id) => (
              <label key={id} className="flex cursor-pointer flex-col gap-1 rounded-2xl border border-beige p-3 text-sm text-ink has-checked:border-sage-deep has-checked:bg-linen">
                <span className="flex items-center gap-2 font-serif">
                  <input type="radio" name="welcome-style" checked={style === id} onChange={() => setStyle(id)} className="accent-olive-deep" />
                  {VISIT_STYLES[id].title}
                </span>
                <span className="text-sm text-ink-soft">{VISIT_STYLES[id].note}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mt-5">
          <legend className="text-sm text-ink">{copy.avatarTitle} <span className="text-xs text-ink-soft">· {copy.avatarHint}</span></legend>
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
            {choices.map((id) => {
              const look = AVATARS[id];
              return (
                <label key={id} className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border border-beige px-1 py-2 text-center text-sm text-ink has-checked:border-sage-deep has-checked:bg-linen">
                  <svg viewBox="-50 -114 100 122" className="h-28 w-full" aria-hidden="true">
                    <AvatarArt at={{ x: 0, y: 0 }} animal={look.animal} fur={look.fur} coat={look.coat} />
                  </svg>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <input type="radio" name="welcome-avatar" checked={avatar === id} onChange={() => setAvatar(id)} className="accent-olive-deep" />
                    {look.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
        {error && <p role="alert" className="mt-2 text-sm">{copy.error}</p>}
        <button type="button" onClick={() => setError(!onDone(avatar, style))}
          className="mt-5 w-full rounded-full bg-sage-deep px-5 py-3 text-sm text-paper hover:opacity-90">{copy.enter}</button>
      </div>
    </div>
  );
}
