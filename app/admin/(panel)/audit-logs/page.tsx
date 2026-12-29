import { db } from "@/lib/supabase";
export default async function Logs() {
  const { data, error } = await (await db()).from("audit_logs").select("id,action,entity_type,entity_id,created_at,admins(email)").order("id", { ascending: false }).limit(100);
  if (error) return <p role="alert">Could not load the audit log.</p>;
  if (!data.length) return <p>No activity yet.</p>;
  return <><h1 className="mb-4 text-2xl font-semibold">Latest 100 changes</h1><ul>{data.map(l => <li key={l.id} className="border-b border-[#292D35] py-2 text-sm">{new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}: {l.action} {l.entity_type} {String(l.entity_id).slice(0, 8)} by {(l.admins as unknown as { email: string } | null)?.email ?? "system"}</li>)}</ul></>;
}
