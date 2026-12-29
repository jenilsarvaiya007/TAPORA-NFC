import QRCode from "qrcode";
import { db } from "@/lib/supabase";
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const base = process.env.NEXT_PUBLIC_APP_URL?.replace(/\/$/, "");
  if (!base) return new Response("Set NEXT_PUBLIC_APP_URL first.", { status: 500 });
  const { data } = await (await db()).from("businesses").select("slug").eq("id", (await params).id).maybeSingle();
  if (!data) return new Response("Not found", { status: 404 });
  const q = new URL(req.url).searchParams;
  const text = `${base}/review/${data.slug}?source=qr`;
  const svg = q.get("format") === "svg";
  const body = svg ? await QRCode.toString(text, { type: "svg", margin: 4 }) : new Uint8Array(await QRCode.toBuffer(text, { width: 1200, margin: 4 }));
  const headers: Record<string, string> = { "Content-Type": svg ? "image/svg+xml" : "image/png" };
  if (q.has("download")) headers["Content-Disposition"] = `attachment; filename="${data.slug}-qr.${svg ? "svg" : "png"}"`;
  return new Response(body, { headers });
}
