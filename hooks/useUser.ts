"use client";
// 지금 로그인한 사람. 로그인·로그아웃이 일어나면 바로 바뀐다.
import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { getBrowserClient } from "@/lib/supabase/client";
import { chosenGardenerName } from "@/lib/auth-rules";
import { supabaseEnv } from "@/lib/supabase/config";

export function useUser() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sb = getBrowserClient();
    if (!sb) {
      // 서버 연결 전: 구독할 것이 없으니 다음 틱에 '불러오기 끝'만 알린다
      const id = setTimeout(() => setLoading(false), 0);
      return () => clearTimeout(id);
    }
    // 처음 상태도 onAuthStateChange 가 INITIAL_SESSION 으로 한 번 알려 준다
    const { data } = sb.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const chosenName = chosenGardenerName(user?.user_metadata?.nickname);
  const nickname = chosenName ?? user?.email?.split("@")[0] ?? null;
  return { user, nickname, chosenName, loading, configured: supabaseEnv() !== null };
}
