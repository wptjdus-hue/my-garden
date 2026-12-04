"use client";
// 첫 화면의 '정원에 들어가기'. 누르면 그림이 살짝 다가오며 빛 그라데이션이 화면을 덮고,
// 다 덮이면 정원으로 넘어간다. 정원 쪽에서는 같은 빛이 걷히며 장면이 나타난다(.enter-veil).
import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

const DURATION = 1100; // 빛이 화면을 다 덮는 시간(ms). globals.css 의 veil-in 과 같게.

export function EnterGarden({ scene, children }: { scene: ReactNode; children: ReactNode }) {
  const router = useRouter();
  const [entering, setEntering] = useState(false);

  // 버튼을 누르기 전에 정원 화면을 미리 받아 둬, 전환이 끊기지 않게 한다.
  useEffect(() => {
    router.prefetch("/garden");
  }, [router]);

  function enter() {
    if (entering) return;
    setEntering(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => router.push("/garden"), reduce ? 0 : DURATION);
  }

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-paper">
      {/* 전체 화면 정원 그림 */}
      <div className={`absolute inset-0 transition-transform ease-in duration-[1400ms] ${entering ? "scale-110" : "scale-100"}`}>
        {/* 좁은 세로 화면에서는 그림 높이를 화면에 맞추고, 하늘보다 온실·오솔길 쪽이 보이게 옮긴다 */}
        <div className="absolute inset-y-0 left-1/2 w-[166.7dvh] -translate-x-[68%] md:left-0 md:w-full md:translate-x-0">{scene}</div>
      </div>

      {/* 글자가 잘 읽히도록 아래쪽을 종이빛으로 */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper/90 via-paper/10 to-transparent" />

      <div className={`absolute inset-x-0 bottom-0 flex flex-col items-center px-6 pb-[max(4rem,env(safe-area-inset-bottom))] text-center transition-opacity duration-500 ${entering ? "opacity-0" : "opacity-100"}`}>
        {children}
        <button
          type="button"
          onClick={enter}
          disabled={entering}
          className="group mt-8 inline-flex items-center gap-2 rounded-full border border-white/60 bg-olive-deep/90 px-8 py-3.5 font-serif text-base text-paper shadow-[0_18px_40px_-14px_rgba(77,81,51,0.9)] backdrop-blur transition hover:bg-olive-deep"
        >
          정원에 들어가기
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>

      {/* 들어갈 때 화면을 덮는 빛 */}
      {entering && <div aria-hidden="true" className="veil veil-in pointer-events-none absolute inset-0 z-50" />}
    </div>
  );
}
