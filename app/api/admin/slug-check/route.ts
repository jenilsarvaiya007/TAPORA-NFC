import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/supabase";

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

export async function GET(req: NextRequest) {
  const slug = (req.nextUrl.searchParams.get("slug") ?? "").trim().toLowerCase();
  const excludeId = req.nextUrl.searchParams.get("excludeId");

  if (!slug || !SLUG_RE.test(slug)) {
    return NextResponse.json({
      valid: false,
      available: false,
      reason: "Use lowercase letters, numbers, and hyphens only.",
    });
  }

  const sb = await db();
  const { data: userRes } = await sb.auth.getUser();
  if (!userRes.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { data: isAdmin } = await sb.rpc("is_admin");
  if (!isAdmin) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let query = sb.from("businesses").select("id").eq("slug", slug).limit(1);
  if (excludeId) query = query.neq("id", excludeId);

  const { data, error } = await query.maybeSingle();
  if (error) {
    return NextResponse.json({ valid: true, available: false, reason: "Could not verify availability." }, { status: 500 });
  }

  return NextResponse.json({
    valid: true,
    available: !data,
    reason: data ? "This URL slug is already taken." : undefined,
  });
}
