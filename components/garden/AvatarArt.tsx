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

const OUTLINE = "#6E594D";
const LIGHT_FUR = "#F3DCCA";
const EAR_INNER = "#DE9C95";

function Ears({ animal, fur }: Pick<Props, "animal" | "fur">) {
  switch (animal) {
    case "rabbit":
      return (
        <>
          <path d="M-19-69c-12-19-10-37-3-38 8-1 15 20 14 30m18 0c0-18 8-30 14-27 7 3 2 24-4 33" fill={fur} />
          <path d="M-19-81q-7-17-3-19 4 2 8 18m25 0q6-18 10-17 2 5-5 17" fill={EAR_INNER} stroke="none" />
        </>
      );
    case "bear":
      return (
        <>
          <circle cx="-19" cy="-78" r="10" fill={fur} /><circle cx="19" cy="-78" r="10" fill={fur} />
          <circle cx="-19" cy="-78" r="5" fill={EAR_INNER} stroke="none" /><circle cx="19" cy="-78" r="5" fill={EAR_INNER} stroke="none" />
        </>
      );
    case "cat":
    case "squirrel":
      return (
        <>
          <path d="M-23-62q-9-24-7-32 15 4 22 17m18 0q9-14 21-16 2 14-8 32" fill={fur} />
          <path d="M-24-78l-3-10 11 8m34 0 10-8-3 11" fill={EAR_INNER} stroke="none" />
        </>
      );
  }
}

export function AvatarFace({ animal, fur }: Pick<Props, "animal" | "fur">) {
  return (
    <g stroke={OUTLINE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <Ears animal={animal} fur={fur} />
      <path d="M-26-62q0-20 25-22 25 0 27 22 2 16-16 20-30 7-36-13Z" fill={fur} />
      <ellipse cx="2" cy="-50" rx="15" ry="9" fill={LIGHT_FUR} stroke="none" />
      <ellipse cx="-9" cy="-61" rx="2.5" ry="3.6" fill="#443833" stroke="none" />
      <ellipse cx="12" cy="-61" rx="2.5" ry="3.6" fill="#443833" stroke="none" />
      <circle cx="-8" cy="-62" r="0.75" fill="#FFF5E6" stroke="none" />
      <circle cx="13" cy="-62" r="0.75" fill="#FFF5E6" stroke="none" />
      <ellipse cx="-16" cy="-54" rx="5" ry="2.7" fill="#D6958F" stroke="none" opacity="0.8" />
      <ellipse cx="18" cy="-54" rx="5" ry="2.7" fill="#D6958F" stroke="none" opacity="0.8" />
      <path d="M-1-54q4-3 7 0-2 5-4 2Z" fill="#815950" stroke="none" />
      <path d="M2-51q-3 4-6 2m6-2q4 4 7 1" fill="none" stroke="#815950" strokeWidth="1.15" />
      {animal === "rabbit" && <path d="M-7-83q13-6 22 1l-4 6-20-2Z" fill="#D5B77E" />}
      {animal === "cat" && <path d="M-2-83l4 7 7-8m8 27 13-3m-13 6 13 3" fill="none" stroke="#796D86" strokeWidth="1.1" />}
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
          {animal === "squirrel" && <path className="garden-tail" d="M-12-15q-34 4-34-21 0-17 13-20 19-3 16 12-1 8-11 6 6 14 18 13Z" fill={fur} stroke={OUTLINE} strokeWidth="1.5" />}
          {animal === "cat" && <path className="garden-tail" d="M-12-17q-25 6-27-8-1-8 9-9" fill="none" stroke={fur} strokeWidth="8" strokeLinecap="round" />}
          <g stroke={OUTLINE} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
            <ellipse className="garden-avatar-foot-left" cx="-10" cy={sitting ? -14 : -4} rx="8" ry="5" fill={fur} />
            <ellipse className="garden-avatar-foot-right" cx="12" cy={sitting ? -14 : -4} rx="8" ry="5" fill={fur} />
            <path d="M-12-44q-8 3-13 22 5 8 12 0m22-22q11 1 15 18-2 7-10 4" fill={fur} />
            <path d="M-15-42q14-7 29 0l6 26q-18 8-39 0Z" fill={coat} />
            <path d="M-12-41q13 8 24 0l-3 8-18 2Z" fill="#F2DAAF" />
            <circle cx="-2" cy="-24" r="1.5" fill="#F8EACB" stroke="none" />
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
