"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cameraAt, WIDE, zoomCamera, ZOOM, type Camera, type Point } from "@/lib/garden-camera";
import type { Garden, Season, TimeOfDay } from "@/lib/garden";
import { SCENE } from "@/lib/layout";
import { DECOR_COPY, HOST_COPY, SECRET_COPY, WALK_COPY as copy } from "@/lib/brand";
import { useAvatarChoice } from "@/hooks/useAvatarChoice";
import { AvatarPicker } from "./AvatarPicker";
import { useGardenDecor } from "@/hooks/useGardenDecor";
import { useSoundSetting } from "@/hooks/useSoundSetting";
import { DECOR_PLOTS, decorGround, type DecorKind, type GardenDecor } from "@/lib/garden-decor";
import { avatarCamera, avatarStart, hostSpot, stepAvatar, walkingRoute, walkLayout, walkToward, type AvatarPosition } from "@/lib/garden-avatar";
import { hostReply, type GardenHost } from "@/lib/garden-host";
import { HostConversation, type Turn } from "./HostConversation";
import { SpeechBubble } from "./SpeechBubble";
import type { SceneryKind } from "./Scenery";
import { playGardenSound } from "@/lib/garden-sound";
import { DecorControls } from "./DecorControls";
import { FountainSurface } from "./FountainSurface";
import { gardenViewSpot } from "@/lib/view-spots";
import { nextLook } from "@/lib/fountain-look";
import { GardenScene, type Pick } from "./GardenScene";

interface Props {
  garden: Garden;
  now: Date;
  season: Season;
  time: TimeOfDay;
  painted?: boolean;
  lush?: boolean;
  open?: boolean;
  scenery?: SceneryKind;
  watering?: { id: string; n: number };
  selected?: Pick | null;
  onSelect?: (pick: Pick) => void;
  onSecret?: () => void;
  birds?: boolean;
  canDecorate?: boolean;
  host?: GardenHost;
  sharedDecor?: GardenDecor;
  avatarName?: string;
}

const control = "rounded-full border border-beige bg-paper px-3 py-1.5 text-sm text-olive-deep disabled:opacity-50";

