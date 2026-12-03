"use client";
// 지금 시각(분 단위). 서버에서 그릴 때는 null 이라, 화면은 기준 시각으로 먼저 그리고 브라우저에서 맞춘다.
// (서버와 브라우저 그림이 달라 생기는 hydration 오류를 막기 위해)
import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, MINUTE);
  return () => clearInterval(id);
}

const getSnapshot = () => Math.floor(Date.now() / MINUTE) * MINUTE;
const getServerSnapshot = () => null;

export function useGardenClock(): Date | null {
  const ms = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return ms === null ? null : new Date(ms);
}
