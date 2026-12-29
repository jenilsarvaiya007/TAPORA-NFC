import { createClient } from "@supabase/supabase-js";
const types = ["profile_view", "google_review_click", "ai_review_open", "ai_review_copy", "whatsapp_click", "instagram_click", "phone_click", "website_click"];
export async function POST(req: Request) {
  const { NEXT_PUBLIC_SUPABASE_URL: url, SUPABASE_SERVICE_ROLE_KEY: key } = process.env;
  const done = new Response(null, { status: 204 });
  if (!url || !key || /bot|crawl|spider|preview|facebookexternalhit/i.test(req.headers.get("user-agent") ?? "")) return done;
  const raw = await req.text();
  if (raw.length > 500) return done;
  let b: Record<string, string>;
  try { b = JSON.parse(raw) ?? {}; } catch { return done; }
  if (!types.includes(b.type)) return done;
  const source = ["nfc", "qr"].includes(b.source) ? b.source : "direct";
  const { error } = await createClient(url, key).rpc("log_event", { p_slug: String(b.slug), p_type: b.type, p_source: source, p_session: String(b.session).slice(0, 40) });
  if (error) console.error("Event not recorded:", error.message);
  return done;
}
