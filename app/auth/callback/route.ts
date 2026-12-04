// 가입 확인 메일의 링크를 누르면 오는 곳. 받은 code 를 로그인 세션으로 바꾸고 정원으로 보낸다.
import { NextResponse, type NextRequest } from "next/server";
import { getServerClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/auth-rules";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"));

  const supabase = await getServerClient();
  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(`${origin}${next}`);
  }
  // 링크가 오래됐거나 다른 브라우저에서 열었을 때
  return NextResponse.redirect(`${origin}/login?error=confirm`);
}
