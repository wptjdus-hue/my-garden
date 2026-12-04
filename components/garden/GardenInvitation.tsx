"use client";

import { useEffect, useState } from "react";
import { INVITE_COPY as copy } from "@/lib/brand";
import { isPublicInvitation, neighborInvitation, sampleInvitationStyle } from "@/lib/garden-invite";
import { NeighborDoor } from "./NeighborDoor";
import { playGardenSound } from "@/lib/garden-sound";
import { getPublicVisit } from "@/lib/visit-store";
import { VISIT_STYLES, type PublicGarden } from "@/lib/visit-gardens";
import { useSoundSetting } from "@/hooks/useSoundSetting";
import { useUser } from "@/hooks/useUser";
import { GardenTransitionLink } from "../GardenTransitionLink";
import { InvitationShare } from "./InvitationShare";
import { VisitScene } from "./VisitScene";

type Ticket = Pick<PublicGarden, "style" | "decor"> | "loading" | "closed" | "error";

export function GardenInvitation({ id }: { id: string }) {
  const neighbor = neighborInvitation(id);
  const sample = neighbor ? null : sampleInvitationStyle(id);
  const [state, setState] = useState<Ticket>("loading");
  const [arrived, setArrived] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const sound = useSoundSetting();
  const { chosenName } = useUser();

  useEffect(() => {
    if (neighbor || sample || !isPublicInvitation(id)) return;
    let active = true;
    getPublicVisit(id).then(
      (visit) => { if (active) setState(visit ? { style: visit.style, decor: visit.decor } : "closed"); },
      () => { if (active) setState("error"); },
    );
    return () => { active = false; };
  }, [neighbor, sample, id, attempt]);

  const ticket = neighbor ? { style: "watercolor" as const, decor: {} } : sample ? { style: sample, decor: {} } : isPublicInvitation(id) ? state : "closed";
  const style = typeof ticket === "object" ? ticket.style : null;

  return (
    <main className="mx-auto w-full max-w-5xl px-4 pb-28 pt-8 sm:px-6">
      {style && arrived ? (
        neighbor
          ? <VisitScene neighbor={neighbor.id} name={chosenName ?? undefined} />
          : <VisitScene style={style} name={chosenName ?? undefined} decor={typeof ticket === "object" ? ticket.decor : undefined} />
      ) : (
        <section className="paper-card mx-auto max-w-lg p-6 sm:p-8">
          <h1 className="font-serif text-3xl text-ink">{copy.title}</h1>
          {style ? (
            <>
              {neighbor ? (
                <div className="mx-auto mt-4 h-52 w-32"><NeighborDoor id={neighbor.id} wood={neighbor.door.wood} accent={neighbor.door.accent} /></div>
              ) : (
                <p className="mt-3 font-serif text-xl text-olive-deep">{VISIT_STYLES[style].title}</p>
              )}
              <button type="button" className="mt-5 rounded-full bg-olive-deep px-4 py-2 text-sm text-paper"
                onClick={() => { if (sound.on) playGardenSound("transition"); setArrived(true); }}>{copy.enter}</button>
              {(sample || neighbor) && <InvitationShare id={id} />}
            </>
          ) : (
            <>
              <p role={ticket === "error" ? "alert" : "status"} className="mt-3 text-sm text-ink-soft">
                {ticket === "loading" ? copy.loading : ticket === "error" ? copy.error : copy.closed}
              </p>
              {ticket === "error" && <button type="button" className="mt-3 text-sm text-olive-deep underline"
                onClick={() => { setState("loading"); setAttempt((value) => value + 1); }}>{copy.retry}</button>}
            </>
          )}
        </section>
      )}
      <GardenTransitionLink href="/explore" className="mt-4 block text-center text-sm text-olive-deep underline">{copy.back}</GardenTransitionLink>
    </main>
  );
}
