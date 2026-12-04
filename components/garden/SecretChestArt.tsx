import { SECRET_COPY } from "@/lib/brand";

export function SecretChestArt({ onOpen }: { onOpen: () => void }) {
  return (
    <g role="button" tabIndex={0} aria-label={SECRET_COPY.title} className="cursor-pointer"
      transform="translate(251 474)" onClick={onOpen} onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); onOpen(); }
      }}>
      <rect x="-30" y="-34" width="62" height="42" rx="5" fill="transparent" />
      <ellipse cy="3" rx="27" ry="5" fill="#536653" opacity="0.35" />
      <path d="M-24-11v13h48v-13Q22-28 0-28T-24-11Z" fill="#987859" stroke="#655348" strokeWidth="1.6" />
      <path d="M-24-11h48M-15-24v26m30-26v26" stroke="#C2AB7C" strokeWidth="3" fill="none" />
      <rect x="-4" y="-15" width="8" height="10" rx="2" fill="#E1C38A" stroke="#74644E" />
      <circle cy="-11" r="1.15" fill="#74644E" />
      <circle cx="16" cy="-27" r="2" fill="#FFF2C1" className="g-twinkle" style={{ animationDuration: "4.8s" }} />
    </g>
  );
}
