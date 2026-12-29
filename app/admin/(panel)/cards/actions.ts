"use server";
import { createHash, randomBytes } from "crypto";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/supabase";

export type State = { error?: string; code?: string };
const hash = (s: string) => createHash("sha256").update(s.trim().toUpperCase()).digest("hex");

export async function register(_: State, f: FormData): Promise<State> {
  const name = String(f.get("card_name")).trim();
  if (!name) return { error: "Enter a card name." };
  const code = randomBytes(6).toString("hex").toUpperCase();
  const { error } = await (await db()).from("nfc_cards").insert({
    card_name: name, card_type: String(f.get("card_type")),
    card_uid: String(f.get("card_uid")).replace(/[^0-9a-f]/gi, "").toUpperCase() || null,
    activation_code_hash: hash(code),
  });
  if (error) return { error: error.code === "23505" ? "A card with this UID is already registered." : "Could not register the card." };
  revalidatePath("/admin/cards");
  return { code };
}

export async function check(id: string, f: FormData) {
  await (await db()).from("nfc_cards").update({ programmed: f.has("programmed"), tested: f.has("tested") }).eq("id", id);
  revalidatePath("/admin/cards");
}

const from: Record<string, string[]> = {
  assign: ["unassigned", "deactivated"], activate: ["registered", "suspended"], suspend: ["active"],
  deactivate: ["registered", "active", "suspended"], lost: ["registered", "active", "suspended"], replaced: ["registered", "active", "suspended", "lost"],
};
export async function change(id: string, _: State, f: FormData): Promise<State> {
  const op = String(f.get("op")), now = new Date().toISOString(), sb = await db();
  if (!from[op]) return { error: "Unknown action." };
  let set: Record<string, string | null> = { updated_at: now };
  if (op === "assign") {
    const business = String(f.get("business_id"));
    const { data } = await sb.from("businesses").select("id").eq("id", business).eq("status", "active").maybeSingle();
    if (!data) return { error: "Choose an active business." };
    set = { ...set, status: "registered", business_id: business, assigned_at: now };
  } else if (op === "activate") set = { ...set, status: "active", activated_at: now };
  else if (op === "suspend") set.status = "suspended";
  else if (op === "deactivate") set = { ...set, status: "deactivated", business_id: null, deactivated_at: now };
  else set = { ...set, status: op, deactivated_at: now };

  let q = sb.from("nfc_cards").update(set).eq("id", id).in("status", from[op]);
  if (op === "activate") q = q.eq("activation_code_hash", hash(String(f.get("code"))));
  const { data, error } = await q.select("id");
  if (error || !data?.length) return { error: op === "activate" ? "Wrong activation code, or the card cannot be activated." : "That change is not allowed for this card now." };
  revalidatePath("/admin/cards");
  return {};
}
