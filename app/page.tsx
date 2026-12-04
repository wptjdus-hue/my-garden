import { EnterGarden } from "@/components/EnterGarden";
import { GardenScene } from "@/components/garden/GardenScene";
import { BRAND } from "@/lib/brand";
import { SAMPLE_GARDEN, SAMPLE_NOW } from "@/lib/sample-garden";

// 첫 화면: 화면 가득 정원 한 장과 '정원에 들어가기' 버튼만. 나머지 장면은 정원 안에서 열린다.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <EnterGarden
        scene={<GardenScene garden={SAMPLE_GARDEN} now={new Date(SAMPLE_NOW)} season="spring" time="morning" decorative cover />}
      >
        <p className="font-serif text-xs tracking-[0.35em] text-olive-deep/80 sm:text-sm">{BRAND.tagline}</p>
        <h1 className="mt-3 font-serif text-5xl font-bold tracking-[0.12em] text-olive-deep drop-shadow-[0_2px_12px_rgba(251,248,241,0.9)] sm:text-6xl">
          {BRAND.name}
        </h1>
        <p className="mt-2 text-sm tracking-[0.5em] text-ink-soft">{BRAND.nameKo}</p>
      </EnterGarden>
    </main>
  );
}
