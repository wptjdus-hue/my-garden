import type { GardenDecor } from "./garden-decor";
import { getBrowserClient } from "./supabase/client";
import type { PublicGarden, VisitStyle } from "./visit-gardens";

export async function listVisits() {
  const client = getBrowserClient();
  if (!client) return [];
  const { data, error } = await client.from("public_garden_visits").select("id, style, decor").order("id").limit(36);
  if (error) throw error;
  return data as PublicGarden[];
}

export async function ownVisit(userId: string) {
  const client = getBrowserClient();
  if (!client) return null;
  const { data, error } = await client.from("garden_visits").select("id, style, decor").eq("owner_id", userId).maybeSingle();
  if (error) throw error;
  return data as PublicGarden | null;
}

export async function saveVisit(userId: string, style: VisitStyle | null, decor: GardenDecor) {
  const client = getBrowserClient();
  if (!client) throw new Error("정원 산책 저장소 연결 필요");
  const { error } = style
    ? await client.from("garden_visits").upsert({ owner_id: userId, style, decor }, { onConflict: "owner_id" })
    : await client.from("garden_visits").delete().eq("owner_id", userId);
  if (error) throw error;
}

export async function getPublicVisit(id: string) {
  const client = getBrowserClient();
  if (!client) return null;
  const { data, error } = await client.from("public_garden_visits").select("id, style, decor").eq("id", id).maybeSingle();
  if (error) throw error;
  return data as PublicGarden | null;
}
