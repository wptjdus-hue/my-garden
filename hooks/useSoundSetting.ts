"use client";
// 소리 켜기/끄기. 이 브라우저에만 기억한다(localStorage). 저장이 막힌 브라우저에서도 죽지 않게 try 로 감싼다.
import { useSyncExternalStore } from "react";

const KEY = "my-garden:sound";
const EVENT = "my-garden:sound-change";

function read(): boolean {
  try {
    return localStorage.getItem(KEY) !== "off";
  } catch {
    return true;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}

export function useSoundSetting() {
  const on = useSyncExternalStore(subscribe, read, () => true);
  function toggle() {
    try {
      localStorage.setItem(KEY, on ? "off" : "on");
    } catch {
      // 저장이 막힌 브라우저(사생활 보호 창 등)에서는 켜진 채로 남는다
    }
    window.dispatchEvent(new Event(EVENT));
  }
  return { on, toggle };
}