export function GardenWalk({ onSelect, onSecret, canDecorate = false, host, sharedDecor, ...scene }: Props) {
  const painted = Boolean(scene.painted);
  const layout = walkLayout(scene.scenery, painted, scene.open || scene.lush);
  const viewSpot = gardenViewSpot(scene);
  const [avatar, setAvatar] = useState<AvatarPosition | null>(() => avatarStart(painted));
  // 처음에는 정원 전체를 보여 준다. 내 캐릭터는 처음부터 정원에 서 있고, 놀러 간 정원은 친구의 말풍선을 누르면 다가간다.
  const [camera, setCamera] = useState<Camera>(WIDE);
  const [moving, setMoving] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [viewingWater, setViewingWater] = useState(false);
  const [waterLook, setWaterLook] = useState(0);
  const [destination, setDestination] = useState<Point | null>(null);
  const travelTimer = useRef<number | undefined>(undefined);
  const [placing, setPlacing] = useState<DecorKind | null>(null);
  const [decorStatus, setDecorStatus] = useState("");
  const viewport = useRef<HTMLDivElement>(null);
  const sceneLayer = useRef<HTMLDivElement>(null);
  const avatarLook = useAvatarChoice();
  const decoration = useGardenDecor();
  const sound = useSoundSetting();
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ id: number; client: Point; camera: Camera; moved: boolean } | null>(null);
  const suppressClick = useRef(false);

  useEffect(() => {
    if (!moving) return;
    const timer = window.setTimeout(() => setMoving(false), 190);
    return () => window.clearTimeout(timer);
  }, [avatar, moving]);

  useEffect(() => () => window.clearTimeout(travelTimer.current), []);

  function stopTravel() {
    window.clearTimeout(travelTimer.current);
    setDestination(null);
  }

  function walkTo(tap: Point) {
    const start = avatar ?? avatarStart(painted);
    const route = walkingRoute(start, tap, painted, layout);
    const end = route.at(-1);
    if (!end) return;
    stopTravel();
    if (!avatar) {
      setAvatar(start);
      setCamera(avatarCamera(start));
    }
    setDestination(end);
    let current = start;

    function step() {
      const target = route[0];
      if (!target) {
        setDestination(null);
        return;
      }
      current = walkToward(current, target, 10);
      const next = current;
      if (next.x === target.x && next.y === target.y) route.shift();
      setAvatar(next);
      setMoving(true);
      setCamera((view) => avatarCamera(next, view.zoom));
      travelTimer.current = window.setTimeout(step, 55);
    }
    step();
  }

  function talk() {
    if (!host) return;
    if (sound.on) playGardenSound("transition");
    stopTravel();
    setCamera(avatarCamera(hostSpot(painted, host.activity), 2));
    setSpeaking(true);
  }

  function say(text: string) {
    if (!host) return;
    setTurns((current) => [...current, { message: text, reply: hostReply(host, text) }]);
  }

  function zoom(direction: 1 | -1) {
    setCamera((current) => zoomCamera(current, direction));
  }

  function pick(item: Pick, point: Point) {
    stopTravel();
    if (sound.on) playGardenSound(item.kind === "plant" ? "flower" : item.kind);
    onSelect?.(item);
    setCamera(cameraAt(point.x / SCENE.width, point.y / SCENE.height, item.kind === "tree" ? 2.15 : 2.8));
  }

  function lookAtWater() {
    if (sound.on) playGardenSound("water");
    stopTravel();
    setWaterLook((previous) => nextLook(previous, Math.random()));
    setViewingWater(true);
  }

  function startWalk() {
    if (sound.on) playGardenSound("transition");
    stopTravel();
    if (avatar) {
      setAvatar(null);
      setMoving(false);
      setCamera(WIDE);
      return;
    }
    const position = avatarStart(painted);
    setAvatar(position);
    setCamera(avatarCamera(position));
    viewport.current?.focus({ preventScroll: true });
  }

  function place(point: Point) {
    if (!placing) return;
    const position = { x: Math.round(point.x), y: Math.round(point.y) };
    if (!decorGround(position)) {
      setDecorStatus(DECOR_COPY.ground);
      return;
    }
    if (!decoration.save({ ...decoration.decor, [placing]: position })) {
      setDecorStatus(DECOR_COPY.failed);
      return;
    }
    if (sound.on) playGardenSound("place");
    setDecorStatus(DECOR_COPY.saved);
    setPlacing(null);
    setAvatar((current) => current ?? avatarStart(painted));
  }

  function remove(kind: DecorKind) {
    const next = { ...decoration.decor };
    delete next[kind];
    setDecorStatus(decoration.save(next) ? DECOR_COPY.saved : DECOR_COPY.failed);
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current) return;
    suppressClick.current = false;
    if (camera.zoom === 1) return;
    drag.current = { id: event.pointerId, client: { x: event.clientX, y: event.clientY }, camera, moved: false };
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.client.x;
    const dy = event.clientY - start.client.y;
    if (!start.moved && Math.hypot(dx, dy) < 7) return;
    if (!start.moved) {
      stopTravel();
      event.currentTarget.setPointerCapture(event.pointerId);
      start.moved = true;
      suppressClick.current = true;
      setDragging(true);
    }
    const { width, height } = event.currentTarget.getBoundingClientRect();
    setCamera(cameraAt(start.camera.x - dx / width / start.camera.zoom, start.camera.y - dy / height / start.camera.zoom, start.camera.zoom));
  }

  function end(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return;
    drag.current = null;
    setDragging(false);
  }

  function nudge(dx: number, dy: number) {
    stopTravel();
    if (avatar) {
      const next = stepAvatar(avatar, { x: dx, y: dy }, painted, layout);
      if (next === avatar) return;
      setAvatar(next);
      setMoving(true);
      setCamera(avatarCamera(next, camera.zoom));
      return;
    }
    setCamera((current) => {
      const scale = Math.max(1.8, current.zoom);
      return cameraAt(current.x + dx / scale * 0.3, current.y + dy / scale * 0.3, scale);
    });
  }

  function walkKeys(event: KeyboardEvent<HTMLDivElement>) {
    const directions: Record<string, Point> = {
      ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
      ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 },
      ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
      ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
    };
    if (event.target !== event.currentTarget) return;
    const step = directions[event.key] ?? directions[event.key.toLowerCase()];
    if (!step) return;
    event.preventDefault();
    nudge(step.x, step.y);
  }

  return (
    <div>
      <div
        ref={viewport}
        tabIndex={0}
        role="group"
        aria-label={copy.stage}
        aria-describedby="garden-walk-hint"
        onKeyDown={walkKeys}
        className={`relative isolate aspect-[5/3] select-none overflow-clip rounded-[28px] border border-beige bg-sage ${placing ? "cursor-crosshair" : ""} ${camera.zoom > 1 ? "touch-none cursor-grab active:cursor-grabbing" : "touch-pan-y"}`}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
        onPointerLeave={(event) => { if (!drag.current?.moved) end(event); }}
        onClickCapture={(event) => {
          if (suppressClick.current && event.detail !== 0) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
            return;
          }
          if (!sceneLayer.current || event.detail === 0) return;
          const bounds = sceneLayer.current.getBoundingClientRect();
          const point = {
            x: (event.clientX - bounds.left) / bounds.width * SCENE.width,
            y: (event.clientY - bounds.top) / bounds.height * SCENE.height,
          };
          if (placing) {
            place(point);
          } else if (event.target instanceof Element && !event.target.closest('[role="button"], button, a')) {
            walkTo(point);
          }
        }}
      >
        <div
          ref={sceneLayer}
          className={`absolute inset-0 origin-top-left ${dragging ? "" : "transition-transform ease-out motion-reduce:transition-none"} ${moving ? "duration-150" : "duration-700"}`}
          style={{ transform: `translate(${(0.5 - camera.x * camera.zoom) * 100}%, ${(0.5 - camera.y * camera.zoom) * 100}%) scale(${camera.zoom})` }}
        >
          <GardenScene {...scene} onSelect={pick} onSecret={onSecret && (() => { stopTravel(); onSecret(); })} destination={destination} avatarChoice={avatarLook.choice}
            placing={Boolean(placing)} avatar={avatar} moving={moving} host={host} onHost={host && talk} decor={canDecorate ? decoration.decor : sharedDecor} />
          {host && (() => {
            const lastTurn = turns.at(-1);
            const spot = hostSpot(painted, host.activity);
            const hostText = speaking && lastTurn ? lastTurn.reply : host.hello;
            const youSaid = speaking && lastTurn && avatar ? lastTurn.message : null;
            return (
              <>
                <SpeechBubble at={spot} zoom={camera.zoom} lift={youSaid ? 52 : 0} name={host.name} text={hostText}
                  onClick={speaking ? undefined : talk} label={`${host.name} · ${HOST_COPY.talk}`} />
                {youSaid && avatar && <SpeechBubble at={avatar} zoom={camera.zoom} side="left" name={copy.you} text={youSaid} mine />}
              </>
            );
          })()}
        </div>
      </div>
      {host && <HostConversation host={host} open={speaking} turns={turns} onSend={say} onToggle={() => speaking ? setSpeaking(false) : talk()} />}
      <div className="mt-2 flex flex-wrap items-center gap-2" role="group" aria-label={copy.controls}>
        <button type="button" className={control} onClick={startWalk}>{avatar ? copy.walkEnd : copy.walk}</button>
        <div role="group" aria-label={copy.zoom} className="flex items-center gap-1 rounded-full border border-beige bg-paper px-1">
          <button type="button" className="rounded-full px-2 py-1.5 text-sm text-olive-deep disabled:opacity-50"
            onClick={() => zoom(-1)} disabled={camera.zoom <= ZOOM.min}><span aria-hidden="true">&minus; </span>{copy.farther}</button>
          <output aria-label={copy.zoom} className="min-w-10 text-center text-xs text-ink-soft" aria-live="off">{Math.round(camera.zoom * 100)}%</output>
          <button type="button" className="rounded-full px-2 py-1.5 text-sm text-olive-deep disabled:opacity-50"
            onClick={() => zoom(1)} disabled={camera.zoom >= ZOOM.max}><span aria-hidden="true">+ </span>{copy.closer}</button>
        </div>
        <button type="button" className={control} onClick={() => { stopTravel(); setCamera(WIDE); }} disabled={camera.zoom === 1}>{copy.whole}</button>
        {([[-1, 0, "←", copy.left], [1, 0, "→", copy.right], [0, -1, "↑", copy.up], [0, 1, "↓", copy.down]] as const).map(([dx, dy, arrow, label]) => (
          <button key={label} type="button" className={control} aria-label={label} onClick={() => nudge(dx, dy)}>{arrow}</button>
        ))}
        <button type="button" className={control} onClick={lookAtWater}>{viewSpot.label}</button>
        <button type="button" className={control} aria-pressed={!sound.on} onClick={sound.toggle}>{sound.on ? copy.soundOff : copy.soundOn}</button>
      </div>
      <p id="garden-walk-hint" className="mt-2 text-xs text-ink-soft">{avatar ? copy.walkHint : copy.hint}</p>
      {onSecret && <p className="mt-2 text-xs text-ink-soft">{SECRET_COPY.hint}</p>}
      {avatarLook.ready && <AvatarPicker choice={avatarLook.choice} onChoose={avatarLook.choose} />}
      {canDecorate && decoration.ready && (
        <DecorControls decor={decoration.decor} placing={placing} status={decorStatus} onRemove={remove}
          onChoose={(kind) => {
            setPlacing(kind);
            setDecorStatus(kind ? DECOR_COPY.choose : "");
            if (kind) { stopTravel(); setAvatar(null); setMoving(false); setCamera(WIDE); }
          }} />
      )}
      {placing && (
        <div className="mt-2 flex flex-wrap gap-2">
          {DECOR_PLOTS.map((plot, index) => (
            <button key={plot.x} type="button" className={control}
              onClick={() => place({ x: plot.x + plot.width / 2, y: plot.y + plot.height / 2 })}>{DECOR_COPY.plot[index]}</button>
          ))}
        </div>
      )}
      {viewingWater && <FountainSurface choice={avatarLook.choice} time={scene.time} look={waterLook} spot={viewSpot} onClose={() => setViewingWater(false)} />}
    </div>
  );
}
