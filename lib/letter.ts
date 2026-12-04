// 비밀 상자에서 기록을 편지처럼 줄글로 읽을 수 있게 엮는다. 점수나 좋고 나쁨 없이, 그날의 나가 지금의 나에게 건네는 말로 쓴다.
import { emotionOf } from "./emotions";
import { formatKoreanDate } from "./garden";
import type { JournalEntry } from "./journal";

export interface Letter {
  greeting: string;
  paragraphs: string[];
  closing: string;
}

// 받침이 있으면 '을', 없으면 '를'
export function josa(word: string, withFinal: string, without: string) {
  const last = word.trim().at(-1);
  if (!last) return without;
  const code = last.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return without;
  return (code - 0xac00) % 28 === 0 ? without : withFinal;
}

export function letterOf(entry: JournalEntry, now: Date): Letter {
  const then = formatKoreanDate(entry.planted_at);
  const today = formatKoreanDate(now.toISOString());
  const greeting = `${today}의 나에게,`;
  const closing = `— ${then}의 내가`;

  if (entry.kind === "emotion") {
    const feeling = emotionOf(entry.emotion);
    return {
      greeting,
      paragraphs: [
        `${then}의 나는 ${feeling.label}${josa(feeling.label, "을", "를")} 느끼고 있었어. 그날 마음에는 이런 이야기가 있었어.`,
        entry.answer,
        `그 마음은 ${feeling.plant}처럼 정원에 천천히 피어났어. 그때의 나도, 지금의 나도 애쓰지 않아도 괜찮아.`,
      ],
      closing,
    };
  }
  if (entry.kind === "memory") {
    return {
      greeting,
      paragraphs: [
        `${then}에 나는 다시 꺼내 보고 싶은 장면을 하나 적어 두었어.`,
        entry.answer,
        "이 기억은 나무가 되어 정원에서 조용히 자라고 있어. 가끔 그늘에 앉아 쉬어 가자.",
      ],
      closing,
    };
  }
  return {
    greeting,
    paragraphs: [
      `${then}에 나는 앞으로 해 보고 싶은 일을 적어 두었어.`,
      entry.answer,
      "이 꿈은 씨앗으로 심겨 있어. 서두르지 않아도 돼, 천천히 자라자.",
    ],
    closing,
  };
}

export function entrySnippet(entry: JournalEntry, length = 28) {
  const line = entry.answer.replace(/\s+/g, " ").trim();
  return Array.from(line).length > length ? `${Array.from(line).slice(0, length).join("")}…` : line;
}
