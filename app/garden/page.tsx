import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { JournalGarden } from "@/components/garden/JournalGarden";
import { SAMPLE_GARDEN } from "@/lib/sample-garden";

export const metadata: Metadata = { title: "나의 정원" };

// 1단계: 예시 정원. 로그인(2단계) 뒤에는 내 정원을 불러온다.
export default function GardenPage() {
  return (
    <AppShell active="garden">
      <JournalGarden sample={SAMPLE_GARDEN} />
      {/* 첫 화면에서 덮은 빛이 걷히며 정원이 나타난다 */}
      <div aria-hidden="true" className="veil veil-out pointer-events-none fixed inset-0 z-50" />
    </AppShell>
  );
}
