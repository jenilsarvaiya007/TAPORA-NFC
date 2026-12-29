import Link from "next/link";
import { db } from "@/lib/supabase";
import { logout } from "../actions";
import { TaporaLogo } from "@/components/tapora/TaporaLogo";
export default async function Panel({ children }: { children: React.ReactNode }) {
  const { data: isAdmin } = await (await db()).rpc("is_admin");
  return (
    <div className="mx-auto max-w-5xl px-5 py-6">
      <nav className="print:hidden mb-8 flex flex-wrap items-center gap-5 border-b border-[#232730] pb-4 text-sm">
        <Link href="/admin" className="mr-2"><TaporaLogo size="sm" tone="gold" /></Link>
        <Link href="/admin" className="text-[#9A9FA8] hover:text-[#F7F6F2]">Overview</Link>
        <Link href="/admin/businesses" className="text-[#9A9FA8] hover:text-[#F7F6F2]">Businesses</Link>
        <Link href="/admin/cards" className="text-[#9A9FA8] hover:text-[#F7F6F2]">NFC cards</Link>
        <Link href="/admin/billing" className="text-[#9A9FA8] hover:text-[#F7F6F2]">Billing</Link>
        <Link href="/admin/settings" className="text-[#9A9FA8] hover:text-[#F7F6F2]">Settings</Link>
        <Link href="/admin/ai-reviews" className="text-[#9A9FA8] hover:text-[#F7F6F2]">AI reviews</Link>
        <Link href="/admin/audit-logs" className="text-[#9A9FA8] hover:text-[#F7F6F2]">Audit log</Link>
        <form action={logout} className="ml-auto"><button className="text-[#9A9FA8] hover:text-[#F7F6F2]">Log out</button></form>
      </nav>
      {isAdmin ? children : <p>This account does not have admin access.</p>}
    </div>
  );
}
