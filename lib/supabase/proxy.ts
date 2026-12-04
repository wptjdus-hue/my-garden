// 프록시에서 매 요청마다 로그인 쿠키를 새로 고치고, 지금 누가 로그인했는지 알려 준다.
// (@supabase/ssr 권장 방식: 요청 쿠키를 읽고, 바뀐 쿠키는 응답에 다시 실어 보낸다)
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { supabaseEnv } from "./config";

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });
  const env = supabaseEnv();
  if (!env) return { response, user: null, configured: false };

  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getUser 는 Supabase 서버에 토큰을 확인받는다 (쿠키만 믿지 않기 위해 getSession 대신 사용)
  const { data } = await supabase.auth.getUser();
  return { response, user: data.user, configured: true };
}
