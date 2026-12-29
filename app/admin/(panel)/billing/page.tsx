import { redirect } from "next/navigation";
import { db } from "@/lib/supabase";

function done(error: unknown): never { redirect(`/admin/billing?${error ? "error" : "ok"}=1`); }
async function savePlan(f: FormData) {
  "use server";
  const id = String(f.get("id") ?? ""), limit = String(f.get("ai_generation_limit"));
  const row = { name: String(f.get("name")), price: Number(f.get("price")), billing_period: String(f.get("billing_period")), ai_generation_limit: limit === "" ? null : Number(limit), description: String(f.get("description")) };
  const t = (await db()).from("plans");
  done((await (id ? t.update(row).eq("id", id) : t.insert(row))).error);
}
async function addSubscription(f: FormData) {
  "use server";
  const v = (k: string) => String(f.get(k) ?? "") || null;
  done((await (await db()).from("subscriptions").insert({ business_id: v("business_id"), plan_id: v("plan_id"), status: "active", start_date: v("start_date"), expiry_date: v("expiry_date"), renewal_date: v("renewal_date"), payment_notes: v("payment_notes") })).error);
}
async function cancel(f: FormData) {
  "use server";
  done((await (await db()).from("subscriptions").update({ status: "cancelled", updated_at: new Date().toISOString() }).eq("id", String(f.get("id")))).error);
}
type Plan = { id: string; name: string; price: number; billing_period: string; ai_generation_limit: number | null; description: string | null };
function PlanForm({ plan }: { plan?: Plan }) {
  return (
    <form action={savePlan} className="grid gap-2 py-3 sm:grid-cols-3">
      <input type="hidden" name="id" value={plan?.id ?? ""} />
      <label>Name<input name="name" required defaultValue={plan?.name} className="field" /></label>
      <label>Price (₹)<input name="price" type="number" min="0" step="0.01" required defaultValue={plan?.price} className="field" /></label>
      <label>Billed<select name="billing_period" defaultValue={plan?.billing_period ?? "monthly"} className="field"><option>monthly</option><option>yearly</option></select></label>
      <label>AI drafts per month<input name="ai_generation_limit" type="number" min="0" defaultValue={plan?.ai_generation_limit ?? ""} className="field" /></label>
      <label className="sm:col-span-2">Description<input name="description" defaultValue={plan?.description ?? ""} className="field" /></label>
      <button className="btn">{plan ? "Save plan" : "Add plan"}</button>
    </form>
  );
}
export default async function Billing({ searchParams }: { searchParams: Promise<{ ok?: string; error?: string }> }) {
  const q = await searchParams, sb = await db();
  const [plans, biz, subs] = await Promise.all([
    sb.from("plans").select("*").order("price"),
    sb.from("businesses").select("id,business_name").neq("status", "archived").order("business_name"),
    sb.from("subscriptions").select("*,businesses(business_name),plans(name)").order("created_at", { ascending: false }).limit(200),
  ]);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return (
    <div className="space-y-8">
      {q.ok && <p role="status" className="text-[#36B37E]">Saved.</p>}
      {q.error && <p role="alert" className="text-[#E45B63]">Could not save. Check the values and that the end date is not before the start date.</p>}
      <section><h2 className="text-xl font-semibold">Plans</h2>
        {plans.data?.map(p => <details key={p.id}><summary>{p.name}, ₹{p.price} {p.billing_period}</summary><PlanForm plan={p} /></details>)}
        <details open={!plans.data?.length}><summary>New plan</summary><PlanForm /></details></section>
      <section><h2 className="text-xl font-semibold">Assign or renew</h2>
        <form action={addSubscription} className="grid gap-2 sm:grid-cols-3">
          <label>Business<select name="business_id" required className="field">{biz.data?.map(b => <option key={b.id} value={b.id}>{b.business_name}</option>)}</select></label>
          <label>Plan<select name="plan_id" required className="field">{plans.data?.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>Start<input type="date" name="start_date" required defaultValue={today} className="field" /></label>
          <label>Expiry<input type="date" name="expiry_date" required className="field" /></label>
          <label>Renewal reminder<input type="date" name="renewal_date" className="field" /></label>
          <label>Payment notes<input name="payment_notes" className="field" /></label>
          <button className="btn">Save subscription</button>
        </form></section>
      <section><h2 className="text-xl font-semibold">History</h2>
        {!subs.data?.length ? <p>No subscriptions yet.</p> : <ul className="divide-y divide-[#292D35]">{subs.data.map(s => (
          <li key={s.id} className="flex flex-wrap gap-3 py-3">
            <span className="flex-1">{s.businesses?.business_name}: {s.plans?.name}, {s.start_date} to {s.expiry_date}. {s.payment_notes}</span>
            <span>{s.status === "cancelled" ? "Cancelled" : s.expiry_date < today ? "Expired" : s.start_date > today ? "Upcoming" : "Active"}</span>
            {s.status === "active" && s.expiry_date >= today && <form action={cancel}><input type="hidden" name="id" value={s.id} /><button className="underline">Cancel</button></form>}
          </li>))}</ul>}</section>
    </div>
  );
}
