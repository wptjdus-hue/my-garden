"use client";

import { useGardenDecor } from "@/hooks/useGardenDecor";

import { GardenTransitionLink } from "../GardenTransitionLink";
import { useSoundSetting } from "@/hooks/useSoundSetting";
import { playGardenSound } from "@/lib/garden-sound";
import { useEffect, useState } from "react";
import { useUser } from "@/hooks/useUser";
import { INVITE_COPY, VISIT_COPY as copy } from "@/lib/brand";
import { VISIT_STYLES, type PublicGarden, type VisitStyle } from "@/lib/visit-gardens";
import { listVisits, ownVisit, saveVisit } from "@/lib/visit-store";
import { VisitScene } from "./VisitScene";
import { InvitationShare } from "./InvitationShare";
import { invitationPath } from "@/lib/garden-invite";

const styles = Object.keys(VISIT_STYLES) as VisitStyle[];

export function GardenVisits() {
  const { decor, ready: decorReady } = useGardenDecor();
  const sound = useSoundSetting();
  const { user, chosenName, configured } = useUser();
  const userId = user?.id;
  const [opened, setOpened] = useState<Pick<PublicGarden, "style" | "decor"> | null>(null);
  const [visits, setVisits] = useState<PublicGarden[] | null>(null);
  const [mine, setMine] = useState<PublicGarden | null>(null);
  const [theme, setTheme] = useState<VisitStyle>("watercolor");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([listVisits(), userId ? ownVisit(userId) : null]).then(([publicVisits, own]) => {
      if (!active) return;
      setVisits(publicVisits);
      setMine(own);
      if (own) setTheme(own.style);
    }, () => { if (active) setError(copy.error); });
    return () => { active = false; };
  }, [userId, attempt]);

  async function share(style: VisitStyle | null) {
    if (!userId || busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await saveVisit(userId, style, decor);
      setNotice(style ? copy.published : copy.removed);
      setAttempt((value) => value + 1);
    } catch {
      setError(copy.error);
    } finally {
      setBusy(false);
    }
  }

  function open(visit: Pick<PublicGarden, "style" | "decor"> | null) {
    if (sound.on) playGardenSound("transition");
    setOpened(visit);
  }


  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8 sm:px-6">
      <h1 className="font-serif text-3xl">{copy.title}</h1>
      <p className="mt-2 text-sm text-ink-soft">{copy.intro}</p>
      <GardenTransitionLink className="mt-3 inline-block text-sm text-olive-deep underline" href="/garden">{copy.home}</GardenTransitionLink>
      {opened ? (
        <section className="mt-6">
          <button type="button" onClick={() => open(null)} className="text-sm text-olive-deep underline">{copy.back}</button>
          <VisitScene style={opened.style} name={chosenName ?? undefined} decor={opened.decor} />
        </section>
      ) : (
        <>
          <h2 className="mt-6 font-serif text-xl">{copy.samples}</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {styles.map((style) => (
              <button key={style} type="button" className="paper-card p-4 text-left" onClick={() => open({ style, decor: {} })}>
                <span className="block font-serif text-lg">{VISIT_STYLES[style].title}</span>
                <span className="mt-1 block text-sm text-ink-soft">{VISIT_STYLES[style].note}</span>
              </button>
            ))}
          </div>
          <GardenTransitionLink href={invitationPath("sample-watercolor")} className="mt-4 inline-block text-sm text-olive-deep underline">
            {INVITE_COPY.seeSample}
          </GardenTransitionLink>
          {configured && <section className="mt-7">
            <h2 className="font-serif text-xl">{copy.public}</h2>
            {!visits && !error && <p role="status" className="mt-2 text-sm">{copy.loading}</p>}
            {visits && !visits.length && <p className="mt-2 text-sm">{copy.empty}</p>}
            <div className="mt-3 flex flex-wrap gap-2">
              {visits?.map((visit) => <button key={visit.id} type="button" className="paper-card p-3 text-sm" onClick={() => open(visit)}>{VISIT_STYLES[visit.style].title}</button>)}
            </div>
            {userId && visits && (
              <div className="paper-card mt-4 p-4">
                <h3 className="font-serif text-lg">{copy.share}</h3>
                <p className="mt-2 text-sm text-ink-soft">{copy.privacy}</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <select aria-label={copy.style} value={theme} onChange={(event) => setTheme(event.target.value as VisitStyle)} className="rounded-lg border border-beige bg-paper px-2 py-1 text-sm">
                    {styles.map((style) => <option key={style} value={style}>{VISIT_STYLES[style].title}</option>)}
                  </select>
                  <button type="button" disabled={busy || !decorReady} className="text-sm text-olive-deep underline" onClick={() => share(theme)}>{copy.publish}</button>
                  {mine && <button type="button" disabled={busy} className="text-sm text-olive-deep underline" onClick={() => share(null)}>{copy.remove}</button>}
                </div>
                {mine && <InvitationShare key={mine.id} id={mine.id} />}
                {notice && <p role="status" className="mt-2 text-sm">{notice}</p>}
              </div>
            )}
            {error && <p role="alert" className="mt-2 text-sm">{error} <button type="button" className="underline" onClick={() => { setError(""); setAttempt((value) => value + 1); }}>{copy.retry}</button></p>}
          </section>}
        </>
      )}
    </main>
  );
}
