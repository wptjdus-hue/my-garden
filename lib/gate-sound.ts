// 정원 문 여는 소리. 소리 파일 없이 Web Audio 로 그 자리에서 만든다.
// 걸쇠 '철컥' → 두 짝의 경첩 '끼이익' → 빛이 쏟아지는 '사아-' 바람과 맑은 종소리.
// 무엇을 언제 낼지(plan)는 순수 함수로 두어 테스트하고, 실제 소리 내기만 브라우저에서 한다.

export type GateSoundKind = "click" | "thud" | "creak" | "air" | "chime";

export interface GateSoundEvent {
  kind: GateSoundKind;
  at: number; // 시작(초)
  dur: number; // 길이(초)
  freq?: number; // 음 높이(Hz)
}

// 도·미·솔·도 (높은 음) — 문이 열리며 빛이 들 때의 종소리
// 문은 1.8초에 걸쳐 천천히 열리고, 화면 전환(빛 덮기)만 짧게 한다.
export const GATE_ENTRY_MS = 1700;

export const CHIME_NOTES = [1046.5, 1318.5, 1568, 2093];

export function gateSoundPlan(): GateSoundEvent[] {
  return [
    { kind: "click", at: 0, dur: 0.07 },
    { kind: "thud", at: 0.02, dur: 0.3, freq: 82 },
    { kind: "creak", at: 0.12, dur: 1.35, freq: 118 }, // 왼쪽 문
    { kind: "creak", at: 0.26, dur: 1.2, freq: 141 }, // 오른쪽 문 (조금 늦게, 조금 높게)
    { kind: "air", at: 0.7, dur: 2.0 },
    ...CHIME_NOTES.map((freq, i) => ({ kind: "chime" as const, at: 0.85 + i * 0.13, dur: 1.5, freq })),
  ];
}

// 아이폰은 무음 스위치가 켜져 있으면 Web Audio 를 꺼 버린다 → 소리 종류를 '재생'으로 (Safari 16.4+)
export function setPlaybackAudioSession(nav: Navigator & { audioSession?: { type: string } } = navigator) {
  try {
    if (nav.audioSession) nav.audioSession.type = "playback";
  } catch {
    // 지원하지 않는 브라우저는 그냥 넘어간다
  }
}

// ── 아래는 브라우저에서만 ──

function noiseBuffer(ctx: AudioContext, seconds: number): AudioBuffer {
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * seconds), ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buf;
}

function envelope(g: GainNode, t: number, peak: number, attack: number, dur: number) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}

function playEvent(ctx: AudioContext, out: AudioNode, e: GateSoundEvent, t0: number) {
  const t = t0 + e.at;
  if (e.kind === "click") {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, e.dur);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2200;
    bp.Q.value = 3;
    const g = ctx.createGain();
    envelope(g, t, 0.5, 0.003, e.dur);
    src.connect(bp).connect(g).connect(out);
    src.start(t);
  } else if (e.kind === "thud") {
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(e.freq ?? 80, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + e.dur);
    const g = ctx.createGain();
    envelope(g, t, 0.45, 0.005, e.dur);
    osc.connect(g).connect(out);
    osc.start(t);
    osc.stop(t + e.dur + 0.05);
  } else if (e.kind === "creak") {
    // 톱니파를 좁은 띠로 걸러 쇠 긁는 소리를 만들고, 빠르게 떨리는 음량으로 '끼-익' 하는 결을 낸다
    const f = e.freq ?? 120;
    const osc = ctx.createOscillator();
    osc.type = "sawtooth";
    osc.frequency.setValueCurveAtTime(new Float32Array([f, f * 1.35, f * 1.1, f * 1.6, f * 1.25, f * 0.9]), t, e.dur);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.value = 9;
    bp.frequency.setValueAtTime(900, t);
    bp.frequency.linearRampToValueAtTime(1700, t + e.dur * 0.6);
    bp.frequency.linearRampToValueAtTime(1100, t + e.dur);
    const shake = ctx.createGain();
    shake.gain.value = 0.55;
    const lfo = ctx.createOscillator();
    lfo.type = "square";
    lfo.frequency.setValueAtTime(24, t);
    lfo.frequency.linearRampToValueAtTime(34, t + e.dur);
    const depth = ctx.createGain();
    depth.gain.value = 0.45;
    lfo.connect(depth).connect(shake.gain);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.16, t + 0.1);
    g.gain.setValueAtTime(0.16, t + e.dur * 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + e.dur);
    osc.connect(bp).connect(shake).connect(g).connect(out);
    osc.start(t);
    lfo.start(t);
    osc.stop(t + e.dur + 0.05);
    lfo.stop(t + e.dur + 0.05);
  } else if (e.kind === "air") {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(ctx, e.dur);
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2500;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.05, t + e.dur * 0.45);
    g.gain.exponentialRampToValueAtTime(0.0001, t + e.dur);
    src.connect(hp).connect(g).connect(out);
    src.start(t);
  } else {
    // 종소리: 맑은 사인파 + 한 옥타브 아래 삼각파를 살짝
    for (const [type, mul, peak] of [["sine", 1, 0.09], ["triangle", 0.5, 0.03]] as const) {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = (e.freq ?? 1046.5) * mul;
      const g = ctx.createGain();
      envelope(g, t, peak, 0.015, e.dur);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + e.dur + 0.05);
    }
  }
}

let ctx: AudioContext | null = null;

// 반드시 누르기·터치 처리 안에서 불러야 한다(브라우저는 사용자 동작 없이 소리를 막는다).
export function playGateSound(): void {
  try {
    setPlaybackAudioSession();
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx ??= new AC();
    void ctx.resume();
    const master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);
    const t0 = ctx.currentTime + 0.03;
    for (const e of gateSoundPlan()) playEvent(ctx, master, e, t0);
  } catch {
    // 소리가 안 나도 문은 열린다
  }
}
