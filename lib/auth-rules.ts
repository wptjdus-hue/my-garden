// 가입·로그인 입력 검사와 오류 문구. Supabase 없이 테스트할 수 있게 순수 함수로 둔다.

export type AuthMode = "signin" | "signup";

export interface AuthInput {
  email: string;
  password: string;
  nickname?: string;
}

export const PASSWORD_MIN = 8;
export const NICKNAME_MAX = 12;

export function chosenGardenerName(value: unknown): string | null {
  return typeof value === "string" ? value.trim() || null : null;
}

// 칸별 오류. 문제없으면 빈 객체.
export function validateAuth(mode: AuthMode, input: AuthInput): Partial<Record<keyof AuthInput, string>> {
  const errors: Partial<Record<keyof AuthInput, string>> = {};
  const email = input.email.trim();
  if (!email) errors.email = "이메일을 적어 주세요.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "이메일 모양이 맞지 않아요.";

  if (!input.password) errors.password = "비밀번호를 적어 주세요.";
  else if (mode === "signup" && input.password.length < PASSWORD_MIN)
    errors.password = `비밀번호는 ${PASSWORD_MIN}자 이상이에요.`;

  if (mode === "signup") {
    const nick = (input.nickname ?? "").trim();
    if (!nick) errors.nickname = "정원사 이름을 지어 주세요.";
    else if (nick.length > NICKNAME_MAX) errors.nickname = `${NICKNAME_MAX}자까지 쓸 수 있어요.`;
  }
  return errors;
}

// Supabase 오류를 부드러운 한국어로. 모르는 오류는 일반 문구로 (영문 원문을 그대로 보이지 않기 위해).
export function authErrorMessage(err: { message?: string; code?: string } | null | undefined): string {
  const code = err?.code ?? "";
  const msg = (err?.message ?? "").toLowerCase();
  if (code === "invalid_credentials" || msg.includes("invalid login credentials"))
    return "이메일이나 비밀번호가 맞지 않아요.";
  if (code === "email_not_confirmed" || msg.includes("email not confirmed"))
    return "메일함의 확인 링크를 먼저 눌러 주세요.";
  if (code === "user_already_exists" || msg.includes("already registered"))
    return "이미 가입한 이메일이에요. 로그인해 주세요.";
  if (code === "weak_password" || msg.includes("password should be"))
    return "조금 더 길고 복잡한 비밀번호를 써 주세요.";
  if (code === "over_email_send_rate_limit" || code === "over_request_rate_limit" || msg.includes("rate limit"))
    return "잠시 뒤에 다시 시도해 주세요.";
  if (msg.includes("failed to fetch") || msg.includes("network"))
    return "서버에 닿지 않아요. 인터넷 연결을 확인해 주세요.";
  return "잠시 문제가 생겼어요. 다시 시도해 주세요.";
}

// 로그인 뒤 돌아갈 주소. 다른 사이트로 튕겨 보내는 공격을 막기 위해 우리 사이트 안 경로만 허락한다.
export function safeNext(next: string | null | undefined, fallback = "/garden"): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  return next;
}
