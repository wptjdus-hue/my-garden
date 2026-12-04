"use client";
// 첫 화면에서 문을 열고 짧게 빛을 덮어 정원으로 이동한다.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { GateDoor, GateWall } from "./GardenGate";
import { GATE_ENTRY_MS, playGateSound } from "@/lib/gate-sound";
import { useSoundSetting } from "@/hooks/useSoundSetting";

// 시간표(ms): 문 열기 → 빛 덮기 → 넘어가기
const VEIL_START_MS = 1500;
// 문과 벽은 화면 너비·높이 중 큰 쪽을 한 변으로 하는 정사각형 위에 그린다(위쪽 맞춤).
const SQUARE = "max(112vw, 112dvh)";

export function EnterGarden({ scene, children }: { scene: ReactNode; children: ReactNode }) {
  const router = useRouter();
  const [phase, setPhase] = useState<"closed" | "opening" | "veil">("closed");
  const sound = useSoundSetting();
  const timers = useRef<number[]>([]);

  // 문을 열기 전에 정원 화면을 미리 받아 둬, 넘어갈 때 끊기지 않게 한다.
  useEffect(() => {
    router.prefetch("/garden");
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, [router]);

  function open() {
    if (phase !== "closed") return;
    if (sound.on) playGateSound(); // 누른 그 순간에 불러야 브라우저가 소리를 허락한다
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push("/garden");
      return;
    }
    setPhase("opening");
    timers.current.push(
      window.setTimeout(() => setPhase("veil"), VEIL_START_MS),
      window.setTimeout(() => router.push("/garden"), GATE_ENTRY_MS),
    );
  }

  const isOpen = phase !== "closed";
  const door = "absolute top-0 h-full w-1/2 transition-transform duration-[1800ms] ease-[cubic-bezier(0.65,0,0.25,1)] [backface-visibility:visible]";

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-sage-deep">
      <div className="absolute inset-0">
        <div className="absolute inset-0 origin-[50%_70%] scale-[1.45]">{scene}</div>
        {/* 글자가 읽히도록 하늘 위쪽만 살짝 짙게 */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#2c4a63]/30 via-transparent to-[#2f3a2c]/25" />

        {/* 아치·생울타리·철문 */}
        <div className="absolute left-1/2 -translate-x-1/2"
          style={{ top: `max(calc(100dvh - ${SQUARE}), clamp(-20rem, 59dvh - max(73vw, 73dvh), -3rem))`, width: SQUARE, height: SQUARE }}>
          <GateWall open={isOpen} />
          <div className="absolute" style={{ left: "33%", top: "26%", width: "34%", height: "74%", perspective: "1000px" }}>
            <div className={`${door} left-0 origin-left`} style={{ transform: isOpen ? "rotateY(-105deg)" : "rotateY(0deg)" }}>
              <GateDoor side="left" />
            </div>
            <div className={`${door} right-0 origin-right`} style={{ transform: isOpen ? "rotateY(105deg)" : "rotateY(0deg)" }}>
              <GateDoor side="right" />
            </div>
          </div>
        </div>
      </div>

      {/* 화면 전체가 문 여는 단추 */}
      <button type="button" onClick={open} disabled={isOpen} aria-label="정원 문을 열고 들어가기" className="absolute inset-0 z-10 cursor-pointer outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-gold/60" />

      {/* 소리 켜기/끄기 (문 여는 단추보다 위) */}
      <button
        type="button"
        onClick={sound.toggle}
        aria-pressed={sound.on}
        aria-label={sound.on ? "문 소리 끄기" : "문 소리 켜기"}
        className={`absolute right-4 top-[max(1rem,env(safe-area-inset-top))] z-30 grid h-10 w-10 place-items-center rounded-full bg-[#2e3226]/45 text-[#fff4d6] backdrop-blur-sm transition hover:bg-[#2e3226]/65 ${isOpen ? "opacity-0" : "opacity-100"}`}
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
          {sound.on ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="M16 9.5l5 5M21 9.5l-5 5" />}
        </svg>
      </button>

      {/* 이름과 안내 (누르는 데 방해되지 않게 pointer-events-none) */}
      <div className={`pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col items-center px-6 pt-[max(2.5rem,env(safe-area-inset-top))] text-center transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}>
        {children}
      </div>
      <p className={`pointer-events-none absolute inset-x-0 bottom-[max(2.5rem,env(safe-area-inset-bottom))] z-20 text-center transition-opacity duration-300 ${isOpen ? "opacity-0" : "opacity-100"}`}>
        <span className="g-breathe inline-block rounded-full bg-[#2e3226]/60 px-5 py-2 font-serif text-sm tracking-[0.2em] text-[#fff4d6] backdrop-blur-sm">
          문을 눌러 정원으로
        </span>
      </p>

      {/* 마지막에 화면을 덮는 빛 */}
      {phase === "veil" && <div aria-hidden="true" className="veil veil-in pointer-events-none absolute inset-0 z-50" />}
    </div>
  );
}
