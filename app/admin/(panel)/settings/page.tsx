import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";

async function saveAi(f: FormData) {
  "use server";
  const { data, error } = await (await db()).from("app_settings").update({ ai_enabled: f.has("ai_enabled"), ai_monthly_limit: Number(f.get("limit")) }).eq("id", 1).select();
  redirect(`/admin/settings?msg=${error || !data?.length ? "fail" : "ok"}`);
}
async function password(f: FormData) {
  "use server";
  const value = String(f.get("password"));
  const { error } = value.length < 10 ? { error: true } : await (await db()).auth.updateUser({ password: value });
  redirect(`/admin/settings?msg=${error ? "fail" : "ok"}`);
}
export default async function Settings({ searchParams }: { searchParams: Promise<{ msg?: string }> }) {
  const { msg } = await searchParams;
  const { data } = await (await db()).from("app_settings").select("*").single();
  if (!data) return <p role="alert">Could not load settings. Check that 0005_billing_settings.sql has been run.</p>;
  return (
    <div className="max-w-md space-y-8">
      {msg && <p role="status">{msg === "ok" ? "Saved." : "Could not save. Try again."}</p>}
      <form action={saveAi} className="space-y-3"><h2 className="text-xl font-semibold">AI assistant</h2>
        <label className="block"><input type="checkbox" name="ai_enabled" defaultChecked={data.ai_enabled} /> Enabled for all businesses</label>
        <label className="block">Monthly drafts for businesses without a plan limit<input name="limit" type="number" min="0" required defaultValue={data.ai_monthly_limit} className="field" /></label>
        <button className="btn">Save AI settings</button></form>
      <form action={password} className="space-y-3"><h2 className="text-xl font-semibold">Change password</h2>
        <label className="block">New password (at least 10 characters)<input name="password" type="password" minLength={10} required autoComplete="new-password" className="field" /></label>
        <button className="btn">Change password</button></form>
    </div>
  );
}
