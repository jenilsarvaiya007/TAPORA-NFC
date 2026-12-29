import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/supabase";
import BusinessForm from "../../../BusinessForm";
export default async function Edit({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sb = await db();
  const [b, p] = await Promise.all([
    sb.from("businesses").select("*").eq("id", id).maybeSingle(),
    sb.from("business_profiles").select("*").eq("business_id", id).maybeSingle(),
  ]);
  if (!b.data) notFound();
  const qr = `/admin/businesses/${id}/qr`;
  return (
    <>
      <BusinessForm id={id} initial={b.data} show={p.data ?? {}} />
      <section className="mt-10 space-y-3">
        <h2 className="text-xl font-semibold">QR code</h2>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={qr} alt="QR code for this profile" className="h-48 w-48 bg-white" />
        <p><Link href={`/admin/businesses/${id}/standee`} className="underline">Print standee</Link></p>
        <p className="flex gap-4 underline"><a href={`${qr}?download`}>Download PNG</a><a href={`${qr}?format=svg&download`}>Download SVG</a></p>
        <p>For NFC, use the card’s own link on the <Link href="/admin/cards" className="underline">NFC cards page</Link>.</p>
      </section>
    </>
  );
}
