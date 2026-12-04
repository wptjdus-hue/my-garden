import { AppShell } from "@/components/AppShell";
import { JournalForm } from "@/components/JournalForm";
import { RECORD_COPY } from "@/lib/journal-prompts";

export const metadata = { title: RECORD_COPY.title };

export default function RecordPage() {
  return <AppShell active="record"><JournalForm /></AppShell>;
}
