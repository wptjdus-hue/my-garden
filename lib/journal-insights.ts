import { emotionOf, type EmotionId } from "./emotions";
import type { JournalEntry } from "./journal";

export function journalInsights(entries: JournalEntry[]) {
  const counts = { emotion: 0, memory: 0, dream: 0 };
  const emotions = new Map<EmotionId, number>();

  for (const entry of entries) {
    counts[entry.kind]++;
    if (entry.kind === "emotion") emotions.set(entry.emotion, (emotions.get(entry.emotion) ?? 0) + 1);
  }

  const labels = [...emotions.entries()].map(([key, count]) => ({ label: emotionOf(key).label, count }));
  const examples = (["emotion", "memory", "dream"] as const).flatMap((kind) => {
    const recent = entries.find((entry) => entry.kind === kind);
    return recent ? [recent] : [];
  });

  return { counts, labels, examples };
}
