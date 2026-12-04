"use client";
// 머리띠 오른쪽: 로그인했으면 정원사 이름과 '나가기', 아니면 '로그인'.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/hooks/useUser";
import { signOut } from "@/lib/auth";

export function AccountMenu() {
  const { user, nickname, loading } = useUser();
  const router = useRouter();

  if (loading) return <span className="h-8 w-20 animate-pulse rounded-full bg-linen" aria-hidden="true" />;

  if (!user) {
    return (
      <Link href="/login" className="rounded-full border border-beige px-4 py-1.5 text-sm text-ink-soft transition hover:border-sage hover:text-ink">
        로그인
      </Link>
    );
  }

  async function leave() {
    await signOut();
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="flex items-center gap-2">
      <span className="max-w-20 truncate text-sm text-ink-soft sm:max-w-44" title={nickname ?? undefined}>
        <span className="hidden sm:inline">정원사 </span><b className="font-normal text-olive-deep">{nickname}</b>
      </span>
      <button type="button" onClick={leave} className="rounded-full border border-beige px-3.5 py-1.5 text-sm text-ink-soft transition hover:border-sage hover:text-ink">
        나가기
      </button>
    </div>
  );
}
