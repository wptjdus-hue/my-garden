import { GardenTransitionLink } from "./GardenTransitionLink";
// 모든 화면을 감싸는 틀: 위쪽 머리띠(PC) + 아래쪽 탭(모바일).
// 아직 만들지 않은 메뉴는 '곧' 표시로 둔다. 단계마다 하나씩 열린다.
import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND } from "@/lib/brand";
import { AccountMenu } from "./AccountMenu";

type NavKey = "garden" | "record" | "explore" | "library";

const NAV: { key: NavKey; label: string; href: string | null; icon: ReactNode }[] = [
  {
    key: "garden",
    label: "나의 정원",
    href: "/garden",
    icon: <path d="M12 21v-7m0 0c-4 0-6-3-6-6 3 0 6 2 6 6Zm0 0c4 0 6-3 6-6-3 0-6 2-6 6ZM4 21h16" />,
  },
  {
    key: "record",
    label: "마음 심기",
    href: "/record",
    icon: <path d="M12 5v14M5 12h14M12 5c2 0 3 1 3 3" />,
  },
  {
    key: "explore",
    label: "정원 산책",
    href: "/explore",
    icon: <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11Zm0-9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />,
  },
  {
    key: "library",
    label: "마음의 도서관",
    href: null,
    icon: <path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.5 1-3.5 14-3.5-1" />,
  },
];

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label={`${BRAND.name} 처음으로`}>
      <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-sage to-olive text-paper shadow-sm">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 20c0-6 3-10 8-11-1 6-4 10-8 11Zm0 0C11 15 8 12 4 11c0 5 3 8 8 9Z" />
          <circle cx="12" cy="7" r="2.2" opacity="0.85" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-serif text-[15px] font-bold tracking-[0.18em] text-olive-deep">{BRAND.name}</span>
        <span className="mt-1 block text-[10px] tracking-[0.3em] text-ink-faint">{BRAND.nameKo}</span>
      </span>
    </Link>
  );
}

export function AppShell({ active, children }: { active: NavKey; children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-beige/60 bg-paper/75 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav aria-label="주 메뉴" className="hidden items-center gap-1 md:flex">
            {NAV.map((n) =>
              n.href ? (
                <GardenTransitionLink key={n.key} href={n.href} aria-current={active === n.key ? "page" : undefined} className={`rounded-full px-4 py-2 text-sm transition ${active === n.key ? "bg-linen text-olive-deep" : "text-ink-soft hover:text-ink"}`}>
                  {n.label}
                </GardenTransitionLink>
              ) : (
                <span key={n.key} aria-disabled="true" className="flex cursor-default items-center gap-1.5 rounded-full px-4 py-2 text-sm text-ink-faint">
                  {n.label}
                  <span className="rounded-full bg-blush/60 px-1.5 text-[10px] text-blush-deep">곧</span>
                </span>
              ),
            )}
          </nav>
          <AccountMenu />
        </div>
      </header>

      <div className="flex flex-1 flex-col">{children}</div>

      {/* 모바일 아래 탭 */}
      <nav aria-label="주 메뉴" className="fixed inset-x-3 bottom-3 z-30 rounded-3xl border border-beige/80 bg-paper/90 shadow-[0_10px_30px_-10px_rgba(77,81,51,0.35)] backdrop-blur-md md:hidden" style={{ paddingBottom: "env(safe-area-inset-bottom)" }}>
        <ul className="grid grid-cols-4">
          {NAV.map((n) => {
            const on = active === n.key;
            const body = (
              <span className={`flex flex-col items-center gap-1 py-2.5 text-[11px] ${on ? "text-olive-deep" : n.href ? "text-ink-soft" : "text-ink-faint/70"}`}>
                <Icon>{n.icon}</Icon>
                {n.label}
              </span>
            );
            return (
              <li key={n.key}>
                {n.href ? (
                  <GardenTransitionLink href={n.href} aria-current={on ? "page" : undefined}>
                    {body}
                  </GardenTransitionLink>
                ) : (
                  <span aria-disabled="true">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
