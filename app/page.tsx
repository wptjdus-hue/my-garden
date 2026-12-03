import Link from "next/link";
import { Logo } from "@/components/AppShell";
import { GardenScene } from "@/components/garden/GardenScene";
import { PlantThumb } from "@/components/garden/PlantArt";
import { BRAND, PRINCIPLES } from "@/lib/brand";
import { SAMPLE_GARDEN, SAMPLE_NOW } from "@/lib/sample-garden";

const METAPHORS = [
  { from: "감정", to: "꽃", body: "그날의 마음을 적으면 한 송이 꽃이 피어나요." },
  { from: "기억", to: "나무", body: "간직하고 싶은 순간은 나무가 되어 자라요." },
  { from: "꿈", to: "씨앗", body: "꿈과 목표는 온실의 씨앗으로 빛나요." },
  { from: "경험", to: "토양", body: "쌓인 기록은 정원을 품는 흙이 됩니다." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />
        <Link href="/garden" className="rounded-full px-4 py-2 text-sm text-ink-soft hover:text-ink">
          정원 보기
        </Link>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        {/* 첫 장면 */}
        <section className="grid items-center gap-10 pt-6 md:pt-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-serif text-sm tracking-[0.25em] text-sage-deep">{BRAND.tagline}</p>
            <h1 className="mt-4 font-serif text-[2.4rem] leading-[1.25] text-ink sm:text-5xl">
              마음이 자라는
              <br />
              나만의 정원
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-7 text-ink-soft">{BRAND.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/garden" className="rounded-full bg-olive-deep px-6 py-3 text-sm text-paper shadow-[0_10px_24px_-10px_rgba(77,81,51,0.8)] transition hover:bg-olive">
                정원에 들어가기
              </Link>
              <span className="text-xs text-ink-faint">가입은 곧 열려요 · 지금은 예시 정원을 둘러볼 수 있어요</span>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-blush/40 via-transparent to-sage/30 blur-2xl" />
            <div className="overflow-hidden rounded-[32px] border border-beige/80 shadow-[0_40px_80px_-40px_rgba(77,81,51,0.55)]">
              <GardenScene garden={SAMPLE_GARDEN} now={new Date(SAMPLE_NOW)} season="spring" time="morning" decorative />
            </div>
          </div>
        </section>

        {/* 은유 */}
        <section className="mt-20">
          <h2 className="font-serif text-2xl text-ink">정원의 문법</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METAPHORS.map((m, i) => (
              <li key={m.from} className="paper-card flex items-start gap-4 p-5">
                <div className="grid h-20 w-14 shrink-0 place-items-end justify-center rounded-2xl bg-cream">
                  <PlantThumb emotion={(["joy", "longing", "flutter", "anxiety"] as const)[i]} stage={([3, 3, 1, 2] as const)[i]} size={44} />
                </div>
                <div>
                  <p className="font-serif text-lg text-ink">
                    {m.from} <span className="text-ink-faint">→</span> {m.to}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-ink-soft">{m.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 철학 */}
        <section className="mt-16 rounded-[32px] bg-gradient-to-br from-linen to-cream px-6 py-10 sm:px-10">
          <h2 className="font-serif text-2xl text-ink">이 정원의 약속</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p) => (
              <li key={p.title}>
                <p className="font-serif text-base text-olive-deep">{p.title}</p>
                <p className="mt-1.5 text-sm leading-6 text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-beige/60 py-8 text-center text-xs text-ink-faint">
        {BRAND.name} · {BRAND.nameKo}
      </footer>
    </div>
  );
}
