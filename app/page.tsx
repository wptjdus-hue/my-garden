import { EnterGarden } from "@/components/EnterGarden";
import { GardenScene } from "@/components/garden/GardenScene";
import { BRAND } from "@/lib/brand";
import { LUSH_GARDEN, SAMPLE_NOW } from "@/lib/sample-garden";

// 첫 화면: 햇살 가득한 신비로운 정원 앞의 문. 누르면 문이 열리고 정원으로 들어간다.
export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <EnterGarden scene={<GardenScene garden={LUSH_GARDEN} now={new Date(SAMPLE_NOW)} season="spring" time="morning" decorative cover lush />}>
        <p className="font-serif text-xs tracking-[0.35em] text-[#fff4d6]/90 sm:text-sm">{BRAND.tagline}</p>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-[0.14em] text-[#fffaf0] drop-shadow-[0_2px_18px_rgba(120,70,60,0.55)] sm:text-6xl">
          {BRAND.name}
        </h1>
        <p className="mt-1 text-xs tracking-[0.5em] text-[#fff4d6]/85 sm:text-sm">{BRAND.nameKo}</p>
      </EnterGarden>
    </main>
  );
}
