import type { Metadata } from "next";
import { AppShell } from "@/components/AppShell";
import { GardenView } from "@/components/garden/GardenView";
import { SAMPLE_GARDEN } from "@/lib/sample-garden";

export const metadata: Metadata = { title: "나의 정원" };

// 1단계: 예시 정원. 로그인(2단계) 뒤에는 내 정원을 불러온다.
export default function GardenPage() {
  return (
    <AppShell active="garden">
      <GardenView garden={SAMPLE_GARDEN} />
    </AppShell>
  );
}
