import type { JournalEntry } from "./journal";
import { getBrowserClient } from "./supabase/client";

const DEMO_KEY = "my-garden:demo-journal";

function demoJournal(): JournalEntry[] {
  return JSON.parse(localStorage.getItem(DEMO_KEY) ?? "[]") as JournalEntry[];
}

export async function listJournal(): Promise<JournalEntry[]> {
  const client = getBrowserClient();
  if (!client) return demoJournal();
  const records: JournalEntry[] = [];
  const pageSize = 500;
  for (let start = 0; ; start += pageSize) {
    const { data, error } = await client.from("garden_journal")
      .select("id, kind, answer, emotion, planted_at")
      .order("planted_at").order("id").range(start, start + pageSize - 1);
    if (error) throw error;
    const page = data as JournalEntry[];
    records.push(...page);
    if (page.length < pageSize) return records;
  }
}

export async function saveJournal(entry: JournalEntry) {
  const client = getBrowserClient();
  if (!client) {
    const existing = demoJournal();
    if (!existing.some(({ id }) => id === entry.id)) localStorage.setItem(DEMO_KEY, JSON.stringify([...existing, entry]));
    return;
  }

  const { error } = await client.from("garden_journal").upsert({ id: entry.id, kind: entry.kind, answer: entry.answer, emotion: entry.emotion, planted_at: entry.planted_at }, {
    onConflict: "id",
    ignoreDuplicates: true,
  });
  if (error) throw error;
}
