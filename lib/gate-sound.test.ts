import { describe, expect, it } from "vitest";
import { CHIME_NOTES, GATE_ENTRY_MS, gateSoundPlan, setPlaybackAudioSession } from "./gate-sound";

describe("gateSoundPlan", () => {
  const plan = gateSoundPlan();

  it("걸쇠 소리로 시작하고, 경첩 소리는 두 짝", () => {
    expect(plan[0].kind).toBe("click");
    expect(plan[0].at).toBe(0);
    expect(plan.filter((e) => e.kind === "creak")).toHaveLength(2);
  });

  it("소리는 문이 열리는 동안 시작되고 4초 안에 끝난다", () => {
    for (const e of plan) expect(e.at).toBeLessThan(GATE_ENTRY_MS / 1000);
    for (const e of plan) expect(e.at + e.dur).toBeLessThanOrEqual(4);
  });

  it("종소리는 낮은 음에서 높은 음으로 차례로", () => {
    const chimes = plan.filter((e) => e.kind === "chime");
    expect(chimes.map((c) => c.freq)).toEqual(CHIME_NOTES);
    for (let i = 1; i < chimes.length; i++) expect(chimes[i].at).toBeGreaterThan(chimes[i - 1].at);
  });
});

describe("setPlaybackAudioSession", () => {
  it("audioSession 이 있으면 '재생'으로, 없으면 그냥 넘어간다", () => {
    const nav = { audioSession: { type: "auto" } } as unknown as Navigator & { audioSession: { type: string } };
    setPlaybackAudioSession(nav);
    expect(nav.audioSession.type).toBe("playback");
    expect(() => setPlaybackAudioSession({} as Navigator)).not.toThrow();
  });
});
