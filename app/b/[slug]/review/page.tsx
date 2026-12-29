import { createClient } from "@supabase/supabase-js";
import { notFound } from "next/navigation";
import Assistant from "./Assistant";
export const dynamic = "force-dynamic";
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
  const { data } = await sb.rpc("ai_review_context", { p_slug: slug });
  if (!data) notFound();
  return <Assistant slug={slug} name={data.name} review={data.review} languages={data.languages} />;
}
