import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
export const dynamic = "force-dynamic";
export const metadata = { title: "Pricing | TAPORA" };
export default async function Pricing() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const plans = url && key ? (await createClient(url, key).from("plans").select("*").eq("is_active", true).order("price")).data : null;
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
      <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#C9A96E]">Plans</p>
      <h1 className="mt-3 mb-10 font-display text-3xl font-semibold tracking-tight text-[#F7F6F2] sm:text-4xl">Pricing</h1>
      {!plans?.length ? (
        <p className="text-[#9A9FA8]"><Link href="/contact" className="text-[#E5CFA0] underline">Contact us</Link> for current pricing.</p>
      ) : (
        <ul className="grid gap-6 md:grid-cols-3">
          {plans.map(p => (
            <li key={p.id} className="surface-card rounded-2xl p-7">
              <h2 className="font-display text-xl font-semibold text-[#F7F6F2]">{p.name}</h2>
              <p className="my-3 font-display text-3xl font-semibold text-[#E5CFA0]">
                ₹{p.price} <span className="text-sm font-normal text-[#9A9FA8]">{p.billing_period}</span>
              </p>
              <p className="text-sm leading-relaxed text-[#9A9FA8]">{p.description}</p>
              {p.ai_generation_limit !== null && (
                <p className="mt-4 border-t border-[#232730] pt-4 font-mono-tech text-xs text-[#C9A96E]">
                  {p.ai_generation_limit} AI drafts / month
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
