import { db } from "@/lib/supabase";
export default async function AiReviews() {
  const { data, error } = await (await db()).from("ai_review_drafts").select("id,language,writing_style,status,model_used,token_usage,created_at,businesses(business_name),ai_usage(input_tokens,output_tokens)").order("created_at", { ascending: false }).limit(100);
  const inRate = Number(process.env.AI_INPUT_USD_PER_MILLION), outRate = Number(process.env.AI_OUTPUT_USD_PER_MILLION);
  if (error) return <p role="alert">Could not load AI activity.</p>;
  if (!data.length) return <p>No drafts yet.</p>;
  return (
    <><h1 className="mb-4 text-2xl font-semibold">Latest 100 drafts</h1>
      {!(inRate && outRate) && <p className="mb-3">Add the model’s token prices to your environment settings to see estimated costs.</p>}
      <ul>{data.map(d => { const u = d.ai_usage?.[0];
        return <li key={d.id} className="border-b border-[#292D35] py-2 text-sm">{new Date(d.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}: {(d.businesses as unknown as { business_name: string } | null)?.business_name}, {d.language}, {d.writing_style}, {d.status}, {d.model_used} {d.token_usage} tokens{u && inRate && outRate ? `, about $${((u.input_tokens * inRate + u.output_tokens * outRate) / 1e6).toFixed(5)}` : ""}</li>; })}</ul></>
  );
}
