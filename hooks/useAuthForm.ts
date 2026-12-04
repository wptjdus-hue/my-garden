"use client";
// 로그인·가입 폼의 상태: 어떤 탭인지, 칸 값, 칸별 오류, 보내는 중/메일 보냄/오류.
import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signIn, signUp } from "@/lib/auth";
import { validateAuth, type AuthInput, type AuthMode } from "@/lib/auth-rules";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; email: string } | { kind: "error"; message: string };

export function useAuthForm(next: string) {
  const router = useRouter();
  const [mode, setModeState] = useState<AuthMode>("signin");
  const [values, setValues] = useState<AuthInput>({ email: "", password: "", nickname: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof AuthInput, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function setMode(m: AuthMode) {
    setModeState(m);
    setErrors({});
    setStatus({ kind: "idle" });
  }

  function setField(name: keyof AuthInput, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: undefined }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const found = validateAuth(mode, values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus({ kind: "sending" });
    const result = mode === "signin" ? await signIn(values) : await signUp(values);
    if (!result.ok) return setStatus({ kind: "error", message: result.message });
    if (result.needsConfirm) return setStatus({ kind: "sent", email: values.email.trim() });
    router.replace(next);
    router.refresh();
  }

  return { mode, setMode, values, setField, errors, status, submit };
}
