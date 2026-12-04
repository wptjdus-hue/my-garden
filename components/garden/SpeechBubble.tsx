import { SCENE } from "@/lib/layout";
import type { Point } from "@/lib/garden-camera";

interface Props {
  at: Point; // 말하는 캐릭터가 서 있는 자리(정원 그림 좌표)
  zoom: number;
  text: string;
  name: string;
  side?: "center" | "left";
  mine?: boolean;
  lift?: number; // 다른 말풍선과 겹치지 않게 더 올리는 높이(px)
  onClick?: () => void;
  label?: string;
}

// 캐릭터 머리 위에 뜨는 말풍선. 정원이 확대돼도 글자 크기는 그대로 두려고 zoom 만큼 되돌려 줄인다.
export function SpeechBubble({ at, zoom, text, name, side = "center", mine = false, lift = 0, onClick, label }: Props) {
  const body = (
    <>
      <span className="block text-[11px] leading-none text-sage-deep">{name}</span>
      <span className="mt-1 line-clamp-3 break-words font-serif text-[13px] leading-snug">{text}</span>
    </>
  );
  const box = `relative block w-max max-w-[11rem] rounded-2xl border px-3 py-2 text-left text-ink shadow-md sm:max-w-[13rem] ${mine ? "border-sage-deep/40 bg-linen" : "border-beige bg-paper"}`;
  const tail = `absolute -bottom-1.5 h-3 w-3 rotate-45 border-b border-r ${mine ? "border-sage-deep/40 bg-linen" : "border-beige bg-paper"} ${side === "left" ? "right-4" : "left-1/2 -ml-1.5"}`;
  return (
    <div className="absolute z-10" style={{
      left: `${(at.x / SCENE.width) * 100}%`,
      top: `${((at.y - 118) / SCENE.height) * 100}%`,
      transform: `scale(${1 / zoom}) translate(${side === "left" ? "calc(-100% + 22px)" : "-50%"}, calc(-100% - ${lift}px))`,
      transformOrigin: "0 0",
    }}>
      {onClick ? (
        <button type="button" onClick={onClick} aria-label={label} className={`${box} cursor-pointer transition hover:-translate-y-0.5`}>
          {body}
          <span aria-hidden="true" className={tail} />
        </button>
      ) : (
        <p className={box} role="status">
          {body}
          <span aria-hidden="true" className={tail} />
        </p>
      )}
    </div>
  );
}
