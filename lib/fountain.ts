import { EMOTIONS } from "./emotions";
import type { JournalEntry } from "./journal";

export type ReflectionPeriod = "week" | "month" | "all";

export function reflectionEntries(entries: JournalEntry[], period: ReflectionPeriod, now: Date) {
  const days = period === "week" ? 7 : 30;
  const start = period === "all" ? -Infinity : now.getTime() - days * 86_400_000;
  return [...entries].filter((entry) => Date.parse(entry.planted_at) >= start).sort(
    (a, b) => Date.parse(b.planted_at) - Date.parse(a.planted_at),
  );
}

export function fountainReply(entries: JournalEntry[], question: string) {
  const text = question.trim().toLowerCase();
  const kind = /기억|추억|나무/.test(text) ? "memory" : /꿈|씨앗|바람/.test(text) ? "dream" : /감정|마음|기분|꽃/.test(text) ? "emotion" : null;
  const emotion = Object.values(EMOTIONS).find(({ label }) => text.includes(label));
  const words = text.match(/[가-힣\p{L}\p{N}]{2,}/gu) ?? [];
  const matches = entries.filter((entry) => {
    if (emotion) return entry.kind === "emotion" && entry.emotion === emotion.key;
    if (kind) return entry.kind === kind;
    return words.some((word) => entry.answer.toLowerCase().includes(word));
  });
  return { count: matches.length, records: matches.slice(0, 3) };
}
