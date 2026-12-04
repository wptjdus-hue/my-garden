import type { Animal } from "./garden-host";

export const AVATARS = {
  rabbit: { label: "풀잎 토끼", animal: "rabbit", coat: "#789667", fur: "#E3C4A8" },
  bear: { label: "꿀빛 곰", animal: "bear", coat: "#748CA1", fur: "#C7926A" },
  squirrel: { label: "도토리 다람쥐", animal: "squirrel", coat: "#9F7156", fur: "#D6A36D" },
  cat: { label: "달빛 고양이", animal: "cat", coat: "#9A7F9F", fur: "#C9BED4" },
  fox: { label: "노을 여우", animal: "fox", coat: "#7FA08E", fur: "#E8955A" },
  panda: { label: "구름 판다", animal: "panda", coat: "#C98C8C", fur: "#FBF8F2" },
} satisfies Record<Animal, { label: string; animal: Animal; coat: string; fur: string }>;

export type AvatarChoice = keyof typeof AVATARS;
export const DEFAULT_AVATAR: AvatarChoice = "rabbit";

export function avatarChoice(value: string | null): AvatarChoice {
  return value && Object.hasOwn(AVATARS, value) ? value as AvatarChoice : DEFAULT_AVATAR;
}
