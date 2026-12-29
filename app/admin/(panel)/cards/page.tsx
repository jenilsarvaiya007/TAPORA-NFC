import { db } from "@/lib/supabase";
import { Register, Controls } from "./Forms";
import { check } from "./actions";
export default async function Cards() {
  const sb = await db();
  const [cards, biz, logs] = await Promise.all([
    sb.from("nfc_cards").select("id,card_name,card_uid,status,programmed,tested,business_id,businesses(business_name)").order("created_at", { ascending: false }),
    sb.from("businesses").select("id,business_name").eq("status", "active").order("business_name"),
    sb.from("audit_logs").select("id,entity_id,action,created_at").eq("entity_type", "nfc_card").order("id", { ascending: false }).limit(500),
  ]);
  return (
    <>
      <h1 className="mb-4 text-2xl font-semibold">NFC cards</h1>
      <Register />
      <details className="my-4"><summary>How to program and test a card</summary>
        <p>Register, assign and activate the card, then copy its link below. In an app such as NFC Tools, choose Write, add a URL record, paste the link and tap the card. Then tap it with a phone, check the right profile opens, and scan the QR code too. Then suspend the card, tap again and check it says it is not active.</p></details>
      {cards.error ? <p role="alert">Could not load cards.</p> : !cards.data.length ? <p>No cards registered yet.</p> :
        <ul className="divide-y divide-[#292D35]">{cards.data.map(c => (
          <li key={c.id} className="py-4">
            <p><strong>{c.card_name}</strong> {c.card_uid} <span className="text-[#A2A5AC]">{c.status} {(c.businesses as unknown as { business_name: string } | null)?.business_name}</span></p>
            <p className="text-sm">Link to write to this card: <code className="break-all select-all">{(process.env.NEXT_PUBLIC_APP_URL ?? "").replace(/\/$/, "")}/c/{c.id}</code></p>
            <form key={`${c.programmed}${c.tested}`} action={check.bind(null, c.id)} className="flex flex-wrap gap-4 text-sm">
              <label><input type="checkbox" name="programmed" defaultChecked={c.programmed} /> Programmed</label>
              <label><input type="checkbox" name="tested" defaultChecked={c.tested} /> Tested on a phone</label>
              <button className="underline">Save checks</button>
              <span>{c.status === "active" && c.programmed && c.tested ? "Ready to install" : "Not ready"}</span>
            </form>
            <Controls key={c.status} id={c.id} status={c.status} businesses={biz.data ?? []} />
            <details><summary>History</summary>{logs.data?.filter(l => l.entity_id === c.id).map(l => <p key={l.id}>{l.action}, {new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>)}</details>
          </li>))}</ul>}
    </>
  );
}
