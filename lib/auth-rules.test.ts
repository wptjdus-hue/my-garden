import { describe, expect, it } from "vitest";
import { authErrorMessage, chosenGardenerName, safeNext, validateAuth } from "./auth-rules";

describe("가입 이름", () => {
  it("저장된 이름의 앞뒤 공백만 없애고, 비어 있거나 잘못된 값은 사용하지 않는다", () => {
    expect(chosenGardenerName("  서연  ")).toBe("서연");
    expect(chosenGardenerName(" ")).toBeNull();
    expect(chosenGardenerName(123)).toBeNull();
  });
});

describe("validateAuth", () => {
  it("로그인: 이메일·비밀번호만 본다", () => {
    expect(validateAuth("signin", { email: "a@b.co", password: "x" })).toEqual({});
    expect(validateAuth("signin", { email: "", password: "" })).toEqual({
      email: "이메일을 적어 주세요.",
      password: "비밀번호를 적어 주세요.",
    });
  });

  it("이메일 모양을 확인한다", () => {
    expect(validateAuth("signin", { email: "abc", password: "x" }).email).toBe("이메일 모양이 맞지 않아요.");
    expect(validateAuth("signin", { email: "  a@b.co  ", password: "x" }).email).toBeUndefined();
  });

  it("가입: 비밀번호 8자 이상, 정원사 이름 필요", () => {
    const e = validateAuth("signup", { email: "a@b.co", password: "1234567", nickname: " " });
    expect(e.password).toBe("비밀번호는 8자 이상이에요.");
    expect(e.nickname).toBe("정원사 이름을 지어 주세요.");
    expect(validateAuth("signup", { email: "a@b.co", password: "12345678", nickname: "서연" })).toEqual({});
  });

  it("정원사 이름은 12자까지", () => {
    expect(validateAuth("signup", { email: "a@b.co", password: "12345678", nickname: "가".repeat(13) }).nickname).toBe(
      "12자까지 쓸 수 있어요.",
    );
  });
});

describe("authErrorMessage", () => {
  it("자주 나는 오류를 한국어로", () => {
    expect(authErrorMessage({ code: "invalid_credentials" })).toBe("이메일이나 비밀번호가 맞지 않아요.");
    expect(authErrorMessage({ message: "Email not confirmed" })).toBe("메일함의 확인 링크를 먼저 눌러 주세요.");
    expect(authErrorMessage({ message: "User already registered" })).toBe("이미 가입한 이메일이에요. 로그인해 주세요.");
    expect(authErrorMessage({ message: "Failed to fetch" })).toBe("서버에 닿지 않아요. 인터넷 연결을 확인해 주세요.");
  });

  it("모르는 오류는 영어 원문 대신 일반 문구", () => {
    expect(authErrorMessage({ message: "Something weird" })).toBe("잠시 문제가 생겼어요. 다시 시도해 주세요.");
    expect(authErrorMessage(null)).toBe("잠시 문제가 생겼어요. 다시 시도해 주세요.");
  });
});

describe("safeNext", () => {
  it("우리 사이트 안 경로만 허락한다", () => {
    expect(safeNext("/garden?x=1")).toBe("/garden?x=1");
    expect(safeNext("https://evil.com")).toBe("/garden");
    expect(safeNext("//evil.com")).toBe("/garden");
    expect(safeNext("/\\evil.com")).toBe("/garden");
    expect(safeNext(null)).toBe("/garden");
  });
});
