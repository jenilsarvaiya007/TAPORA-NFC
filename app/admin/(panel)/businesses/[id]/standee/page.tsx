/* eslint-disable @next/next/no-img-element */
import { notFound } from "next/navigation";
import { db } from "@/lib/supabase";
export default async function Standee({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { data: b } = await (await db()).from("businesses").select("business_name,logo_url,status").eq("id", id).maybeSingle();
  if (!b) notFound();
  if (b.status !== "active") return <p>Activate this business before printing its standee.</p>;
  return (
    <>
      <p className="mb-4 print:hidden">Use your browser’s Print (Ctrl+P), choose A6 paper, and turn on background graphics.</p>
      <div className="mx-auto flex h-[148mm] w-[105mm] flex-col items-center justify-between bg-black p-[8mm] text-center text-[#C9A96E] [print-color-adjust:exact]">
        <p className="text-2xl font-bold tracking-widest">TAPORA</p>
        {b.logo_url && <img src={b.logo_url} alt="" className="h-14 w-14 object-contain" />}
        <p className="text-lg text-white">{b.business_name}</p>
        <p aria-hidden>☆ ☆ ☆ ☆ ☆</p>
        <p className="text-sm text-white">How was your experience? Tap your phone or scan the code to share your honest feedback.</p>
        <img src={`/admin/businesses/${id}/qr?format=svg`} alt="QR code" className="h-[45mm] w-[45mm] bg-white" />
        <p className="rounded-full border border-[#C9A96E] px-4 py-1 text-sm">NFC tap here</p>
      </div>
    </>
  );
}
