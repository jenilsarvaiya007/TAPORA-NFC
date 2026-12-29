import { db } from "@/lib/supabase";
const day = (ago: number) => new Date(Date.now() - ago * 864e5).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
const ranges: Record<string, [number, number, string]> = { today: [0, 0, "Today"], yesterday: [1, 1, "Yesterday"], "7": [6, 0, "Last 7 days"], "30": [29, 0, "Last 30 days"], "90": [89, 0, "Last 90 days"] };
const labels = { profile_view: "Profile visits", google_review_click: "Google review button clicks", ai_review_open: "AI assistant opens", ai_review_generate: "AI drafts generated", ai_review_copy: "Draft copy taps", whatsapp_click: "WhatsApp clicks", instagram_click: "Instagram clicks", phone_click: "Phone clicks", website_click: "Website clicks" };
function Bars({ rows }: { rows: [string, number][] }) {
  const max = Math.max(1, ...rows.map(r => r[1]));
  if (!rows.length) return <p>No visits in this period.</p>;
  return <ul>{rows.map(([k, n]) => <li key={k} className="flex items-center gap-3 py-1"><span className="w-32 truncate">{k}</span><span className="flex-1"><span className="block h-3 bg-[#C9A96E]" style={{ width: `${(n / max) * 100}%` }} /></span>{n}</li>)}</ul>;
}
export default async function Overview({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const q = await searchParams, ok = (d?: string) => /^\d{4}-\d{2}-\d{2}$/.test(d ?? "");
  const [a, b] = ranges[q.range ?? "7"] ?? ranges["7"];
  const custom = ok(q.from) && ok(q.to);
  const from = custom ? q.from! : day(a), to = custom ? q.to! : day(b);
  const sb = await db();
  const count = (table: string, active = false) => { const c = sb.from(table).select("*", { count: "exact", head: true }); return active ? c.eq("status", "active") : c; };
  const [sum, list, ...totals] = await Promise.all([
    sb.rpc("analytics_summary", { p_from: from, p_to: to, p_business: q.business || null }),
    sb.from("businesses").select("id,business_name").order("business_name"),
    count("businesses"), count("businesses", true), count("nfc_cards"), count("nfc_cards", true),
  ]);
  if (sum.error) return <p role="alert">Could not load analytics. Check that 0004_analytics.sql has been run.</p>;
  const s = sum.data as { types: Record<string, number>; sources: Record<string, number>; daily: { day: string; n: number }[]; top: { name: string; n: number }[] };
  const stats: [string, number][] = [...["Businesses", "Active businesses", "NFC cards", "Active cards"].map((l, i): [string, number] => [l, totals[i].count ?? 0]),
    ...Object.entries(labels).map(([k, l]): [string, number] => [l, s.types[k] ?? 0])];
  return (
    <div className="space-y-8">
      <form className="flex flex-wrap items-end gap-3">
        <select name="range" aria-label="Period" defaultValue={q.range ?? "7"} className="field !w-auto">{Object.entries(ranges).map(([k, v]) => <option key={k} value={k}>{v[2]}</option>)}</select>
        <select name="business" aria-label="Business" defaultValue={q.business ?? ""} className="field !w-auto"><option value="">All businesses</option>{list.data?.map(x => <option key={x.id} value={x.id}>{x.business_name}</option>)}</select>
        <label>Custom from<input type="date" name="from" defaultValue={q.from} className="field" /></label>
        <label>to<input type="date" name="to" defaultValue={q.to} className="field" /></label>
        <button className="btn">Show</button>
      </form>
      <p className="text-[#A2A5AC]">{from} to {to}. Business and card totals are current. Clicks do not mean a review or message was sent.</p>
      <dl className="grid grid-cols-2 gap-4 sm:grid-cols-4">{stats.map(([l, n]) => <div key={l}><dt className="text-sm text-[#A2A5AC]">{l}</dt><dd className="text-2xl">{n}</dd></div>)}</dl>
      <section><h2 className="font-semibold">Visits by day</h2><Bars rows={s.daily.map(d => [d.day, d.n])} /></section>
      <section><h2 className="font-semibold">Visits by source</h2><Bars rows={Object.entries(s.sources)} /></section>
      <section><h2 className="font-semibold">Most visited</h2><Bars rows={s.top.map(t => [t.name, t.n])} /></section>
    </div>
  );
}
