"use client";
// 가입·로그인·로그아웃. 화면은 이 함수들만 부르고 Supabase 를 직접 만지지 않는다.
import { getBrowserClient } from "./supabase/client";
import { authErrorMessage, type AuthInput } from "./auth-rules";

export type AuthResult = { ok: true; needsConfirm?: boolean } | { ok: false; message: string };

const NOT_READY: AuthResult = { ok: false, message: "아직 정원 서버가 연결되지 않았어요." };

export async function signIn({ email, password }: AuthInput): Promise<AuthResult> {
  const sb = getBrowserClient();
  if (!sb) return NOT_READY;
  try {
    const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password });
    return error ? { ok: false, message: authErrorMessage(error) } : { ok: true };
  } catch (e) {
    return { ok: false, message: authErrorMessage(e as Error) };
  }
}

export async function signUp({ email, password, nickname }: AuthInput): Promise<AuthResult> {
  const sb = getBrowserClient();
  if (!sb) return NOT_READY;
  try {
    const { data, error } = await sb.auth.signUp({
      email: email.trim(),
      password,
      options: {
        data: { nickname: nickname?.trim() },
        // 확인 메일의 링크를 누르면 여기로 돌아와 로그인이 마무리된다.
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) return { ok: false, message: authErrorMessage(error) };
    // 이메일 확인이 켜져 있으면 세션 없이 돌아온다 → 메일함 확인 안내
    return { ok: true, needsConfirm: !data.session };
  } catch (e) {
    return { ok: false, message: authErrorMessage(e as Error) };
  }
}

export async function signOut(): Promise<void> {
  await getBrowserClient()?.auth.signOut();
}
