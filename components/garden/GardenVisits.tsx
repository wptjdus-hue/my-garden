"use client";

import { useGardenDecor } from "@/hooks/useGardenDecor";

import { GardenTransitionLink } from "../GardenTransitionLink";
import { useSoundSetting } from "@/hooks/useSoundSetting";
import { playGardenSound } from "@/lib/garden-sound";
import { useEffect, useState } from "react";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { VISIT_COPY as copy } from "@/lib/brand";
import { NEIGHBORS, NEIGHBOR_IDS, type NeighborId } from "@/lib/neighbors";
import { NeighborDoor } from "./NeighborDoor";
import { VISIT_STYLES, type PublicGarden, type VisitStyle } from "@/lib/visit-gardens";
import { listVisits, ownVisit, saveVisit } from "@/lib/visit-store";
import { VisitScene } from "./VisitScene";
import { InvitationShare } from "./InvitationShare";
import { invitationPath, isPublicInvitation } from "@/lib/garden-invite";

const styles = Object.keys(VISIT_STYLES) as VisitStyle[];

export function GardenVisits() {
  const { decor, ready: decorReady } = useGardenDecor();
  const sound = useSoundSetting();
  const { user, chosenName, configured } = useUser();
  const userId = user?.id;
  const router = useRouter();
  const [opened, setOpened] = useState<{ neighbor: NeighborId } | Pick<PublicGarden, "style" | "decor"> | null>(null);
  const [link, setLink] = useState("");
  const [linkError, setLinkError] = useState(false);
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

  function enterInvitation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = link.match(/(?:sample-[a-z]+|[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12})/i)?.[0];
    if (!found || (!found.startsWith("sample-") && !isPublicInvitation(found))) { setLinkError(true); return; }
    setLinkError(false);
    router.push(invitationPath(found));
  }

  function open(visit: { neighbor: NeighborId } | Pick<PublicGarden, "style" | "decor"> | null) {
    if (sound.on) playGardenSound("transition");
    setOpened(visit);
  }


  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8 sm:px-6">
      <h1 className="font-serif text-3xl">{copy.title}</h1>
      <GardenTransitionLink className="mt-3 inline-block text-sm text-olive-deep underline" href="/garden">{copy.home}</GardenTransitionLink>
      {opened ? (
        <section className="mt-6">
          <button type="button" onClick={() => open(null)} className="text-sm text-olive-deep underline">{copy.back}</button>
          {"neighbor" in opened
            ? <VisitScene neighbor={opened.neighbor} name={chosenName ?? undefined} />
            : <VisitScene style={opened.style} name={chosenName ?? undefined} decor={opened.decor} />}
        </section>
      ) : (
        <>
          <ul className="mt-8 flex flex-wrap items-end justify-center gap-6 sm:gap-10">
            {NEIGHBOR_IDS.map((id) => (
              <li key={id}>
                <button type="button" aria-label={`${NEIGHBORS[id].title} · ${copy.door}`} title={NEIGHBORS[id].title} onClick={() => open({ neighbor: id })}
                  className="block h-52 w-32 cursor-pointer transition duration-200 hover:-translate-y-1.5 hover:drop-shadow-lg focus-visible:-translate-y-1.5 sm:h-64 sm:w-40">
                  <NeighborDoor id={id} wood={NEIGHBORS[id].door.wood} accent={NEIGHBORS[id].door.accent} />
                </button>
              </li>
            ))}
          </ul>
          <form onSubmit={enterInvitation} className="paper-card mx-auto mt-10 flex max-w-xl flex-wrap items-end gap-3 p-4">
            <label className="min-w-0 flex-1 text-sm text-ink-soft">
              {copy.invitationInput}
              <input value={link} onChange={(event) => { setLink(event.target.value); setLinkError(false); }} placeholder="…/invite/…"
                className="mt-1 block w-full rounded-lg border border-beige bg-paper p-2 text-ink" />
            </label>
            <button disabled={!link.trim()} className="rounded-full bg-olive-deep px-4 py-2 text-sm text-paper disabled:opacity-50">{copy.invitationEnter}</button>
            {linkError && <p role="alert" className="w-full text-sm">{copy.invitationInvalid}</p>}
          </form>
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
