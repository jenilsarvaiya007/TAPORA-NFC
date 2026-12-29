import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";
const page = (text: string, status: number) => new Response(`<!doctype html><meta name="viewport" content="width=device-width"><p style="font:18px system-ui;text-align:center;margin-top:30vh">${text}</p>`,
  { status, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return page("This card is not set up yet.", 503);
  const { data, error } = await createClient(url, key).rpc("card_target", { p_card: (await params).id });
  if (error) return page("Something went wrong. Please tap again.", 503);
  if (!data) return page("This card is not active.", 404);
  // Temporary redirect, never cached, so deactivation takes effect on the next tap.
  return new Response(null, { status: 307, headers: { Location: `/review/${data}?source=nfc`, "Cache-Control": "no-store" } });
}
