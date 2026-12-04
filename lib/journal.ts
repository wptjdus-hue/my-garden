import { EMOTION_KEYS, type EmotionKey } from "./emotions";
import type { Garden } from "./garden";

export const ANSWER_LIMIT = 800;

interface RecordFields {
  id: string;
  answer: string;
  planted_at: string;
}
export type JournalEntry = RecordFields & (
  | { kind: "emotion"; emotion: EmotionKey }
  | { kind: "memory" | "dream"; emotion: null }
);

export function makeEntry(kind: JournalEntry["kind"], answer: string, emotion: EmotionKey | null, id: string, now: Date): JournalEntry | null {
  const cleaned = answer.trim();
  if (!cleaned || cleaned.length > ANSWER_LIMIT) return null;
  const fields = { id, answer: cleaned, planted_at: now.toISOString() };
  if (kind === "emotion") return emotion && EMOTION_KEYS.includes(emotion) ? { ...fields, kind, emotion } : null;
  return { ...fields, kind, emotion: null };
}

export function withJournal(garden: Garden, entries: JournalEntry[]): Garden {
  const { plants, trees, seeds } = garden;
  const result = { ...garden, soil: garden.soil + entries.length, plants: [...plants], trees: [...trees], seeds: [...seeds] };
  for (const entry of entries) {
    const item = { id: entry.id, plantedAt: entry.planted_at, isPublic: false };
    switch (entry.kind) {
      case "emotion":
        result.plants.push({ ...item, emotion: entry.emotion, note: entry.answer, tendCount: 0 });
        break;
      case "memory": {
        const firstLine = entry.answer.split("\n")[0].trim();
        const title = firstLine.length > 36 ? `${firstLine.slice(0, 36)}…` : firstLine;
        result.trees.push({ ...item, title, story: entry.answer });
        break;
      }
      case "dream":
        result.seeds.push({ ...item, dream: entry.answer });
        break;
    }
  }
  return result;
}
