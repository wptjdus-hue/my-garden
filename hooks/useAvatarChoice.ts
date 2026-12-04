"use client";

import { avatarChoice } from "@/lib/avatar-choices";
import { useGardenPreference } from "./useGardenPreference";

export function useAvatarChoice() {
  return useGardenPreference("avatar", avatarChoice);
}
