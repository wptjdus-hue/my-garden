"use client";
// 로그인 · 가입 카드. 탭 두 개(로그인 / 처음 왔어요)와 이메일 폼.
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId } from "react";
import { useAuthForm } from "@/hooks/useAuthForm";
import { useUser } from "@/hooks/useUser";
import { NICKNAME_MAX, PASSWORD_MIN, safeNext, type AuthInput } from "@/lib/auth-rules";
import { Logo } from "@/components/AppShell";

function Field({ label, name, type, value, error, hint, autoComplete, onChange }: { label: string; name: keyof AuthInput; type: string; value: string; error?: string; hint?: string; autoComplete: string; onChange: (n: keyof AuthInput, v: string) => void }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm text-ink-soft">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        autoComplete={autoComplete}
        onChange={(e) => onChange(name, e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error || hint ? `${id}-msg` : undefined}
        className={`w-full rounded-2xl border bg-paper/90 px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink-faint focus:border-sage-deep focus:ring-4 focus:ring-sage/25 ${error ? "border-blush-deep" : "border-beige"}`}
      />
      {(error || hint) && (
        <p id={`${id}-msg`} className={`mt-1.5 text-xs ${error ? "text-blush-deep" : "text-ink-faint"}`}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function LoginCard() {
  const params = useSearchParams();
  const next = safeNext(params.get("next"));
  const { configured } = useUser();
  const { mode, setMode, values, setField, errors, status, submit } = useAuthForm(next);
  const signup = mode === "signup";
  const sending = status.kind === "sending";

  const tab = (on: boolean) => `flex-1 rounded-full py-2 text-sm transition ${on ? "bg-paper text-olive-deep shadow-sm" : "text-ink-soft hover:text-ink"}`;

  return (
    <div className="paper-card w-full max-w-md p-6 sm:p-8">
      <div className="flex justify-center">
        <Logo />
      </div>
      <h1 className="mt-6 text-center font-serif text-2xl text-ink">{signup ? "나만의 정원을 만들어요" : "다시 오셨군요"}</h1>
      <p className="mt-1.5 text-center text-sm text-ink-soft">{signup ? "정원사 이름과 이메일만 있으면 돼요." : "정원이 그 자리에서 기다리고 있어요."}</p>

      {!configured && (
        <p role="status" className="mt-5 rounded-2xl bg-blush/40 px-4 py-3 text-xs leading-5 text-ink-soft">
          아직 정원 서버(Supabase)가 연결되지 않았어요. <code>.env.local</code> 에 주소와 공개 키를 넣으면 가입할 수 있어요.{" "}
          <Link href="/garden" className="underline underline-offset-2">
            예시 정원 둘러보기
          </Link>
        </p>
      )}
      {params.get("error") === "confirm" && (
        <p role="alert" className="mt-5 rounded-2xl bg-blush/40 px-4 py-3 text-xs text-ink-soft">
          확인 링크가 오래됐거나 다른 브라우저에서 열렸어요. 가입한 이메일로 로그인해 보세요.
        </p>
      )}

      <div role="tablist" aria-label="로그인 또는 가입" className="mt-6 flex gap-1 rounded-full bg-linen p-1">
        <button type="button" role="tab" aria-selected={!signup} className={tab(!signup)} onClick={() => setMode("signin")}>
          로그인
        </button>
        <button type="button" role="tab" aria-selected={signup} className={tab(signup)} onClick={() => setMode("signup")}>
          처음 왔어요
        </button>
      </div>

      {status.kind === "sent" ? (
        <div role="status" className="mt-6 rounded-2xl bg-cream px-5 py-6 text-center">
          <p className="font-serif text-lg text-ink">메일함을 확인해 주세요</p>
          <p className="mt-2 text-sm leading-6 text-ink-soft">
            <b className="font-normal text-olive-deep">{status.email}</b> 로 보낸 확인 링크를 누르면 정원 문이 열려요.
          </p>
          <button type="button" onClick={() => setMode("signin")} className="mt-4 text-sm text-sage-deep underline underline-offset-4">
            로그인으로 돌아가기
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
          {signup && <Field label="정원사 이름" name="nickname" type="text" value={values.nickname ?? ""} error={errors.nickname} hint={`${NICKNAME_MAX}자까지`} autoComplete="nickname" onChange={setField} />}
          <Field label="이메일" name="email" type="email" value={values.email} error={errors.email} autoComplete="email" onChange={setField} />
          <Field label="비밀번호" name="password" type="password" value={values.password} error={errors.password} hint={signup ? `${PASSWORD_MIN}자 이상` : undefined} autoComplete={signup ? "new-password" : "current-password"} onChange={setField} />

          {status.kind === "error" && (
            <p role="alert" className="rounded-2xl bg-blush/40 px-4 py-2.5 text-sm text-ink">
              {status.message}
            </p>
          )}

          <button type="submit" disabled={sending || !configured} className="mt-2 rounded-full bg-olive-deep py-3.5 font-serif text-base text-paper shadow-[0_14px_30px_-14px_rgba(77,81,51,0.9)] transition hover:bg-olive disabled:cursor-not-allowed disabled:opacity-60">
            {sending ? "문을 여는 중…" : signup ? "정원 만들기" : "정원으로 들어가기"}
          </button>
        </form>
      )}
    </div>
  );
}
