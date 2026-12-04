import type { Point } from "@/lib/garden-camera";
import type { Animal, ResidentActivity } from "@/lib/garden-host";

interface Props {
  at: Point;
  coat: string;
  fur: string;
  animal: Animal;
  activity?: ResidentActivity;
  facing?: "left" | "right";
  moving?: boolean;
  name?: string;
}

const OUTLINE = "#7A6355";
const LIGHT_FUR = "#FFF3E4";
const EAR_INNER = "#F2B4A8";
const DARK = "#4A3B35";

export function Ears({ animal, fur }: Pick<Props, "animal" | "fur">) {
  switch (animal) {
    case "rabbit":
      return (
        <>
          <ellipse cx="-14" cy="-92" rx="8.5" ry="21" fill={fur} transform="rotate(-9 -14 -92)" />
          <ellipse cx="15" cy="-91" rx="8.5" ry="20" fill={fur} transform="rotate(12 15 -91)" />
          <ellipse cx="-14" cy="-91" rx="4" ry="14" fill={EAR_INNER} stroke="none" transform="rotate(-9 -14 -91)" />
          <ellipse cx="15" cy="-90" rx="4" ry="13" fill={EAR_INNER} stroke="none" transform="rotate(12 15 -90)" />
        </>
      );
    case "bear":
      return (
        <>
          <circle cx="-22" cy="-82" r="11" fill={fur} /><circle cx="22" cy="-82" r="11" fill={fur} />
          <circle cx="-22" cy="-82" r="5.5" fill={EAR_INNER} stroke="none" /><circle cx="22" cy="-82" r="5.5" fill={EAR_INNER} stroke="none" />
        </>
      );
    case "panda":
      return (
        <>
          <circle cx="-22" cy="-82" r="11" fill={DARK} /><circle cx="22" cy="-82" r="11" fill={DARK} />
        </>
      );
    case "cat":
      return (
        <>
          <path d="M-29-70q-5-20-2-27 15 3 23 15Zm58 0q5-20 2-27-15 3-23 15Z" fill={fur} />
          <path d="M-26-76q-2-10 0-14 8 2 12 8Zm52 0q2-10 0-14-8 2-12 8Z" fill={EAR_INNER} stroke="none" />
        </>
      );
    case "fox":
      return (
        <>
          <path d="M-30-68q-6-24-1-32 17 4 25 18Zm60 0q6-24 1-32-17 4-25 18Z" fill={fur} />
          <path d="M-27-76q-3-11-1-17 9 3 13 10Zm54 0q3-11 1-17-9 3-13 10Z" fill={DARK} stroke="none" />
        </>
      );
    case "squirrel":
      return (
        <>
          <path d="M-27-70q-6-17-3-23 13 1 21 12Zm54 0q6-17 3-23-13 1-21 12Z" fill={fur} />
          <path d="M-29-93l-2-8m5 8 1-8m-1 8 5-7M29-93l2-8m-5 8-1-8m1 8-5-7" stroke={OUTLINE} strokeWidth="1" fill="none" />
        </>
      );
  }
}

export function AvatarFace({ animal, fur }: Pick<Props, "animal" | "fur">) {
  const patch = animal === "panda";
  return (
    <g stroke={OUTLINE} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
      <Ears animal={animal} fur={fur} />
      <ellipse cx="0" cy="-58" rx="32" ry="27" fill={fur} />
      <ellipse cx="-12" cy="-71" rx="11" ry="5" fill="#FFFFFF" opacity="0.32" stroke="none" />
      {animal === "fox" && <path d="M-32-54q10 4 18 4 14 6 14 6t14-6q8 0 18-4-4 22-32 26-28-4-32-26Z" fill={LIGHT_FUR} stroke="none" />}
      <ellipse cx="0" cy="-50" rx="14" ry="10" fill={LIGHT_FUR} stroke="none" opacity={animal === "fox" ? 0 : 0.9} />
      {patch && (
        <>
          <ellipse cx="-13" cy="-60" rx="7" ry="9" fill={DARK} stroke="none" transform="rotate(18 -13 -60)" />
          <ellipse cx="13" cy="-60" rx="7" ry="9" fill={DARK} stroke="none" transform="rotate(-18 13 -60)" />
        </>
      )}
      <ellipse cx="-12" cy="-59" rx="2.7" ry="3.8" fill={DARK} stroke="none" />
      <ellipse cx="12" cy="-59" rx="2.7" ry="3.8" fill={DARK} stroke="none" />
      <circle cx="-11" cy="-60.5" r="0.9" fill="#FFFFFF" stroke="none" />
      <circle cx="13" cy="-60.5" r="0.9" fill="#FFFFFF" stroke="none" />
      <ellipse cx="-21" cy="-51" rx="6.5" ry="4" fill="#F5A593" stroke="none" opacity="0.62" />
      <ellipse cx="21" cy="-51" rx="6.5" ry="4" fill="#F5A593" stroke="none" opacity="0.62" />
      <ellipse cx="0" cy="-54" rx="3" ry="2.1" fill={animal === "fox" ? DARK : "#9A6A60"} stroke="none" />
      <path d="M0-52v3m0 0q-3 3-6 0m6 0q3 3 6 0" fill="none" stroke="#9A6A60" strokeWidth="1.1" />
      {animal === "cat" && <path d="M-26-50l-12-2m12 5-12 3m50-6 12-2m-12 5 12 3" fill="none" stroke="#9A8F9E" strokeWidth="0.9" />}
    </g>
  );
}

