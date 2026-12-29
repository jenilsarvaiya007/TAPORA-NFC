"use client";
import { useActionState } from "react";
import { register, change, type State } from "./actions";
export function Register() {
  const [s, action, busy] = useActionState(register, {} as State);
  return (
    <form action={action} className="grid gap-3 sm:grid-cols-4">
      <input name="card_name" required placeholder="Card name" aria-label="Card name" className="field" />
      <input name="card_uid" placeholder="Card UID" aria-label="Card UID" className="field" />
      <select name="card_type" aria-label="Card type" className="field"><option>NTAG213</option><option>NTAG215</option><option>NTAG216</option></select>
      <button disabled={busy} className="btn">Register card</button>
      {s.error && <p role="alert" className="text-[#E45B63] sm:col-span-4">{s.error}</p>}
      {s.code && <p role="status" className="sm:col-span-4">Activation code: <strong className="select-all">{s.code}</strong>. Copy it now; it is shown only once.</p>}
    </form>
  );
}
export function Controls({ id, status, businesses }: { id: string; status: string; businesses: { id: string; business_name: string }[] }) {
  const [s, action, busy] = useActionState(change.bind(null, id), {} as State);
  const free = status === "unassigned" || status === "deactivated";
  const live = ["registered", "active", "suspended"].includes(status);
  const Op = ({ op, label }: { op: string; label: string }) => <button name="op" value={op} disabled={busy} className="underline">{label}</button>;
  return (
    <form action={action} className="mt-2 flex flex-wrap items-center gap-3">
      {free && <><select name="business_id" aria-label="Business" className="field !w-auto">{businesses.map(b => <option key={b.id} value={b.id}>{b.business_name}</option>)}</select><Op op="assign" label="Assign" /></>}
      {(status === "registered" || status === "suspended") && <><input name="code" aria-label="Activation code" placeholder="Activation code" className="field !w-44" /><Op op="activate" label="Activate" /></>}
      {status === "active" && <Op op="suspend" label="Suspend" />}
      {live && <><Op op="deactivate" label="Deactivate" /><Op op="lost" label="Mark lost" /></>}
      {(live || status === "lost") && <Op op="replaced" label="Mark replaced" />}
      {s.error && <p role="alert" className="text-[#E45B63]">{s.error}</p>}
    </form>
  );
}
