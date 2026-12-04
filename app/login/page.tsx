import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginCard } from "@/components/auth/LoginCard";
import { GardenScene } from "@/components/garden/GardenScene";
import { SAMPLE_GARDEN, SAMPLE_NOW } from "@/lib/sample-garden";

export const metadata: Metadata = { title: "로그인" };

// 정원 문을 연 뒤 만나는 곳. 뒤로 흐릿한 정원이 보이고 가운데 종이 카드.
export default function LoginPage() {
  return (
    <main className="relative flex min-h-dvh flex-1 items-center justify-center px-4 py-10">
      <div aria-hidden="true" className="fixed inset-0 -z-10 scale-110 blur-[6px]">
        <GardenScene painted garden={SAMPLE_GARDEN} now={new Date(SAMPLE_NOW)} season="spring" time="dusk" decorative cover />
      </div>
      <div aria-hidden="true" className="fixed inset-0 -z-10 bg-paper/35" />
      {/* 주소에서 next 를 읽어서 Suspense 로 감싼다 (불러오는 동안은 빈 카드 자리) */}
      <Suspense fallback={<div className="paper-card h-[520px] w-full max-w-md" />}>
        <LoginCard />
      </Suspense>
      {/* 문에서 이어지는 빛이 걷힌다 */}
      <div aria-hidden="true" className="veil veil-out pointer-events-none fixed inset-0 z-50" />
    </main>
  );
}