function ActivityArt({ activity }: { activity?: ResidentActivity }) {
  if (activity === "tea") {
    return (
      <g transform="translate(26 -23)">
        <path d="M-10 3q-1 9 8 9t8-9Z" fill="#FFF0CD" stroke="#8D7462" strokeWidth="1.4" />
        <path d="M6 4q8-4 7 2-1 5-7 4" fill="none" stroke="#8D7462" strokeWidth="1.5" />
        <path className="garden-tea-steam" d="M-4-1q-5-5 0-9m5 9q6-6 2-10" stroke="#FFF6E7" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    );
  }
  if (activity === "watering") {
    return (
      <g className="garden-watering">
        <path d="M15-35q-14-11-15 3-1 8 9 6M20-27l15 2 11-9" fill="none" stroke="#668982" strokeWidth="5" strokeLinecap="round" />
        <path d="M9-36h17v16H9zM37-36l11 3-4 5-8-4Z" fill="#83A39B" stroke="#55766F" strokeWidth="1.8" strokeLinejoin="round" />
        <path className="garden-watering-drops" d="M45-27l5 8m1-10 7 8m-5-11 8 6" stroke="#A2DBE4" strokeWidth="2.8" strokeLinecap="round" />
      </g>
    );
  }
  return null;
}

export function AvatarArt({ at, coat, fur, animal, activity, facing = "right", moving = false, name }: Props) {
  const sitting = activity === "tea" || activity === "watching";
  const height = sitting ? 12 : 0;
  return (
    <g aria-hidden="true" pointerEvents="none" className="garden-avatar-position" style={{ transform: `translate(${at.x}px, ${at.y}px)` }}>
      <ellipse cy="2" rx="26" ry="6" fill="#36483F" opacity="0.28" />
      {activity === "tea" && (
        <g fill="none" stroke="#917056" strokeWidth="3.5" strokeLinecap="round">
          <path d="M-28 0v-48q0-7 9-7h36q10 0 10 8v47m-53-20h51m-47-18h43" />
          <path d="M-30-21h60" stroke="#BA9874" strokeWidth="6" />
        </g>
      )}
      {activity === "watching" && <path d="M-27 2q-5-15 7-18l37-2q15 3 12 20Z" fill="#899386" stroke="#68736E" strokeWidth="1.5" />}
      <g transform={`translate(0 ${height}) ${facing === "left" ? "scale(-1 1)" : ""}`}>
        <g className={moving ? "garden-avatar-step" : activity === "watching" ? "garden-watch" : undefined}>
          {animal === "squirrel" && <path className="garden-tail" d="M-14-12q-40 2-38-28 1-20 15-22 20-2 17 14-2 9-12 8 6 14 18 14Z" fill={fur} stroke={OUTLINE} strokeWidth="1" />}
          {animal === "fox" && <path className="garden-tail" d="M-14-10q-38 4-36-18 1-14 14-14 14 0 22 18Z" fill={fur} stroke={OUTLINE} strokeWidth="1" />}
          {animal === "fox" && <path d="M-47-35q-3 10 6 16-14 0-13-12Z" fill={LIGHT_FUR} stroke="none" />}
          {animal === "cat" && <path className="garden-tail" d="M-16-14q-26 4-28-12-1-9 9-11" fill="none" stroke={fur} strokeWidth="9" strokeLinecap="round" />}
          {animal === "rabbit" && <circle cx="-23" cy="-12" r="7" fill="#FFFFFF" stroke={OUTLINE} strokeWidth="1" />}
          <g stroke={OUTLINE} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            <ellipse className="garden-avatar-foot-left" cx="-11" cy={sitting ? -14 : -4} rx="9" ry="5.5" fill={animal === "panda" ? DARK : fur} />
            <ellipse className="garden-avatar-foot-right" cx="12" cy={sitting ? -14 : -4} rx="9" ry="5.5" fill={animal === "panda" ? DARK : fur} />
            <ellipse cx="0" cy="-23" rx="25" ry="24" fill={fur} />
            <ellipse cx="0" cy="-20" rx="15" ry="17" fill={LIGHT_FUR} stroke="none" opacity="0.9" />
            <ellipse cx="-25" cy="-26" rx="7" ry="11" fill={animal === "panda" ? DARK : fur} transform="rotate(14 -25 -26)" />
            <ellipse cx="25" cy="-26" rx="7" ry="11" fill={animal === "panda" ? DARK : fur} transform="rotate(-14 25 -26)" />
            <path d="M-17-40q17 9 34 0l-2 8q-15 6-30 0Z" fill={coat} />
            <AvatarFace animal={animal} fur={fur} />
          </g>
          <ActivityArt activity={activity} />
        </g>
      </g>
      {name && <text x="0" y={animal === "rabbit" ? "-114" : "-103"} textAnchor="middle" fontSize="16" fontWeight="600"
        stroke="#FBF8F1" strokeWidth="4" paintOrder="stroke" fill="#3A392D">{name}</text>}
    </g>
  );
}
