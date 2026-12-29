import Link from "next/link";
import { db } from "@/lib/supabase";
const sorts: Record<string, [string, boolean, string]> = { new: ["created_at", false, "Newest"], old: ["created_at", true, "Oldest"], name: ["business_name", true, "Name"] };
export default async function List({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const s = await searchParams, page = Math.max(1, Number(s.page) || 1);
  const [column, ascending] = sorts[s.sort ?? "new"] ?? sorts.new;
  let query = (await db()).from("businesses").select("id,business_name,slug,status,category,google_review_url", { count: "exact" }).order(column, { ascending }).range((page - 1) * 20, page * 20 - 1);
  if (s.q) query = query.ilike("business_name", `%${s.q}%`);
  if (s.category) query = query.ilike("category", `%${s.category}%`);
  if (s.status) query = query.eq("status", s.status);
  const { data, error, count } = await query;
  const link = (n: number) => `?${new URLSearchParams({ q: s.q ?? "", category: s.category ?? "", status: s.status ?? "", sort: s.sort ?? "new", page: String(n) })}`;
  return (
    <>
      {s.saved && <p role="status" className="mb-4 text-[#36B37E]">Business saved.</p>}
      <p className="mb-4"><Link href="/admin/businesses/new" className="btn">Add business</Link></p>
      <form className="mb-4 grid gap-2 sm:grid-cols-5">
        <input name="q" defaultValue={s.q} placeholder="Name" aria-label="Name" className="field" />
        <input name="category" defaultValue={s.category} placeholder="Category" aria-label="Category" className="field" />
        <select name="status" defaultValue={s.status ?? ""} aria-label="Status" className="field"><option value="">All statuses</option><option>active</option><option>suspended</option><option>archived</option></select>
        <select name="sort" defaultValue={s.sort ?? "new"} aria-label="Sort" className="field">{Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v[2]}</option>)}</select>
        <button className="btn">Filter</button>
      </form>
      {error ? <p role="alert">Could not load businesses.</p> : !data?.length ? <p>No businesses found.</p> :
        <ul className="divide-y divide-[#292D35]">{data.map(b => <li key={b.id} className="flex flex-wrap gap-4 py-3">
          <Link href={`/admin/businesses/${b.id}`} className="flex-1 underline">{b.business_name}</Link>
          <span className="text-[#A2A5AC]">{b.category} {b.status}, {b.google_review_url ? "review link set" : "no review link"}</span>
          <Link href={`/b/${b.slug}`}>View profile</Link></li>)}</ul>}
      <p className="mt-4 flex gap-4">{page > 1 && <Link href={link(page - 1)}>Previous</Link>}{(count ?? 0) > page * 20 && <Link href={link(page + 1)}>Next</Link>}</p>
    </>
  );
}
