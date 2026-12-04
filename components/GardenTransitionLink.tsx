"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useSoundSetting } from "@/hooks/useSoundSetting";
import { playGardenSound } from "@/lib/garden-sound";

export function GardenTransitionLink(props: Omit<ComponentProps<typeof Link>, "onNavigate">) {
  const sound = useSoundSetting();
  return <Link {...props} onNavigate={() => { if (sound.on) playGardenSound("transition"); }} />;
}
