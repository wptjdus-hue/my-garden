// Supabase 주소와 공개 키. 아직 .env.local 을 채우지 않았으면 null → 화면은 '연결 전' 상태로 죽지 않고 보인다.
// NEXT_PUBLIC_ 값은 빌드 때 그대로 박히므로 process.env.이름 을 글자 그대로 적어야 한다.
export function supabaseEnv(): { url: string; key: string } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return { url, key };
}
