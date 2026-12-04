import { setPlaybackAudioSession } from "./gate-sound";

export const GARDEN_TONES = {
  flower: [659.25, 880],
  tree: [261.63, 329.63, 392],
  seed: [523.25, 698.46],
  water: [587.33, 783.99, 698.46, 1046.5],
  transition: [392, 523.25, 659.25],
  place: [349.23, 466.16],
} as const;

type Sound = keyof typeof GARDEN_TONES;
let audio: AudioContext | undefined;

export function playGardenSound(kind: Sound) {
  try {
    setPlaybackAudioSession();
    const Audio = window.AudioContext ?? (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Audio) return;
    const context = audio ??= new Audio();
    if (context.state === "suspended") void context.resume().catch(() => {});
    const duration = kind === "tree" ? 0.48 : 0.34;
    GARDEN_TONES[kind].forEach((frequency, index) => {
      const start = context.currentTime + index * 0.095;
      const tone = context.createOscillator();
      const gain = context.createGain();
      tone.type = kind === "tree" ? "triangle" : "sine";
      tone.frequency.value = frequency;
      if (kind === "water") tone.frequency.exponentialRampToValueAtTime(frequency * 1.1, start + duration);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.042 / (1 + index * 0.24), start + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      tone.connect(gain).connect(context.destination);
      tone.start(start);
      tone.stop(start + duration);
    });
  } catch {
    // ??? ??? ? ??? ??? ??? ? ? ??.
  }
}
